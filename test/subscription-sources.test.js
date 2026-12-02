import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/app/createApp.jsx';
import { MemoryKVAdapter } from '../src/adapters/kv/memoryKv.js';
import { SubhubAdminStore } from '../src/admin/subhubStore.js';
import { ProxyParser } from '../src/parsers/ProxyParser.js';
import {
    fetchSourceNodes,
    normalizeSourceNodes,
    proxyObjectToLink,
    refreshDueSources
} from '../src/services/subscriptionSourceService.js';
import { encodeBase64 } from '../src/utils.js';

const BASE64_SS_A = 'ss://YWVzLTEyOC1nY206cGFzcw@example.com:8388#节点A';
const BASE64_SS_B = 'ss://YWVzLTEyOC1nY206cGFzcw@example.com:8389#节点B';

afterEach(() => {
    vi.unstubAllGlobals();
});

function stubFetch(body, { status = 200 } = {}) {
    const mock = vi.fn(async () => new Response(body, { status }));
    vi.stubGlobal('fetch', mock);
    return mock;
}

describe('proxyObjectToLink round-trips through the URI parsers', () => {
    const cases = [
        {
            label: 'shadowsocks',
            proxy: {
                type: 'shadowsocks',
                tag: 'SS 香港',
                server: '1.2.3.4',
                server_port: 8388,
                method: 'aes-128-gcm',
                password: 'pass:word'
            },
            check: (parsed) => {
                expect(parsed.type).toBe('shadowsocks');
                expect(parsed.method).toBe('aes-128-gcm');
                expect(parsed.password).toBe('pass:word');
            }
        },
        {
            label: 'vmess',
            proxy: {
                type: 'vmess',
                tag: 'VMess 日本',
                server: '5.6.7.8',
                server_port: 443,
                uuid: '11111111-2222-3333-4444-555555555555',
                alter_id: 0,
                security: 'auto',
                transport: { type: 'ws', path: '/ws', headers: { host: 'cdn.example.com' } },
                tls: { enabled: true, server_name: 'cdn.example.com' }
            },
            check: (parsed) => {
                expect(parsed.type).toBe('vmess');
                expect(parsed.uuid).toBe('11111111-2222-3333-4444-555555555555');
                expect(parsed.transport.type).toBe('ws');
                expect(parsed.transport.path).toBe('/ws');
            }
        },
        {
            label: 'vless reality',
            proxy: {
                type: 'vless',
                tag: 'VLESS 新加坡',
                server: '9.9.9.9',
                server_port: 8443,
                uuid: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
                flow: 'xtls-rprx-vision',
                tls: {
                    enabled: true,
                    server_name: 'www.example.com',
                    reality: { enabled: true, public_key: 'pubkey', short_id: 'abcd' }
                },
                transport: { type: 'grpc', service_name: 'grpc-svc' }
            },
            check: (parsed) => {
                expect(parsed.type).toBe('vless');
                expect(parsed.tls.reality.public_key).toBe('pubkey');
                expect(parsed.transport.service_name).toBe('grpc-svc');
                expect(parsed.flow).toBe('xtls-rprx-vision');
            }
        },
        {
            label: 'trojan',
            proxy: {
                type: 'trojan',
                tag: 'Trojan 美国',
                server: '2.2.2.2',
                server_port: 443,
                password: 'secret',
                tls: { enabled: true, server_name: 'trojan.example.com' }
            },
            check: (parsed) => {
                expect(parsed.type).toBe('trojan');
                expect(parsed.password).toBe('secret');
                expect(parsed.tls.server_name).toBe('trojan.example.com');
            }
        },
        {
            label: 'hysteria2',
            proxy: {
                type: 'hysteria2',
                tag: 'Hy2 台湾',
                server: '3.3.3.3',
                server_port: 443,
                password: 'hy2pass',
                obfs: { type: 'salamander', password: 'obfs-pass' },
                ports: '20000-30000',
                up: 50,
                down: 200
            },
            check: (parsed) => {
                expect(parsed.type).toBe('hysteria2');
                expect(parsed.obfs.type).toBe('salamander');
                expect(parsed.ports).toBe('20000-30000');
                expect(parsed.up).toBe(50);
            }
        },
        {
            label: 'tuic',
            proxy: {
                type: 'tuic',
                tag: 'TUIC 韩国',
                server: '4.4.4.4',
                server_port: 443,
                uuid: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
                password: 'tuicpass',
                congestion_control: 'bbr',
                udp_relay_mode: 'native'
            },
            check: (parsed) => {
                expect(parsed.type).toBe('tuic');
                expect(parsed.uuid).toBe('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee');
                expect(parsed.password).toBe('tuicpass');
            }
        },
        {
            label: 'anytls',
            proxy: {
                type: 'anytls',
                tag: 'AnyTLS 德国',
                server: '6.6.6.6',
                server_port: 443,
                password: 'anypass',
                tls: { enabled: true, server_name: 'any.example.com' }
            },
            check: (parsed) => {
                expect(parsed.type).toBe('anytls');
                expect(parsed.password).toBe('anypass');
                expect(parsed.server).toBe('6.6.6.6');
            }
        }
    ];

    for (const testCase of cases) {
        it(`serialises and re-parses ${testCase.label}`, async () => {
            const link = proxyObjectToLink(testCase.proxy);
            expect(link).toBeTruthy();
            const parsed = await ProxyParser.parse(link);
            expect(parsed).toBeTruthy();
            expect(parsed.server).toBe(testCase.proxy.server);
            expect(parsed.server_port).toBe(testCase.proxy.server_port);
            expect(parsed.tag).toBe(testCase.proxy.tag);
            testCase.check(parsed);
        });
    }
});

describe('fetchSourceNodes', () => {
    it('decodes base64 URI subscriptions', async () => {
        stubFetch(encodeBase64(`${BASE64_SS_A}\n${BASE64_SS_B}`));
        const nodes = await fetchSourceNodes({ url: 'https://sub.example.com/api?token=1' });

        expect(nodes).toHaveLength(2);
        expect(nodes[0].name).toBe('节点A');
        expect(nodes[1].content).toContain('example.com:8389');
    });

    it('converts clash yaml proxies into links', async () => {
        stubFetch(`proxies:
  - name: yaml-ss
    type: ss
    server: 1.1.1.1
    port: 8388
    cipher: aes-128-gcm
    password: pass
  - name: yaml-vless
    type: vless
    server: 2.2.2.2
    port: 443
    uuid: 11111111-2222-3333-4444-555555555555
    tls: true
    servername: example.com
    network: ws
    ws-opts:
      path: /ws
`);
        const nodes = await fetchSourceNodes({ url: 'https://sub.example.com/clash' });

        expect(nodes.map((node) => node.name)).toEqual(['yaml-ss', 'yaml-vless']);
        expect(nodes[0].content.startsWith('ss://')).toBe(true);
        expect(nodes[1].content.startsWith('vless://')).toBe(true);
    });

    it('converts sing-box outbounds into links', async () => {
        stubFetch(JSON.stringify({
            outbounds: [
                { type: 'selector', tag: 'proxy', outbounds: ['node'] },
                {
                    type: 'trojan',
                    tag: 'singbox-trojan',
                    server: '3.3.3.3',
                    server_port: 443,
                    password: 'secret',
                    tls: { enabled: true, server_name: 'example.com' }
                }
            ]
        }));
        const nodes = await fetchSourceNodes({ url: 'https://sub.example.com/singbox' });

        expect(nodes).toHaveLength(1);
        expect(nodes[0].name).toBe('singbox-trojan');
        expect(nodes[0].content.startsWith('trojan://')).toBe(true);
    });

    it('throws on upstream errors so the source status shows the failure', async () => {
        stubFetch('nope', { status: 502 });
        await expect(fetchSourceNodes({ url: 'https://sub.example.com/bad' })).rejects.toThrow('HTTP 502');
    });
});

describe('aggregation store', () => {
    function createStore() {
        return new SubhubAdminStore(new MemoryKVAdapter());
    }

    it('binds a source, syncs nodes and preserves user state', async () => {
        const store = createStore();
        await store.createSubscription('聚合订阅', 'aggsub');
        const created = await store.createSource({ name: '源 A', url: 'https://a.example/sub' });

        await store.replaceSourceNodes(created.id, normalizeSourceNodes([BASE64_SS_A, BASE64_SS_B]));
        await store.bindSubscriptionSources('aggsub', { sourceIds: [created.id], selections: {} });

        const synced = await store.listNodes('aggsub');
        expect(synced).toHaveLength(2);
        expect(synced[0].source_name).toBe('源 A');

        await store.setNodeEnabled('aggsub', synced[0].id, false);

        await store.replaceSourceNodes(created.id, normalizeSourceNodes([
            BASE64_SS_A,
            BASE64_SS_B,
            'ss://YWVzLTEyOC1nY206cGFzcw@example.com:8390#节点C'
        ]));
        await store.syncSourceIntoSubscriptions(created.id);

        const afterSync = await store.listNodes('aggsub');
        expect(afterSync).toHaveLength(3);
        expect(afterSync.find((node) => node.id === synced[0].id).enabled).toBe(0);

        await store.deleteNodes('aggsub', [afterSync[2].id]);
        await store.syncSourceIntoSubscriptions(created.id);
        expect(await store.listNodes('aggsub')).toHaveLength(2);
    });

    it('supports importing only selected source nodes', async () => {
        const store = createStore();
        await store.createSubscription('部分订阅', 'partsub');
        const created = await store.createSource({ name: '源 B', url: 'https://b.example/sub' });
        await store.replaceSourceNodes(created.id, normalizeSourceNodes([BASE64_SS_A, BASE64_SS_B]));

        await store.bindSubscriptionSources('partsub', {
            sourceIds: [created.id],
            selections: { [created.id]: [BASE64_SS_A] }
        });

        const nodes = await store.listNodes('partsub');
        expect(nodes).toHaveLength(1);
        expect(nodes[0].original_link).toBe(BASE64_SS_A);

        await store.replaceSourceNodes(created.id, normalizeSourceNodes([BASE64_SS_B]));
        await store.syncSourceIntoSubscriptions(created.id);
        expect(await store.listNodes('partsub')).toHaveLength(0);
    });

    it('detaches an imported node when it is edited by hand', async () => {
        const store = createStore();
        await store.createSubscription('编辑订阅', 'editsub');
        const created = await store.createSource({ name: '源 C', url: 'https://c.example/sub' });
        await store.replaceSourceNodes(created.id, normalizeSourceNodes([BASE64_SS_A]));
        await store.bindSubscriptionSources('editsub', { sourceIds: [created.id], selections: {} });

        const [node] = await store.listNodes('editsub');
        await store.updateNode('editsub', node.id, BASE64_SS_B);
        await store.syncSourceIntoSubscriptions(created.id);

        const nodes = await store.listNodes('editsub');
        expect(nodes).toHaveLength(2);
        expect(nodes.find((item) => item.id === node.id).source_id).toBe(null);
        expect(nodes.find((item) => item.id === node.id).original_link).toBe(BASE64_SS_B);
    });

    it('refreshes only sources whose interval is due and syncs them', async () => {
        const store = createStore();
        await store.createSubscription('定时订阅', 'cronsub');
        const created = await store.createSource({
            name: '源 D',
            url: 'https://d.example/sub',
            refreshInterval: 60
        });
        await store.bindSubscriptionSources('cronsub', { sourceIds: [created.id], selections: {} });

        stubFetch(encodeBase64(`${BASE64_SS_A}\n${BASE64_SS_B}`));
        const firstRun = await refreshDueSources(store);
        expect(firstRun).toHaveLength(1);
        expect(firstRun[0]).toMatchObject({ id: created.id, ok: true, count: 2 });
        expect(await store.listNodes('cronsub')).toHaveLength(2);

        const secondRun = await refreshDueSources(store);
        expect(secondRun).toHaveLength(0);
    });
});

describe('source admin api and login', () => {
    function createTestApp(kv) {
        return createApp({
            kv,
            assetFetcher: null,
            logger: { log() {}, warn() {}, error() {} },
            config: { configTtlSeconds: 0, shortLinkTtlSeconds: null },
            admin: { username: 'pika', password: 'secret', path: 'admin' }
        });
    }

    async function login(app, origin = 'http://localhost') {
        const res = await app.request(`${origin}/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'pika', password: 'secret' })
        });
        return { res, cookie: (res.headers.get('set-cookie') || '').split(';')[0] };
    }

    it('authenticates from runtime credentials without request env', async () => {
        const app = createTestApp(new MemoryKVAdapter());
        const { res, cookie } = await login(app);

        expect(res.status).toBe(200);
        expect(cookie).toContain('session=');
    });

    it('omits the Secure flag on plain HTTP and keeps it on HTTPS', async () => {
        const app = createTestApp(new MemoryKVAdapter());
        const httpLogin = await login(app);
        const httpsLogin = await login(app, 'https://localhost');

        expect(httpLogin.res.headers.get('set-cookie')).not.toContain('Secure');
        expect(httpsLogin.res.headers.get('set-cookie')).toContain('Secure');
    });

    it('creates, refreshes and binds an imported source', async () => {
        stubFetch(encodeBase64(`${BASE64_SS_A}\n${BASE64_SS_B}`));
        const app = createTestApp(new MemoryKVAdapter());
        const { cookie } = await login(app);

        await app.request('http://localhost/admin/api/subscriptions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ name: '聚合订阅', path: 'aggsub' })
        });

        const createdSource = await app.request('http://localhost/admin/api/sources', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ name: '源 A', url: 'https://sub.example.com/a', refresh_interval_minutes: 60 })
        });
        const createdBody = await createdSource.json();
        expect(createdSource.status).toBe(200);
        expect(createdBody.data.refresh).toMatchObject({ ok: true, count: 2 });

        const bind = await app.request('http://localhost/admin/api/subscriptions/aggsub/sources', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ sourceIds: [createdBody.data.id], selections: {} })
        });
        expect(bind.status).toBe(200);

        const nodes = await app.request('http://localhost/admin/api/subscriptions/aggsub/nodes', {
            headers: { Cookie: cookie }
        });
        expect(await nodes.json()).toMatchObject({ data: [{ name: '节点A' }, { name: '节点B' }] });

        const content = await app.request('http://localhost/aggsub');
        expect(await content.text()).toContain('ss://');
    });
});
