<div align="center">
  <img src="./public/favicon.png" width="112" height="112" alt="Sublink Worker" />

  <h1>Sublink Worker</h1>

  <p><em>Convert, aggregate and re-publish proxy subscriptions from one place</em></p>

  <p>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-3DA639" alt="License" /></a>
    <img src="https://img.shields.io/badge/Cloudflare%20Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
    <img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Hono-4-E36002" alt="Hono" />
    <img src="https://img.shields.io/badge/Docker-supported-2496ED?logo=docker&logoColor=white" alt="Docker" />
  </p>

  <table>
    <tr>
      <td align="center" width="34%">
        <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/PIKACHUIM/sublink-worker">
          <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" height="32" />
        </a>
        <br /><sub>Cloudflare Workers · KV provisioned</sub>
      </td>
      <td align="center" width="33%">
        <a href="https://edgeone.ai/pages/new?repository-url=https%3A%2F%2Fgithub.com%2FPIKACHUIM%2Fsublink-worker&project-name=sublink-worker">
          <img src="https://img.shields.io/badge/Deploy-EdgeOne%20Makers-0052D9?style=for-the-badge" alt="Deploy to EdgeOne Makers" height="32" />
        </a>
        <br /><sub>Tencent EdgeOne · KV / Blob</sub>
      </td>
      <td align="center" width="33%">
        <a href="https://esa.console.aliyun.com/">
          <img src="https://img.shields.io/badge/Deploy-Alibaba%20Cloud%20ESA-FF6A00?style=for-the-badge" alt="Deploy to Alibaba Cloud ESA" height="32" />
        </a>
        <br /><sub>Alibaba Cloud ESA · EdgeKV</sub>
      </td>
    </tr>
  </table>

  <p>
    <a href="./README.md">简体中文</a> ·
    <b>English</b> ·
    <a href="./README.fa.md">فارسی</a> ·
    <a href="./README.ru.md">Русский</a>
  </p>

  <p>
    <a href="#overview">Overview</a> ·
    <a href="#features">Features</a> ·
    <a href="#one-click-deploy">Deploy</a> ·
    <a href="#subscription-panel">Panel</a> ·
    <a href="#local-development">Development</a> ·
    <a href="#environment-variables">Environment</a> ·
    <a href="#upstream-and-license">License</a>
  </p>
</div>

## Overview

Sublink Worker is a self-hostable subscription processor: it parses proxy nodes from different providers and formats, converts them into client-ready configs, and serves the result from a stable URL you control.

It is also a subscription manager. The built-in Sub-Hub panel keeps multiple subscription paths, lets you add, edit, reorder and toggle nodes, shows QR codes and one-click client import links, and can pull external subscriptions as **sources**: nodes are fetched, cached, refreshed on a schedule, and synced into your own subscriptions automatically.

This is a fork of [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker). It keeps the upstream conversion engine and multi-runtime design, and adds:

- **Subscription panel**: `/admin` with multiple paths, node CRUD, batch actions, drag-and-drop ordering and QR codes;
- **Source aggregation**: store many external subscriptions and import all or selected nodes;
- **Scheduled sync**: refresh via Cloudflare Cron or a Node timer and update bound subscriptions automatically;
- **Hardened login**: signed session cookies that do not depend on KV cross-colo consistency.

> This project ships no nodes and cannot guarantee third-party subscriptions work. Follow local laws and your provider's terms.

## Features

| Area | Capability |
| --- | --- |
| **Conversion** | Share links, Base64 subscriptions, HTTP(S) subscriptions, Clash YAML, Sing-Box JSON and Surge INI |
| **Output** | Sing-Box, Clash/Mihomo, Xray/V2Ray, Surge, Subconverter external config |
| **Protocols** | ShadowSocks, VMess, VLESS, Trojan, Hysteria2, TUIC, AnyTLS (plus Snell for Surge) |
| **Rules and groups** | Preset rule sets, custom rules, auto-select, country groups, fixed or random short links |
| **Subscription panel** | Multiple paths, enable/disable, batch delete and status changes, drag ordering, node editing, QR codes, client import |
| **Source aggregation** | Save external subscription URLs, cache their nodes, import all or a subset |
| **Scheduled refresh** | Cloudflare Cron (checks every 15 minutes) and a Node timer; bound subscriptions sync after each refresh |
| **Runtimes** | Cloudflare Workers, Node.js, Docker, Vercel, Tencent EdgeOne, Alibaba Cloud ESA |
| **UI languages** | 简体中文, English, فارسی, Русский |

<details>
<summary><strong>How source sync behaves</strong> (click to expand)</summary>

- Cached source nodes are de-duplicated by link. Every sync keeps the enable/disable state you set on imported nodes.
- Deleting an imported node records it as excluded for that source, so later refreshes do not bring it back.
- Editing an imported node detaches it from the source; subsequent syncs will not overwrite the edit.
- With a "selected nodes" binding, nodes added upstream are not imported automatically; reselect nodes or switch back to "all nodes".
- Deleting a source removes every node it imported into your subscriptions.

</details>

## One-click deploy

The row above links to all three platforms:

| Platform | Entry | Configure during deploy |
| --- | --- | --- |
| **Cloudflare Workers** | Official Deploy button | KV is provisioned; set admin secrets after deploy |
| **Tencent EdgeOne Makers** | EdgeOne Deploy button | Bind `SUBLINK_KV` and set `STORAGE_BACKEND=kv` (or `edgeone-blob`) |
| **Alibaba Cloud ESA** | ESA button opens the console (no URL-based deploy) | Build with `npm run build:esa`; create an EdgeKV namespace and set `SUBLINK_KV_NAMESPACE` |

### Cloudflare Workers

The button clones this repository and provisions a Worker and KV namespace (`wrangler.toml` intentionally omits the KV id so the deploy flow can allocate one).

Admin credentials are required after deployment; without them `/admin` returns "未配置管理员账号". Add them in Cloudflare Dashboard → Workers → your Worker → Settings → Variables and Secrets, or through the CLI:

```bash
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD
# Optional: dedicated session signing key; falls back to ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

- Panel: `https://<worker-name>.<your-subdomain>.workers.dev/admin`
- Cron: `[triggers]` in `wrangler.toml` starts automatically after deploy (checks due sources every 15 minutes).
- The minimum source refresh interval is 5 minutes; actual refresh granularity follows the Cron schedule.

### Tencent EdgeOne / Alibaba Cloud ESA

- **EdgeOne**: the button opens EdgeOne Makers with this repository prefilled; after creation bind KV (or Blob), set `STORAGE_BACKEND`, then add `ADMIN_USERNAME` / `ADMIN_PASSWORD`.
- **ESA**: the button opens the console; import the repository with the build settings in [Other deployment targets](#other-deployment-targets). An EdgeKV namespace and `SUBLINK_KV_NAMESPACE` are required.
- Neither platform has a built-in source scheduler; call `POST /admin/api/sources/refresh-all` from a platform cron or an external scheduler.

<details>
<summary><strong>GitHub Actions deployment</strong> (click to expand)</summary>

The repository ships `.github/workflows/deploy.yml`, triggered on pushes to `main` or manually. Configure these repository secrets:

| Secret | Required | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Yes | API token with Workers edit permission |
| `CF_ACCOUNT_ID` | Yes | Cloudflare account ID |
| `ADMIN_USERNAME` | Yes | Panel username, pushed to Worker secrets on deploy |
| `ADMIN_PASSWORD` | Yes | Panel password, pushed to Worker secrets on deploy |
| `SESSION_SECRET` | No | Dedicated session signing key |

The workflow finds or creates a KV namespace named `sublinks-kvdb` and injects its id into the `wrangler.toml` used for that deployment, so redeploys keep the same data.

</details>

<details>
<summary><strong>Other runtimes</strong> (click to expand)</summary>

**Node.js / Docker**

```bash
npm install
npm run build:node
ADMIN_USERNAME=admin ADMIN_PASSWORD=change-me node dist/node-server.cjs
```

```bash
docker compose up -d
# Set ADMIN_USERNAME / ADMIN_PASSWORD in .env or the shell
```

The Node runtime starts the source refresh timer on boot (checks every 300 seconds by default). Disable it with `DISABLE_SOURCE_CRON=true`, or adjust `SOURCE_CRON_TICK_SECONDS`.

**Vercel**

Use the repository's `vercel.json` and `api/index.js`. Configure `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or Redis variables) and admin credentials in the project settings. Vercel has no built-in scheduler; call `POST /admin/api/sources/refresh-all` from an external cron.

**Tencent EdgeOne / Alibaba Cloud ESA**

See [Other deployment targets](#other-deployment-targets).

</details>

## Subscription panel

| Path | Purpose |
| --- | --- |
| `/admin` | Panel (login required) |
| `/admin/api/*` | Panel API |
| `/<path>` | Raw node links |
| `/<path>/v2ray` | Base64 subscription |
| `/<path>/clash` | Clash/Mihomo YAML |
| `/<path>/surge` | Surge config |
| `/<path>/singbox` | Sing-Box JSON |
| `/<path>/xray` | Raw links for Xray |

Paths must match `^[a-z0-9-]{5,50}$` and cannot use reserved names such as `admin`, `clash`, `surge`, `singbox`, `xray`, `resolve`, `config`, `shorten-v2`, `favicon.ico`, `s`, `b`, `c` or `x`.

## Source aggregation

1. Open `/admin` → **Add source**, fill in a name, subscription URL, optional User-Agent and refresh interval.
2. The source is fetched and cached immediately; use the card to inspect nodes, refresh manually or edit it.
3. On a target subscription, click **Sources**, tick the sources to aggregate, and choose "all nodes" or "selected nodes" per source.
4. Save to sync immediately; later source refreshes (Cron or manual) keep bound subscriptions in sync.
5. Publish that subscription through `/clash`, `/singbox`, `/surge` or its raw link.

<details>
<summary><strong>Source API</strong></summary>

| Method and path | Purpose |
| --- | --- |
| `GET /admin/api/sources` | List sources |
| `POST /admin/api/sources` | Create a source (fetches immediately) |
| `PUT /admin/api/sources/:id` | Update name, URL, UA or interval |
| `DELETE /admin/api/sources/:id` | Delete a source and its imported nodes |
| `POST /admin/api/sources/:id/refresh` | Refresh and sync now |
| `GET /admin/api/sources/:id/nodes` | Inspect cached nodes |
| `POST /admin/api/sources/refresh-all` | Refresh all due sources (for external cron) |
| `GET /admin/api/subscriptions/:path/sources` | Read bindings |
| `PUT /admin/api/subscriptions/:path/sources` | Update bindings and node selection |

</details>

## Local development

Requires Node.js 18+ (CI uses Node 22).

```bash
npm install

# Cloudflare Worker locally
npm run dev

# Node runtime
npm run dev:node

# Tests and builds
npm test
npm run build          # Vercel bundle
npm run build:esa      # Alibaba Cloud ESA bundle
npm run build:node     # Node bundle
```

Tests use Vitest with `@cloudflare/vitest-pool-workers`; the entry point and KV bindings come from `wrangler.toml`. Run a single file with:

```bash
npx vitest run test/subscription-sources.test.js
```

## Project layout

```text
src/
├─ app/                Hono app and route wiring
├─ admin/              Sub-Hub panel, login, sources and storage
├─ adapters/           KV and asset adapters (Cloudflare, Redis, Upstash, EdgeOne, ESA)
├─ builders/           Sing-Box / Clash / Surge config builders
├─ parsers/            Protocol parsers and subscription detection
├─ runtime/            Runtime assembly per platform
├─ platforms/          Worker / Node / EdgeOne / ESA entry points
├─ services/           Short links, config storage, source fetch and refresh
├─ components/         Hono JSX components
├─ config/             Base configs, rules and rule sets
└─ i18n/               UI strings
api/                   Vercel entry
edge-functions/        EdgeOne Functions entry
public/                Static assets
scripts/               Build, migration and validation scripts
test/                  Vitest tests
```

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `ADMIN_USERNAME` | — | Panel username; login is disabled when unset |
| `ADMIN_PASSWORD` | — | Panel password; login is disabled when unset |
| `ADMIN_PATH` | `admin` | Panel path prefix |
| `SESSION_SECRET` | `ADMIN_PASSWORD` | Session cookie signing key |
| `CONFIG_TTL_SECONDS` | `2592000` | Saved base-config TTL (30 days), `0` keeps them forever |
| `SHORT_LINK_TTL_SECONDS` | — | Short-link TTL; unset means no expiry |
| `STORAGE_BACKEND` | `kv` | EdgeOne may use `edgeone-blob` |
| `SUBLINK_KV_NAMESPACE` | — | Alibaba Cloud ESA EdgeKV namespace |
| `EDGEONE_BLOB_STORE` | `sublink-worker` | EdgeOne Blob store name |
| `REDIS_URL` or `REDIS_HOST` + `REDIS_PORT` | — | Redis for Node/Vercel |
| `REDIS_USERNAME` / `REDIS_PASSWORD` / `REDIS_TLS` | — | Redis auth and TLS |
| `REDIS_KEY_PREFIX` | — | Redis key prefix |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | — | Upstash / Vercel KV |
| `DISABLE_MEMORY_KV` | `false` | Disable the in-memory fallback when `true` |
| `DISABLE_SOURCE_CRON` | `false` | Disable the Node source timer |
| `SOURCE_CRON_TICK_SECONDS` | `300` | Node timer interval in seconds |
| `STATIC_DIR` | `public` | Static asset directory for Node |
| `PORT` | `8787` | Node listen port |

## Other deployment targets

<details>
<summary><strong>Tencent EdgeOne Makers</strong></summary>

Import the repository as an EdgeOne Makers project. `edge-functions/index.js` serves `/` and `edge-functions/[[default]].js` handles the remaining routes.

- KV: bind an EdgeOne KV namespace as `SUBLINK_KV` and use `STORAGE_BACKEND=kv` (default).
- Blob: set `STORAGE_BACKEND=edgeone-blob`, optionally with `EDGEONE_BLOB_STORE`.

</details>

<details>
<summary><strong>Alibaba Cloud ESA Edge Functions</strong></summary>

Import from GitHub with these build settings:

- Install command: `npm ci`
- Build command: `npm run build:esa`
- Function file path: `./dist/aliyun-esa.js`

Create an EdgeKV namespace and set `STORAGE_BACKEND=kv` plus `SUBLINK_KV_NAMESPACE`. EdgeKV values are limited to 1.8 MB and writes may take several minutes to propagate.

</details>

<details>
<summary><strong>Storage notes</strong></summary>

- Cloudflare uses the `SUBLINK_KV` binding. One-click deploys provision it; CI reuses an existing namespace.
- Node/Vercel prefer Redis, then Upstash/Vercel KV, then in-memory storage.
- Changing backends does not migrate data; export and import it yourself.
- Cloudflare KV is eventually consistent; the panel session is a signed cookie and does not read KV.

</details>

## Notes

<details>
<summary>Click to expand</summary>

- **Credentials**: set `ADMIN_USERNAME` / `ADMIN_PASSWORD` after deployment. Changing the password invalidates existing sessions.
- **Source safety**: sources are fetched server-side and can only be configured by an admin. Only add trusted URLs and avoid internal network addresses.
- **Intervals**: Cloudflare Cron fires every 15 minutes and Node checks every 5 minutes by default; the minimum per-source interval is 5 minutes.
- **KV writes**: every source refresh rewrites the subscription state, so watch KV write quotas with large sources.
- **Vercel/EdgeOne/ESA**: no built-in scheduler; call `POST /admin/api/sources/refresh-all` from an external scheduler.
- **Disclaimer**: use this project for learning and lawful subscription conversion only, and respect local laws and provider terms.

</details>

## Upstream and license

This repository forks [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker). The conversion engine, builders and multi-runtime architecture come from upstream; the Sub-Hub panel, source aggregation and login hardening are maintained here.

Released under the [MIT License](./LICENSE). Original copyright © 2024 7Sageer.

## Related projects

- [sing-box](https://sing-box.sagernet.org/): Sing-Box configuration docs
- [Mihomo / Clash Meta](https://wiki.metacubex.one/): Clash configuration docs
- [Xray-core](https://xtls.github.io/config/): Xray configuration docs
- [Surge](https://manual.nssurge.com/): Surge configuration docs
