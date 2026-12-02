import { decodeSubscriptionContent } from '../parsers/subscription/httpSubscriptionFetcher.js';
import { parseSubscriptionContent } from '../parsers/subscription/subscriptionContentParser.js';
import { SubhubAdminStore, normalizeNodeInput, normalizeSourceUrl } from '../admin/subhubStore.js';

const DEFAULT_SOURCE_USER_AGENT = 'clash.meta/1.19.0';
const MAX_SOURCE_NODES = 3000;

function asArray(value) {
    if (value === undefined || value === null) return [];
    return Array.isArray(value) ? value : [value];
}

function firstValue(value) {
    const list = asArray(value);
    return list.length > 0 ? list[0] : undefined;
}

function buildName(proxy) {
    return String(proxy.tag || proxy.name || `${proxy.type || 'node'}-${proxy.server || ''}`);
}

function hostPart(server) {
    const value = String(server || '');
    return value.includes(':') && !value.startsWith('[') ? `[${value}]` : value;
}

function buildQuery(entries) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(entries)) {
        if (value === undefined || value === null || value === '') continue;
        params.set(key, String(value));
    }
    const query = params.toString();
    return query ? `?${query}` : '';
}

function transportOf(proxy) {
    return proxy.transport && typeof proxy.transport === 'object' ? proxy.transport : null;
}

function transportHost(transport) {
    if (!transport) return undefined;
    return firstValue(transport.headers?.host) || firstValue(transport.host);
}

function tlsOf(proxy) {
    const tls = proxy.tls;
    if (!tls || tls.enabled === false) return null;
    return tls;
}

function tlsParams(tls, { forceTls = false } = {}) {
    if (!tls) {
        return { security: forceTls ? 'tls' : 'none' };
    }
    const reality = tls.reality && (tls.reality.enabled !== false)
        ? tls.reality
        : null;
    return {
        security: reality ? 'reality' : 'tls',
        sni: tls.server_name || tls.sni,
        alpn: asArray(tls.alpn).join(','),
        allowInsecure: tls.insecure ? '1' : undefined,
        fp: tls.utls?.fingerprint,
        pbk: reality?.public_key,
        sid: reality?.short_id
    };
}

function transportParams(transport) {
    if (!transport || !transport.type || transport.type === 'tcp') return {};
    return {
        type: transport.type,
        path: transport.path,
        host: transportHost(transport),
        serviceName: transport.service_name
    };
}

function serializeShadowsocks(proxy) {
    const userInfo = encodeBase64Binary(`${proxy.method}:${proxy.password}`);
    const plugin = proxy.plugin
        ? `${proxy.plugin}${Object.entries(proxy.plugin_opts || {})
            .map(([key, value]) => `;${key}=${value}`)
            .join('')}`
        : undefined;
    const query = buildQuery({ plugin });
    return `ss://${encodeURIComponent(userInfo)}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

// Works in Workers and Node without importing Buffer.
function encodeBase64Binary(input) {
    const bytes = new TextEncoder().encode(input);
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
}

function serializeVmess(proxy) {
    const transport = transportOf(proxy);
    const tls = tlsOf(proxy);
    const network = transport?.type || proxy.network || 'tcp';
    const config = {
        v: '2',
        ps: buildName(proxy),
        add: proxy.server,
        port: String(proxy.server_port ?? ''),
        id: proxy.uuid,
        aid: String(proxy.alter_id ?? 0),
        scy: proxy.security || 'auto',
        net: network,
        type: 'none',
        host: transportHost(transport) || (network === 'h2' ? asArray(transport?.host).join(',') : undefined),
        path: network === 'grpc' ? transport?.service_name : transport?.path,
        tls: tls ? 'tls' : '',
        sni: tls?.server_name,
        alpn: asArray(tls?.alpn).join(','),
        fp: tls?.utls?.fingerprint
    };
    return `vmess://${encodeBase64Binary(JSON.stringify(config))}`;
}

function serializeVless(proxy) {
    const tls = tlsOf(proxy);
    const query = buildQuery({
        encryption: 'none',
        ...tlsParams(tls),
        ...transportParams(transportOf(proxy)),
        flow: proxy.flow
    });
    return `vless://${encodeURIComponent(proxy.uuid)}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

function serializeTrojan(proxy) {
    const tls = tlsOf(proxy) || { enabled: true };
    const query = buildQuery({
        ...tlsParams(tls, { forceTls: true }),
        ...transportParams(transportOf(proxy)),
        flow: proxy.flow
    });
    return `trojan://${encodeURIComponent(proxy.password || '')}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

function serializeHysteria2(proxy) {
    const tls = tlsOf(proxy) || { enabled: true };
    const obfs = proxy.obfs && typeof proxy.obfs === 'object' ? proxy.obfs : null;
    const up = proxy.up ?? proxy.up_mbps;
    const down = proxy.down ?? proxy.down_mbps;
    const query = buildQuery({
        ...tlsParams(tls, { forceTls: true }),
        obfs: obfs?.type,
        'obfs-password': obfs?.password,
        // Numeric bandwidth must go through *mbps so the parser keeps it numeric.
        upmbps: typeof up === 'number' ? up : undefined,
        up: typeof up === 'number' ? undefined : up,
        downmbps: typeof down === 'number' ? down : undefined,
        down: typeof down === 'number' ? undefined : down,
        mport: proxy.ports,
        'hop-interval': proxy.hop_interval,
        'fast-open': proxy.fast_open ? '1' : undefined
    });
    const password = proxy.password ?? proxy.auth ?? '';
    return `hysteria2://${encodeURIComponent(password)}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

function serializeTuic(proxy) {
    const tls = tlsOf(proxy) || { enabled: true };
    const query = buildQuery({
        ...tlsParams(tls, { forceTls: true }),
        congestion_control: proxy.congestion_control,
        udp_relay_mode: proxy.udp_relay_mode,
        'zero-rtt': proxy.zero_rtt ? '1' : undefined,
        'reduce-rtt': proxy.reduce_rtt ? '1' : undefined,
        'fast-open': proxy.fast_open ? '1' : undefined
    });
    const userInfo = `${proxy.uuid || ''}:${proxy.password || ''}`;
    return `tuic://${encodeURIComponent(userInfo)}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

function serializeAnytls(proxy) {
    const tls = tlsOf(proxy) || { enabled: true };
    const query = buildQuery({
        ...tlsParams(tls, { forceTls: true }),
        udp: proxy.udp === undefined ? undefined : '1'
    });
    return `anytls://${encodeURIComponent(proxy.password || '')}@${hostPart(proxy.server)}:${proxy.server_port}${query}#${encodeURIComponent(buildName(proxy))}`;
}

/**
 * Convert a parsed proxy object (Clash-style or Sing-Box outbound) back into a
 * share link so imported sources travel through the same node pipeline as
 * manually added nodes.
 */
export function proxyObjectToLink(proxy) {
    if (!proxy || typeof proxy !== 'object' || !proxy.server || !proxy.server_port) return null;
    const type = String(proxy.type || '').toLowerCase();
    switch (type) {
        case 'ss':
        case 'shadowsocks':
            return proxy.method && proxy.password ? serializeShadowsocks(proxy) : null;
        case 'vmess':
            return proxy.uuid ? serializeVmess(proxy) : null;
        case 'vless':
            return proxy.uuid ? serializeVless(proxy) : null;
        case 'trojan':
            return serializeTrojan(proxy);
        case 'hysteria':
        case 'hysteria2':
        case 'hy2':
            return serializeHysteria2(proxy);
        case 'tuic':
            return proxy.uuid ? serializeTuic(proxy) : null;
        case 'anytls':
            return serializeAnytls(proxy);
        default:
            return null;
    }
}

export function normalizeSourceNodes(entries) {
    const nodes = [];
    const seen = new Set();
    for (let index = 0; index < entries.length; index += 1) {
        const entry = entries[index];
        const link = typeof entry === 'string' ? entry.trim() : '';
        if (!link) continue;
        const normalized = normalizeNodeInput({ content: link }, index);
        if (!normalized || seen.has(normalized.content)) continue;
        seen.add(normalized.content);
        nodes.push(normalized);
        if (nodes.length >= MAX_SOURCE_NODES) break;
    }
    return nodes;
}

export async function fetchSourceNodes(source) {
    const url = normalizeSourceUrl(source?.url);
    if (!url) throw new Error('订阅链接格式无效');
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'User-Agent': source.user_agent || DEFAULT_SOURCE_USER_AGENT,
            Accept: '*/*'
        },
        redirect: 'follow',
        // Upstream providers can hang; fail fast so cron and the panel stay responsive.
        signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
            ? AbortSignal.timeout(20000)
            : undefined
    });
    if (!response.ok) {
        throw new Error(`订阅请求失败：HTTP ${response.status}`);
    }
    const text = await response.text();
    if (!text.trim()) throw new Error('订阅内容为空');

    const content = decodeSubscriptionContent(text);
    const parsed = parseSubscriptionContent(content);
    const entries = Array.isArray(parsed)
        ? parsed
        : (parsed?.proxies || []).map((proxy) => proxyObjectToLink(proxy)).filter(Boolean);

    const nodes = normalizeSourceNodes(entries);
    if (nodes.length === 0) throw new Error('未从订阅中解析到可用节点');
    return nodes;
}

export async function refreshSource(store, sourceId) {
    const source = await store.getSource(sourceId);
    if (!source) return { ok: false, reason: 'missing' };
    try {
        const nodes = await fetchSourceNodes(source);
        await store.replaceSourceNodes(source.id, nodes);
        const synced = await store.syncSourceIntoSubscriptions(source.id);
        return { ok: true, count: nodes.length, changed: synced.changed || 0 };
    } catch (error) {
        await store.markSourceFailure(source.id, error?.message || '更新失败');
        return { ok: false, error: error?.message || '更新失败' };
    }
}

export async function refreshDueSources(store, { now = Date.now() } = {}) {
    const dueSources = await store.listDueSources(now);
    const results = [];
    for (const source of dueSources) {
        const result = await refreshSource(store, source.id);
        results.push({ id: source.id, name: source.name, ...result });
    }
    return results;
}

/**
 * Entry point shared by the Workers cron handler and the Node interval timer.
 */
export async function runScheduledRefresh(runtime, { now = Date.now() } = {}) {
    if (!runtime?.kv) return [];
    const store = new SubhubAdminStore(runtime.kv);
    return refreshDueSources(store, { now });
}
