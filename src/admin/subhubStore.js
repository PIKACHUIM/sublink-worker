import { decodeBase64 } from '../utils.js';

export const ADMIN_STATE_KEY = 'subhub:v1:db';

export const RESERVED_PATHS = new Set([
    'admin',
    'clash',
    'singbox',
    'surge',
    'xray',
    'resolve',
    'config',
    'shorten-v2',
    'favicon.ico',
    's',
    'b',
    'c',
    'x'
]);

const SUPPORTED_PREFIXES = [
    'ss://',
    'vmess://',
    'vless://',
    'trojan://',
    'socks://',
    'hysteria2://',
    'tuic://',
    'wireguard://'
];

export function validateSubscriptionPath(path) {
    return typeof path === 'string' && /^[a-z0-9-]{5,50}$/.test(path) && !RESERVED_PATHS.has(path);
}

export function isSupportedNodeLink(link) {
    const lower = String(link || '').toLowerCase();
    if (lower.includes('=') && lower.includes('snell,')) return true;
    return SUPPORTED_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

function extractNameFromLink(link) {
    const hashIndex = link.indexOf('#');
    if (hashIndex >= 0) {
        try {
            const name = decodeURIComponent(link.slice(hashIndex + 1)).trim();
            if (name) return name;
        } catch {
            const fallback = link.slice(hashIndex + 1).trim();
            if (fallback) return fallback;
        }
    }
    if (link.toLowerCase().startsWith('vmess://')) {
        try {
            const parsed = JSON.parse(decodeBase64(link.slice(8)));
            if (parsed?.ps) return String(parsed.ps);
        } catch {
            // vmess payloads are often non-standard; fall through to the default name.
        }
    }
    const snellIndex = link.indexOf('snell,');
    if (snellIndex > 0) {
        const name = link.slice(0, link.indexOf('=')).trim();
        if (name) return name;
    }
    return '未命名节点';
}

export function normalizeNodeInput(rawNode, fallbackOrder) {
    const content = String(rawNode?.content ?? '').trim();
    if (!content) return null;

    let link = content;
    try {
        const decoded = decodeBase64(content);
        if (isSupportedNodeLink(decoded) && !isSupportedNodeLink(content)) {
            link = decoded.trim();
        }
    } catch {
        // Not base64; keep the original link.
    }

    if (!isSupportedNodeLink(link)) return null;

    const order = rawNode?.order !== undefined ? Number(rawNode.order) : fallbackOrder;
    return {
        content: link,
        name: rawNode?.name ? String(rawNode.name) : extractNameFromLink(link),
        order
    };
}

function emptyState() {
    return {
        schemaVersion: 2,
        seq: { subscriptions: 0, nodes: 0, sources: 0, sourceNodes: 0 },
        subscriptions: [],
        nodes: [],
        source_nodes: [],
        sources: [],
        sessions: []
    };
}

function normalizeState(state) {
    const base = emptyState();
    const merged = { ...base, ...(state || {}) };
    merged.seq = { ...base.seq, ...(state?.seq || {}) };
    merged.subscriptions = Array.isArray(merged.subscriptions)
        ? merged.subscriptions.map((subscription) => ({
            ...subscription,
            source_ids: Array.isArray(subscription.source_ids) ? subscription.source_ids : [],
            source_selections: subscription.source_selections && typeof subscription.source_selections === 'object'
                ? subscription.source_selections
                : {}
        }))
        : [];
    merged.nodes = Array.isArray(merged.nodes) ? merged.nodes : [];
    merged.source_nodes = Array.isArray(merged.source_nodes) ? merged.source_nodes : [];
    merged.sources = Array.isArray(merged.sources) ? merged.sources : [];
    merged.sessions = Array.isArray(merged.sessions) ? merged.sessions : [];
    return merged;
}

export function normalizeSourceUrl(url) {
    if (typeof url !== 'string') return null;
    try {
        const parsed = new URL(url.trim());
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
        return parsed.toString();
    } catch {
        return null;
    }
}

function normalizeRefreshInterval(value) {
    const minutes = Number(value);
    if (!Number.isFinite(minutes) || minutes <= 0) return 0;
    // Keep cron-driven refreshes meaningful without hammering upstream providers.
    return Math.min(Math.max(Math.round(minutes), 5), 60 * 24 * 30);
}

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function base64UrlEncodeBytes(bytes) {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecodeToBytes(value) {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

async function signSessionPayload(secret, payload) {
    const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
    return base64UrlEncodeBytes(new Uint8Array(signature));
}

export class SubhubAdminStore {
    constructor(kv, options = {}) {
        if (!kv) {
            throw new Error('Subscription admin store requires a KV binding');
        }
        this.kv = kv;
        this.stateKey = options.stateKey || ADMIN_STATE_KEY;
        // Cloudflare KV is eventually consistent, so a KV-backed session cookie
        // can bounce straight back to login. A signed cookie avoids that read.
        this.sessionSecret = options.sessionSecret || '';
    }

    async read() {
        const stored = await this.kv.get(this.stateKey);
        if (!stored) return emptyState();
        try {
            return normalizeState(typeof stored === 'string' ? JSON.parse(stored) : stored);
        } catch {
            throw new Error('Stored subscription data is not valid JSON');
        }
    }

    async write(state) {
        await this.kv.put(this.stateKey, JSON.stringify(state));
        return state;
    }

    findSubscription(state, path) {
        return state.subscriptions.find((item) => item.path === path) || null;
    }

    nodesOf(state, subscriptionId) {
        return state.nodes
            .filter((node) => node.subscription_id === subscriptionId)
            .sort((left, right) => (left.node_order - right.node_order) || (left.id - right.id));
    }

    listSubscriptions(state) {
        return [...state.subscriptions]
            .sort((left, right) => {
                const leftKey = left.sub_order === null || left.sub_order === undefined ? left.id : left.sub_order;
                const rightKey = right.sub_order === null || right.sub_order === undefined ? right.id : right.sub_order;
                return leftKey - rightKey;
            })
            .map((subscription) => ({
                name: subscription.name,
                path: subscription.path,
                nodeCount: state.nodes.filter((node) => node.subscription_id === subscription.id).length,
                importedNodeCount: state.nodes.filter(
                    (node) => node.subscription_id === subscription.id && node.source_id
                ).length,
                sourceCount: Array.isArray(subscription.source_ids) ? subscription.source_ids.length : 0,
                sub_order: subscription.sub_order || 0,
                updated_at: subscription.updated_at || null,
                converter_backend: subscription.converter_backend || 'sub.xeton.dev'
            }));
    }

    async getSubscription(path) {
        const state = await this.read();
        return this.findSubscription(state, path);
    }

    async listNodes(path) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return null;
        const sourceNames = new Map(state.sources.map((source) => [source.id, source.name]));
        return this.nodesOf(state, subscription.id).map((node) => ({
            id: node.id,
            name: node.name,
            original_link: node.original_link,
            node_order: node.node_order,
            source_id: node.source_id || null,
            source_name: node.source_id ? sourceNames.get(node.source_id) || null : null,
            enabled: node.enabled === null || node.enabled === undefined ? 1 : node.enabled
        }));
    }

    async getEnabledLinks(path) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return null;
        return this.nodesOf(state, subscription.id)
            .filter((node) => node.enabled === null || node.enabled === undefined || node.enabled === 1)
            .map((node) => node.original_link);
    }

    async touch(state, subscriptionId, now) {
        const subscription = state.subscriptions.find((item) => item.id === subscriptionId);
        if (subscription) subscription.updated_at = now;
    }

    async createSubscription(name, path) {
        const state = await this.read();
        if (this.findSubscription(state, path)) {
            return { ok: false, reason: 'duplicate' };
        }
        const now = Date.now();
        const id = (state.seq.subscriptions += 1);
        state.subscriptions.push({
            id,
            name,
            path,
            sub_order: now,
            updated_at: now,
            converter_backend: 'sub.xeton.dev'
        });
        await this.write(state);
        return { ok: true, id };
    }

    async reorderSubscriptions(orders) {
        const state = await this.read();
        for (const { path, order } of orders) {
            const subscription = this.findSubscription(state, path);
            if (subscription) subscription.sub_order = Number(order);
        }
        await this.write(state);
    }

    async updateSubscriptionInfo(path, { name, path: newPath, converter_backend }) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        if (newPath !== path && this.findSubscription(state, newPath)) {
            return { ok: false, reason: 'duplicate' };
        }
        subscription.name = name;
        subscription.path = newPath;
        subscription.converter_backend = converter_backend;
        await this.write(state);
        return { ok: true, subscription };
    }

    async deleteSubscription(path) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: true, removedNodes: 0 };
        const before = state.nodes.length;
        state.subscriptions = state.subscriptions.filter((item) => item.id !== subscription.id);
        state.nodes = state.nodes.filter((node) => node.subscription_id !== subscription.id);
        await this.write(state);
        return { ok: true, removedNodes: before - state.nodes.length };
    }

    async appendNodes(path, normalizedNodes) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        const now = Date.now();
        for (const node of normalizedNodes) {
            const id = (state.seq.nodes += 1);
            state.nodes.push({
                id,
                subscription_id: subscription.id,
                name: node.name,
                original_link: node.content,
                node_order: Number.isFinite(node.order) ? node.order : now,
                enabled: 1
            });
        }
        subscription.updated_at = now;
        await this.write(state);
        return { ok: true, added: normalizedNodes.length };
    }

    async replaceNodes(path, normalizedNodes) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        const now = Date.now();
        state.nodes = state.nodes.filter((node) => node.subscription_id !== subscription.id);
        for (const node of normalizedNodes) {
            const id = (state.seq.nodes += 1);
            state.nodes.push({
                id,
                subscription_id: subscription.id,
                name: node.name,
                original_link: node.content,
                node_order: Number.isFinite(node.order) ? node.order : now,
                enabled: 1
            });
        }
        subscription.updated_at = now;
        await this.write(state);
        return { ok: true, count: normalizedNodes.length };
    }

    async deleteNodes(path, nodeIds) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        const ids = new Set(nodeIds.map(Number));
        const removed = state.nodes.filter(
            (node) => ids.has(node.id) && node.subscription_id === subscription.id
        );
        const before = state.nodes.length;
        state.nodes = state.nodes.filter(
            (node) => !(ids.has(node.id) && node.subscription_id === subscription.id)
        );
        this.recordSourceExclusions(state, subscription, removed);
        await this.touch(state, subscription.id, Date.now());
        await this.write(state);
        return { ok: true, removed: before - state.nodes.length };
    }

    // Deleting an imported node turns the implicit "all nodes" binding into an
    // explicit allowlist, so the next refresh does not resurrect it.
    recordSourceExclusions(state, subscription, removedNodes) {
        const removedBySource = new Map();
        for (const node of removedNodes) {
            if (!node.source_id) continue;
            if (!removedBySource.has(node.source_id)) removedBySource.set(node.source_id, new Set());
            removedBySource.get(node.source_id).add(node.original_link);
        }
        for (const [sourceId, links] of removedBySource) {
            const selection = subscription.source_selections?.[sourceId];
            const available = state.source_nodes
                .filter((node) => node.source_id === sourceId)
                .map((node) => node.original_link);
            const nextSelection = (Array.isArray(selection) ? selection : available)
                .filter((link) => !links.has(link));
            subscription.source_selections = {
                ...(subscription.source_selections || {}),
                [sourceId]: nextSelection
            };
        }
    }

    async reorderNodes(path, orders) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        for (const { id, order } of orders) {
            const node = state.nodes.find(
                (item) => item.id === Number(id) && item.subscription_id === subscription.id
            );
            if (node) node.node_order = Number(order);
        }
        await this.write(state);
        return { ok: true };
    }

    async updateNode(path, nodeId, rawContent) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        const node = state.nodes.find(
            (item) => item.id === Number(nodeId) && item.subscription_id === subscription.id
        );
        if (!node) return { ok: false, reason: 'node-missing' };

        const normalized = normalizeNodeInput({ content: rawContent }, node.node_order);
        if (!normalized) return { ok: false, reason: 'invalid-node' };
        node.original_link = normalized.content;
        node.name = normalized.name;
        // A hand-edited node no longer mirrors its source, otherwise the next
        // scheduled sync would silently revert the user's change.
        node.source_id = null;
        subscription.updated_at = Date.now();
        await this.write(state);
        return { ok: true };
    }

    async setNodeEnabled(path, nodeId, enabled) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };
        const node = state.nodes.find(
            (item) => item.id === Number(nodeId) && item.subscription_id === subscription.id
        );
        if (!node) return { ok: false, reason: 'node-missing' };
        node.enabled = enabled ? 1 : 0;
        subscription.updated_at = Date.now();
        await this.write(state);
        return { ok: true };
    }

    // ---- Imported subscription sources ----

    listSources(state) {
        return [...state.sources]
            .sort((left, right) => (left.id - right.id))
            .map((source) => this.decorateSource(state, source));
    }

    decorateSource(state, source) {
        const nodeCount = state.source_nodes.filter((node) => node.source_id === source.id).length;
        const boundPaths = state.subscriptions
            .filter((subscription) => Array.isArray(subscription.source_ids) && subscription.source_ids.includes(source.id))
            .map((subscription) => subscription.path);
        return {
            id: source.id,
            name: source.name,
            url: source.url,
            enabled: source.enabled === 0 ? 0 : 1,
            user_agent: source.user_agent || '',
            refresh_interval_minutes: source.refresh_interval_minutes ?? 0,
            last_fetched_at: source.last_fetched_at || null,
            last_error: source.last_error || null,
            node_count: nodeCount,
            subscription_paths: boundPaths
        };
    }

    async listSourcesWithState() {
        const state = await this.read();
        return this.listSources(state);
    }

    async getSource(sourceId) {
        const state = await this.read();
        return state.sources.find((source) => source.id === Number(sourceId)) || null;
    }

    async createSource({ name, url, userAgent, refreshInterval }) {
        const state = await this.read();
        const id = (state.seq.sources += 1);
        const now = Date.now();
        state.sources.push({
            id,
            name,
            url,
            enabled: 1,
            user_agent: userAgent || '',
            refresh_interval_minutes: normalizeRefreshInterval(refreshInterval),
            created_at: now,
            updated_at: now,
            last_fetched_at: null,
            last_error: null
        });
        await this.write(state);
        return { ok: true, id };
    }

    async updateSource(sourceId, patch = {}) {
        const state = await this.read();
        const source = state.sources.find((item) => item.id === Number(sourceId));
        if (!source) return { ok: false, reason: 'missing' };
        if (patch.name !== undefined) source.name = String(patch.name);
        if (patch.url !== undefined) source.url = patch.url;
        if (patch.user_agent !== undefined) source.user_agent = String(patch.user_agent || '');
        if (patch.refresh_interval_minutes !== undefined) {
            source.refresh_interval_minutes = normalizeRefreshInterval(patch.refresh_interval_minutes);
        }
        if (patch.enabled !== undefined) source.enabled = patch.enabled ? 1 : 0;
        source.updated_at = Date.now();
        await this.write(state);
        return { ok: true };
    }

    async deleteSource(sourceId) {
        const state = await this.read();
        const id = Number(sourceId);
        const source = state.sources.find((item) => item.id === id);
        if (!source) return { ok: false, reason: 'missing' };
        state.sources = state.sources.filter((item) => item.id !== id);
        state.source_nodes = state.source_nodes.filter((node) => node.source_id !== id);
        state.nodes = state.nodes.filter((node) => node.source_id !== id);
        for (const subscription of state.subscriptions) {
            if (!Array.isArray(subscription.source_ids)) continue;
            subscription.source_ids = subscription.source_ids.filter((value) => value !== id);
            if (subscription.source_selections) {
                delete subscription.source_selections[id];
            }
        }
        await this.write(state);
        return { ok: true };
    }

    async replaceSourceNodes(sourceId, normalizedNodes) {
        const state = await this.read();
        const id = Number(sourceId);
        const source = state.sources.find((item) => item.id === id);
        if (!source) return { ok: false, reason: 'missing' };
        const now = Date.now();
        state.source_nodes = state.source_nodes.filter((node) => node.source_id !== id);
        normalizedNodes.forEach((node, index) => {
            const nodeId = (state.seq.sourceNodes += 1);
            state.source_nodes.push({
                id: nodeId,
                source_id: id,
                name: node.name,
                original_link: node.content,
                node_order: Number.isFinite(node.order) ? node.order : index
            });
        });
        source.last_fetched_at = now;
        source.updated_at = now;
        source.last_error = null;
        await this.write(state);
        return { ok: true, count: normalizedNodes.length };
    }

    async markSourceFailure(sourceId, message) {
        const state = await this.read();
        const source = state.sources.find((item) => item.id === Number(sourceId));
        if (!source) return { ok: false, reason: 'missing' };
        source.last_fetched_at = Date.now();
        source.updated_at = Date.now();
        source.last_error = String(message || '更新失败').slice(0, 500);
        await this.write(state);
        return { ok: true };
    }

    async listSourceNodes(sourceId) {
        const state = await this.read();
        const source = state.sources.find((item) => item.id === Number(sourceId));
        if (!source) return null;
        return state.source_nodes
            .filter((node) => node.source_id === source.id)
            .sort((left, right) => (left.node_order - right.node_order) || (left.id - right.id))
            .map((node) => ({
                id: node.id,
                name: node.name,
                original_link: node.original_link,
                node_order: node.node_order
            }));
    }

    async listDueSources(now = Date.now()) {
        const state = await this.read();
        return state.sources
            .filter((source) => source.enabled !== 0)
            .filter((source) => (source.refresh_interval_minutes ?? 0) > 0)
            .filter((source) => {
                const intervalMs = (source.refresh_interval_minutes ?? 0) * 60 * 1000;
                return (source.last_fetched_at || 0) + intervalMs <= now;
            })
            .map((source) => ({ ...source }));
    }

    async listSubscriptionSources(path) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return null;
        return {
            source_ids: Array.isArray(subscription.source_ids) ? subscription.source_ids : [],
            selections: subscription.source_selections || {}
        };
    }

    async bindSubscriptionSources(path, { sourceIds = [], selections = {} } = {}) {
        const state = await this.read();
        const subscription = this.findSubscription(state, path);
        if (!subscription) return { ok: false, reason: 'missing' };

        const validIds = [];
        for (const rawId of sourceIds) {
            const id = Number(rawId);
            if (!state.sources.some((source) => source.id === id) || validIds.includes(id)) continue;
            validIds.push(id);
        }

        const nextSelections = {};
        for (const id of validIds) {
            const available = state.source_nodes
                .filter((node) => node.source_id === id)
                .map((node) => node.original_link);
            const rawSelection = Object.prototype.hasOwnProperty.call(selections, id) ? selections[id] : null;
            if (Array.isArray(rawSelection)) {
                const allow = new Set(rawSelection.map((link) => String(link)));
                nextSelections[id] = available.filter((link) => allow.has(link));
            } else {
                nextSelections[id] = null;
            }
        }

        const removedSourceIds = (subscription.source_ids || []).filter((id) => !validIds.includes(id));
        if (removedSourceIds.length > 0) {
            const removed = new Set(removedSourceIds);
            state.nodes = state.nodes.filter(
                (node) => !(node.subscription_id === subscription.id && removed.has(node.source_id))
            );
        }

        subscription.source_ids = validIds;
        subscription.source_selections = nextSelections;
        subscription.updated_at = Date.now();

        let changed = 0;
        for (const id of validIds) {
            changed += this.applySourceToState(state, id, Date.now());
        }
        await this.write(state);
        return { ok: true, changed };
    }

    async syncSourceIntoSubscriptions(sourceId) {
        const state = await this.read();
        if (!state.sources.some((source) => source.id === Number(sourceId))) {
            return { ok: false, reason: 'missing' };
        }
        const changed = this.applySourceToState(state, Number(sourceId), Date.now());
        await this.write(state);
        return { ok: true, changed };
    }

    // Mirrors the cached source nodes into every bound subscription while
    // keeping per-node enable/disable state the user set in the panel.
    applySourceToState(state, sourceId, now) {
        const sourceNodes = state.source_nodes
            .filter((node) => node.source_id === sourceId)
            .sort((left, right) => (left.node_order - right.node_order) || (left.id - right.id));
        let changed = 0;

        for (const subscription of state.subscriptions) {
            if (!Array.isArray(subscription.source_ids) || !subscription.source_ids.includes(sourceId)) continue;

            const selection = subscription.source_selections?.[sourceId];
            const allow = Array.isArray(selection) ? new Set(selection) : null;
            const desired = allow ? sourceNodes.filter((node) => allow.has(node.original_link)) : sourceNodes;

            const existing = state.nodes.filter(
                (node) => node.subscription_id === subscription.id && node.source_id === sourceId
            );
            const existingByLink = new Map(existing.map((node) => [node.original_link, node]));
            const subscriptionNodes = state.nodes.filter((node) => node.subscription_id === subscription.id);
            let nextOrder = subscriptionNodes.reduce(
                (max, node) => Math.max(max, Number(node.node_order) || 0), 0
            );
            const validIds = new Set();

            for (const sourceNode of desired) {
                const previous = existingByLink.get(sourceNode.original_link);
                if (previous) {
                    validIds.add(previous.id);
                    if (previous.name !== sourceNode.name) {
                        previous.name = sourceNode.name;
                        changed += 1;
                    }
                    continue;
                }
                nextOrder += 1;
                const id = (state.seq.nodes += 1);
                state.nodes.push({
                    id,
                    subscription_id: subscription.id,
                    source_id: sourceId,
                    name: sourceNode.name,
                    original_link: sourceNode.original_link,
                    node_order: nextOrder,
                    enabled: 1
                });
                validIds.add(id);
                changed += 1;
            }

            const before = state.nodes.length;
            state.nodes = state.nodes.filter(
                (node) => !(node.subscription_id === subscription.id && node.source_id === sourceId && !validIds.has(node.id))
            );
            changed += before - state.nodes.length;
            subscription.updated_at = now;
        }

        return changed;
    }

    async verifySession(sessionId) {
        if (!sessionId) return false;
        const signed = await this.verifySignedSession(sessionId);
        if (signed !== null) return signed;
        const state = await this.read();
        const now = Date.now();
        const session = state.sessions.find((item) => item.session_id === sessionId);
        if (!session || !(session.expires_at > now)) return false;
        session.expires_at = now + SESSION_TTL_MS;
        await this.write(state);
        return true;
    }

    async verifySignedSession(token) {
        if (!this.sessionSecret) return null;
        const separator = token.lastIndexOf('.');
        if (separator <= 0) return null;
        const payload = token.slice(0, separator);
        const signature = token.slice(separator + 1);
        try {
            const expected = await signSessionPayload(this.sessionSecret, payload);
            if (expected !== signature) return false;
            const data = JSON.parse(new TextDecoder().decode(base64UrlDecodeToBytes(payload)));
            return typeof data?.u === 'string' && Number(data.e) > Date.now();
        } catch {
            return false;
        }
    }

    async createSession(username) {
        const now = Date.now();
        const expiresAt = now + SESSION_TTL_MS;
        if (this.sessionSecret) {
            try {
                const payload = base64UrlEncodeBytes(
                    new TextEncoder().encode(JSON.stringify({ u: username, e: expiresAt }))
                );
                const signature = await signSessionPayload(this.sessionSecret, payload);
                return `${payload}.${signature}`;
            } catch {
                // Fall back to KV sessions when WebCrypto is unavailable.
            }
        }
        const state = await this.read();
        state.sessions = state.sessions.filter(
            (item) => item.username !== username && item.expires_at >= now
        );
        const sessionId = crypto.randomUUID();
        state.sessions.push({ session_id: sessionId, username, expires_at: expiresAt });
        await this.write(state);
        return sessionId;
    }

    async destroySession(sessionId) {
        const state = await this.read();
        const before = state.sessions.length;
        state.sessions = state.sessions.filter((item) => item.session_id !== sessionId);
        if (state.sessions.length !== before) {
            await this.write(state);
        }
    }
}
