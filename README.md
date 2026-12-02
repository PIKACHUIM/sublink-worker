<div align="center">
  <img src="./public/favicon.png" width="112" height="112" alt="Sublink Worker" />

  <h1>Sublink Worker</h1>

  <p><em>多平台代理订阅转换、聚合并用一条链接重新分发</em></p>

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
        <br /><sub>Cloudflare Workers · KV 自动创建</sub>
      </td>
      <td align="center" width="33%">
        <a href="https://edgeone.ai/pages/new?repository-url=https%3A%2F%2Fgithub.com%2FPIKACHUIM%2Fsublink-worker&project-name=sublink-worker">
          <img src="https://img.shields.io/badge/Deploy-EdgeOne%20Makers-0052D9?style=for-the-badge" alt="Deploy to EdgeOne Makers" height="32" />
        </a>
        <br /><sub>腾讯 EdgeOne · KV / Blob</sub>
      </td>
      <td align="center" width="33%">
        <a href="https://esa.console.aliyun.com/">
          <img src="https://img.shields.io/badge/Deploy-Alibaba%20Cloud%20ESA-FF6A00?style=for-the-badge" alt="Deploy to Alibaba Cloud ESA" height="32" />
        </a>
        <br /><sub>阿里云 ESA · EdgeKV</sub>
      </td>
    </tr>
  </table>

  <p>
    <b>简体中文</b> ·
    <a href="./README.en.md">English</a> ·
    <a href="./README.fa.md">فارسی</a> ·
    <a href="./README.ru.md">Русский</a>
  </p>

  <p>
    <a href="#项目简介">项目简介</a> ·
    <a href="#功能一览">功能</a> ·
    <a href="#一键部署">一键部署</a> ·
    <a href="#订阅管理面板">面板</a> ·
    <a href="#本地开发">本地开发</a> ·
    <a href="#环境变量">环境变量</a> ·
    <a href="#上游与许可">许可</a>
  </p>
</div>

## 项目简介

Sublink Worker 是一个可自托管的订阅处理器：把散落在不同机场、不同格式里的代理节点统一解析，转换成客户端可用的配置，再由本项目的固定链接对外分发。

它同时是订阅管理器：内置 Sub-Hub 管理面板，可以维护多个订阅路径、增删改节点、生成二维码与一键导入链接；也可以把外部订阅链接作为「订阅源」接入，抓取节点后缓存、按计划更新，并自动同步到自己的订阅里。

这是 [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker) 的 fork，保留了上游的转换内核与多运行时设计，并额外加入：

- **订阅管理面板**：`/admin`，多订阅路径、节点 CRUD、批量操作、拖拽排序、二维码；
- **订阅源聚合**：保存多个外部订阅，按需全量或部分导入节点；
- **定时同步**：Cloudflare Cron 或 Node 定时器按源刷新，并自动更新绑定订阅；
- **登录加固**：签名会话 Cookie，不再依赖 KV 跨节点一致性。

> 本项目不提供节点，也不保证第三方订阅可用。请遵守所在地区法律与订阅服务商条款。

## 功能一览

| 模块 | 能力 |
| --- | --- |
| **订阅转换** | 分享链接、Base64 订阅、HTTP(S) 订阅、Clash YAML、Sing-Box JSON、Surge INI 统一解析 |
| **输出格式** | Sing-Box、Clash/Mihomo、Xray/V2Ray、Surge、Subconverter 外部配置 |
| **协议** | ShadowSocks、VMess、VLESS、Trojan、Hysteria2、TUIC、AnyTLS（Surge 另支持 Snell） |
| **规则与分组** | 预置规则集、自定义规则、自动选择、国家/地区分组、固定或随机短链 |
| **订阅管理** | 多订阅路径、节点启用/禁用、批量删除与状态切换、拖拽排序、编辑节点、二维码、客户端一键导入 |
| **订阅源聚合** | 保存多个外部订阅 URL，抓取节点并缓存；支持全部导入或指定节点 |
| **定时更新** | Cloudflare Cron（每 15 分钟检查）、Node 内置定时器；刷新后自动同步绑定订阅 |
| **多运行时** | Cloudflare Workers、Node.js、Docker、Vercel、腾讯 EdgeOne、阿里云 ESA |
| **多语言** | 界面支持简体中文、English、فارسی、Русский |

<details>
<summary><strong>订阅源聚合的同步规则</strong>（点击展开）</summary>

- 源节点按链接去重后缓存；同一订阅每次同步保留节点原有的启用/禁用状态。
- 在订阅里删除某个导入节点，会在该源的绑定中记为排除，之后刷新不会把它加回来。
- 手工编辑导入节点后，该节点会脱离订阅源，后续同步不再覆盖它。
- 绑定「指定节点」后，源新增的节点不会自动进入订阅；需要重新选择或改为「全部节点」。
- 删除订阅源会同时移除所有订阅中由它导入的节点。

</details>

## 一键部署

上方一行提供三个平台的入口：

| 平台 | 入口 | 部署时需配置 |
| --- | --- | --- |
| **Cloudflare Workers** | 官方 Deploy 按钮 | KV 自动创建；部署后设置管理员 Secrets |
| **腾讯 EdgeOne Makers** | EdgeOne Deploy 按钮 | 绑定 `SUBLINK_KV` 并设置 `STORAGE_BACKEND=kv`（或 `edgeone-blob`） |
| **阿里云 ESA** | ESA 按钮打开控制台（ESA 暂无 URL 部署接口） | 构建命令 `npm run build:esa`，EdgeKV 命名空间与 `SUBLINK_KV_NAMESPACE` |

### Cloudflare Workers

按钮会克隆本仓库并自动创建 Worker 与 KV 命名空间（`wrangler.toml` 故意不写 KV id，交由部署流程分配）。

部署完成后必须设置管理员凭据，否则 `/admin` 会返回「未配置管理员账号」。可以在 Cloudflare Dashboard → Workers → 你的 Worker → Settings → Variables and Secrets 添加，或使用 CLI：

```bash
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD
# 可选：独立会话签名密钥；不设置时回退使用 ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

- 面板地址：`https://<worker-name>.<your-subdomain>.workers.dev/admin`
- 定时任务：`wrangler.toml` 中的 `[triggers]` 会在部署后自动生效（每 15 分钟检查到期订阅源）。
- 订阅源刷新间隔最小 5 分钟；实际触发粒度取决于 Cron 间隔。

### 腾讯 EdgeOne / 阿里云 ESA

- **EdgeOne**：按钮会打开 EdgeOne Makers 新建项目页并预填仓库地址；创建后绑定 KV（或 Blob）并设置 `STORAGE_BACKEND`，然后添加 `ADMIN_USERNAME` / `ADMIN_PASSWORD` 环境变量。
- **ESA**：按钮打开控制台，按[其他平台部署](#其他平台部署)中的构建配置导入仓库；需要 EdgeKV 命名空间与 `SUBLINK_KV_NAMESPACE`。
- 两者都没有内置的订阅源定时器；可用平台定时任务或外部 Cron 调用 `POST /admin/api/sources/refresh-all`。

<details>
<summary><strong>GitHub Actions 自动部署</strong>（点击展开）</summary>

仓库内置 `.github/workflows/deploy.yml`，推送 `main` 或手动触发即可部署。需要在仓库 Secrets 中配置：

| Secret | 必填 | 说明 |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | 是 | Workers 编辑权限的 API Token |
| `CF_ACCOUNT_ID` | 是 | Cloudflare Account ID |
| `ADMIN_USERNAME` | 是 | 面板用户名，部署时写入 Worker secret |
| `ADMIN_PASSWORD` | 是 | 面板密码，部署时写入 Worker secret |
| `SESSION_SECRET` | 否 | 独立会话签名密钥 |

工作流会查找或创建名为 `sublinks-kvdb` 的 KV 命名空间，并把它的 id 注入本次部署用的 `wrangler.toml`，因此重复部署不会切换数据目录。

</details>

<details>
<summary><strong>其他运行时</strong>（点击展开）</summary>

**Node.js / Docker**

```bash
npm install
npm run build:node
ADMIN_USERNAME=admin ADMIN_PASSWORD=change-me node dist/node-server.cjs
```

```bash
docker compose up -d
# 在 .env 或 shell 中设置 ADMIN_USERNAME / ADMIN_PASSWORD
```

Node 版启动时自动开启订阅源定时器（默认每 300 秒检查一次）；`DISABLE_SOURCE_CRON=true` 可关闭，`SOURCE_CRON_TICK_SECONDS` 可调整间隔。

**Vercel**

使用仓库根目录的 `vercel.json` 与 `api/index.js`，在项目设置中配置 `KV_REST_API_URL` / `KV_REST_API_TOKEN`（或 Redis 变量）与管理员凭据。Vercel 没有内置定时器，可用外部 Cron 调用 `POST /admin/api/sources/refresh-all`。

**腾讯 EdgeOne / 阿里云 ESA**

见下方[部署细节](#其他平台部署)。

</details>

## 订阅管理面板

| 路径 | 用途 |
| --- | --- |
| `/admin` | 管理面板（需要登录） |
| `/admin/api/*` | 面板接口 |
| `/<path>` | 订阅原始节点链接 |
| `/<path>/v2ray` | Base64 订阅 |
| `/<path>/clash` | Clash/Mihomo YAML |
| `/<path>/surge` | Surge 配置 |
| `/<path>/singbox` | Sing-Box JSON |
| `/<path>/xray` | 原始链接（Xray 使用） |

订阅路径必须匹配 `^[a-z0-9-]{5,50}$`，并避开 `admin`、`clash`、`surge`、`singbox`、`xray`、`resolve`、`config`、`shorten-v2`、`favicon.ico`、`s`、`b`、`c`、`x` 等保留字。

## 订阅源聚合

1. 打开 `/admin` → **添加订阅源**，填入名称、订阅 URL，可选 User-Agent 与更新间隔。
2. 保存后立即抓取并缓存；在源卡片上可查看节点、手动刷新或编辑。
3. 在目标订阅点击 **订阅源**，勾选要聚合的源；每个源可选「全部节点」或「指定节点」。
4. 保存后立即同步；之后源更新（Cron/手动刷新）会按绑定自动同步。
5. 用该订阅的 `/clash`、`/singbox`、`/surge` 或原始链接对外分发。

<details>
<summary><strong>订阅源接口</strong></summary>

| 方法与路径 | 用途 |
| --- | --- |
| `GET /admin/api/sources` | 列出订阅源 |
| `POST /admin/api/sources` | 新建订阅源（立即抓取） |
| `PUT /admin/api/sources/:id` | 修改名称、URL、UA、间隔 |
| `DELETE /admin/api/sources/:id` | 删除订阅源及其导入节点 |
| `POST /admin/api/sources/:id/refresh` | 立即刷新并同步 |
| `GET /admin/api/sources/:id/nodes` | 查看缓存节点 |
| `POST /admin/api/sources/refresh-all` | 刷新所有到期源（供外部 Cron 调用） |
| `GET /admin/api/subscriptions/:path/sources` | 查看绑定 |
| `PUT /admin/api/subscriptions/:path/sources` | 更新绑定与节点选择 |

</details>

## 本地开发

要求 Node.js 18+（CI 使用 Node 22）。

```bash
npm install

# Cloudflare Worker 本地开发
npm run dev

# Node 运行时
npm run dev:node

# 测试与构建
npm test
npm run build          # Vercel 产物
npm run build:esa      # 阿里云 ESA 产物
npm run build:node     # Node bundle
```

测试基于 Vitest 与 `@cloudflare/vitest-pool-workers`，入口与 KV 配置来自 `wrangler.toml`。可只跑单个文件：

```bash
npx vitest run test/subscription-sources.test.js
```

## 目录结构

```text
src/
├─ app/                Hono 应用与路由组装
├─ admin/              Sub-Hub 面板、登录、订阅源与数据存储
├─ adapters/           KV / 静态资源适配（Cloudflare、Redis、Upstash、EdgeOne、ESA）
├─ builders/           Sing-Box / Clash / Surge 配置构建器
├─ parsers/            协议解析与订阅内容识别
├─ runtime/            平台运行时装配
├─ platforms/          Worker / Node / EdgeOne / ESA 入口
├─ services/           短链、配置存储、订阅源抓取与定时刷新
├─ components/         页面组件（Hono JSX）
├─ config/             基础配置、规则与规则集
└─ i18n/               界面文案
api/                   Vercel 入口
edge-functions/        EdgeOne Functions 入口
public/                静态资源
scripts/               构建、迁移与校验脚本
test/                  Vitest 测试
```

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `ADMIN_USERNAME` | — | 面板用户名，未设置时无法登录 |
| `ADMIN_PASSWORD` | — | 面板密码，未设置时无法登录 |
| `ADMIN_PATH` | `admin` | 面板路径前缀 |
| `SESSION_SECRET` | `ADMIN_PASSWORD` | 会话 Cookie 签名密钥 |
| `CONFIG_TTL_SECONDS` | `2592000` | 保存的基础配置过期时间（30 天），`0` 表示不过期 |
| `SHORT_LINK_TTL_SECONDS` | — | 短链过期时间，未设置则不过期 |
| `STORAGE_BACKEND` | `kv` | EdgeOne 可设为 `edgeone-blob` |
| `SUBLINK_KV_NAMESPACE` | — | 阿里云 ESA EdgeKV 命名空间 |
| `EDGEONE_BLOB_STORE` | `sublink-worker` | EdgeOne Blob 存储名 |
| `REDIS_URL` 或 `REDIS_HOST` + `REDIS_PORT` | — | Node/Vercel 使用 Redis |
| `REDIS_USERNAME` / `REDIS_PASSWORD` / `REDIS_TLS` | — | Redis 认证与 TLS |
| `REDIS_KEY_PREFIX` | — | Redis key 前缀 |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | — | Upstash / Vercel KV |
| `DISABLE_MEMORY_KV` | `false` | 设为 `true` 时禁用内存兜底存储 |
| `DISABLE_SOURCE_CRON` | `false` | Node 运行时关闭订阅源定时器 |
| `SOURCE_CRON_TICK_SECONDS` | `300` | Node 定时器检查间隔（秒） |
| `STATIC_DIR` | `public` | Node 静态资源目录 |
| `PORT` | `8787` | Node 监听端口 |

## 其他平台部署

<details>
<summary><strong>腾讯 EdgeOne Makers</strong></summary>

导入仓库为 EdgeOne Makers 项目，`edge-functions/index.js` 处理 `/`，`edge-functions/[[default]].js` 处理其余路由。

- KV：绑定 EdgeOne KV 命名空间为 `SUBLINK_KV`，`STORAGE_BACKEND=kv`（默认）。
- Blob：设置 `STORAGE_BACKEND=edgeone-blob`，可选 `EDGEONE_BLOB_STORE`。

</details>

<details>
<summary><strong>阿里云 ESA Edge Functions</strong></summary>

从 GitHub 导入仓库，构建配置：

- Install command：`npm ci`
- Build command：`npm run build:esa`
- Function file path：`./dist/aliyun-esa.js`

创建 EdgeKV 命名空间，设置 `STORAGE_BACKEND=kv` 与 `SUBLINK_KV_NAMESPACE`。EdgeKV 单值上限 1.8 MB，写入后可能需要数分钟传播。

</details>

<details>
<summary><strong>数据存储说明</strong></summary>

- Cloudflare 使用 `SUBLINK_KV` binding；一键部署会自动创建，CI 会复用已有命名空间。
- Node/Vercel 优先级：Redis > Upstash/Vercel KV > 内存兜底。
- 切换存储后端不会自动迁移数据，请先自行导出/迁移。
- Cloudflare KV 为最终一致；面板会话使用签名 Cookie，不依赖 KV 读。

</details>

## 注意事项

<details>
<summary>点击展开</summary>

- **凭据**：`ADMIN_USERNAME` / `ADMIN_PASSWORD` 必须部署后设置；更改密码会使现有会话失效。
- **来源风险**：订阅源由服务端抓取，仅管理员可配置；请只添加可信 URL，避免把内网地址当作订阅源。
- **更新间隔**：Cloudflare Cron 每 15 分钟触发一次，Node 默认每 5 分钟检查；单个源的最小间隔为 5 分钟。
- **KV 写入**：每次源刷新会重写一份订阅状态，源节点很多时注意 KV 写入配额。
- **Vercel/EdgeOne/ESA**：没有内置定时器，需要外部调度 `POST /admin/api/sources/refresh-all`。
- **免责声明**：项目仅用于学习与合法的订阅格式转换，请遵守当地法律与订阅服务条款。

</details>

## 上游与许可

本项目 fork 自 [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker)，转换内核、构建器与多运行时架构来自上游；Sub-Hub 面板、订阅源聚合与登录加固由本仓库维护。

按 [MIT License](./LICENSE) 发布，原始版权归 © 2024 7Sageer 所有。

## 相关项目

- [sing-box](https://sing-box.sagernet.org/)：Sing-Box 配置文档
- [Mihomo / Clash Meta](https://wiki.metacubex.one/)：Clash 配置文档
- [Xray-core](https://xtls.github.io/config/)：Xray 配置文档
- [Surge](https://manual.nssurge.com/)：Surge 配置文档
