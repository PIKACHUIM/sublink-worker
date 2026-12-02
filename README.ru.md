<div align="center">
  <img src="./public/favicon.png" width="112" height="112" alt="Sublink Worker" />

  <h1>Sublink Worker</h1>

  <p><em>Конвертация, объединение и повторная раздача прокси-подписок</em></p>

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
        <br /><sub>Cloudflare Workers · KV создаётся автоматически</sub>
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
    <a href="./README.en.md">English</a> ·
    <a href="./README.fa.md">فارسی</a> ·
    <b>Русский</b>
  </p>
</div>

## Обзор

Sublink Worker — это самохостируемый обработчик подписок: он читает ссылки и конфиги Clash, Sing-Box и Surge, приводит узлы к единому виду и отдаёт готовые конфиги по стабильному адресу.

Это ещё и менеджер подписок. Панель Sub-Hub хранит несколько путей подписок, позволяет добавлять и редактировать узлы, менять порядок, включать и отключать их, показывает QR-коды и ссылки быстрого импорта. Внешние подписки можно подключить как **источники**: узлы загружаются, кэшируются, обновляются по расписанию и автоматически синхронизируются с вашими подписками.

Это fork [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker). Сохранены движок конвертации и мультиплатформенная архитектура, добавлены:

- **панель подписок** `/admin`;
- **объединение источников** с импортом всех или выбранных узлов;
- **синхронизация по расписанию** через Cloudflare Cron или таймер Node;
- **защищённый вход** с подписанной cookie сессии.

> Проект не предоставляет узлы и не гарантирует работу сторонних подписок. Соблюдайте местные законы и условия провайдера.

## Возможности

| Раздел | Возможности |
| --- | --- |
| **Конвертация** | Ссылки, Base64, HTTP(S)-подписки, Clash YAML, Sing-Box JSON, Surge INI |
| **Вывод** | Sing-Box, Clash/Mihomo, Xray/V2Ray, Surge, внешний конфиг Subconverter |
| **Протоколы** | ShadowSocks, VMess, VLESS, Trojan, Hysteria2, TUIC, AnyTLS (и Snell для Surge) |
| **Правила и группы** | Готовые наборы правил, свои правила, авто-выбор, группы по странам, короткие ссылки |
| **Панель подписок** | Несколько путей, включение/отключение, пакетные операции, сортировка, редактирование, QR-коды |
| **Источники** | Несколько внешних подписок, кэш узлов, импорт всех или выбранных узлов |
| **Обновление** | Cloudflare Cron (каждые 15 минут) и таймер Node; синхронизация привязанных подписок |
| **Платформы** | Cloudflare Workers, Node.js, Docker, Vercel, Tencent EdgeOne, Alibaba Cloud ESA |
| **Языки интерфейса** | 简体中文, English, فارسی, Русский |

<details>
<summary><strong>Правила синхронизации источников</strong> (нажмите, чтобы раскрыть)</summary>

- Узлы источника дедуплицируются по ссылке; состояние включения/отключения сохраняется при каждой синхронизации.
- Удалённый импортированный узел запоминается как исключённый и не возвращается при обновлении.
- После ручного редактирования узел отвязывается от источника и больше не перезаписывается.
- В режиме «выбранные узлы» новые узлы источника не добавляются автоматически.
- Удаление источника удаляет все импортированные из него узлы.

</details>

## Развёртывание в один клик

Строка выше ведёт на три платформы:

| Платформа | Вход | Что настроить |
| --- | --- | --- |
| **Cloudflare Workers** | Официальная кнопка Deploy | KV создаётся автоматически; после деплоя задайте секреты администратора |
| **Tencent EdgeOne Makers** | Кнопка EdgeOne | Привяжите `SUBLINK_KV` и задайте `STORAGE_BACKEND=kv` или `edgeone-blob` |
| **Alibaba Cloud ESA** | Кнопка открывает консоль (URL-деплоя нет) | Сборка `npm run build:esa`, пространство EdgeKV и `SUBLINK_KV_NAMESPACE` |

После развёртывания обязательно задайте `ADMIN_USERNAME` и `ADMIN_PASSWORD`, иначе `/admin` вернёт «未配置管理员账号»:

```bash
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

- Панель: `https://<worker-name>.<your-subdomain>.workers.dev/admin`
- Cron из `wrangler.toml` включается после деплоя и проверяет источники каждые 15 минут.
- Минимальный интервал обновления источника — 5 минут.

<details>
<summary><strong>Деплой через GitHub Actions</strong> (нажмите, чтобы раскрыть)</summary>

Workflow находится в `.github/workflows/deploy.yml`. Секреты репозитория:

| Secret | Обязателен | Назначение |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Да | Токен API с правом редактирования Workers |
| `CF_ACCOUNT_ID` | Да | ID аккаунта Cloudflare |
| `ADMIN_USERNAME` | Да | Логин панели |
| `ADMIN_PASSWORD` | Да | Пароль панели |
| `SESSION_SECRET` | Нет | Ключ подписи сессии |

Workflow находит или создаёт KV-пространство `sublinks-kvdb` и подставляет его id в `wrangler.toml` текущего деплоя.

</details>

<details>
<summary><strong>Другие среды выполнения</strong> (нажмите, чтобы раскрыть)</summary>

**Node.js / Docker**

```bash
npm install
npm run build:node
ADMIN_USERNAME=admin ADMIN_PASSWORD=change-me node dist/node-server.cjs
```

```bash
docker compose up -d
# задайте ADMIN_USERNAME / ADMIN_PASSWORD в .env
```

В Node таймер источников по умолчанию проверяет их каждые 300 секунд. Отключение: `DISABLE_SOURCE_CRON=true`, интервал: `SOURCE_CRON_TICK_SECONDS`.

**Vercel**

Используйте `vercel.json` и `api/index.js`, задайте `KV_REST_API_URL` / `KV_REST_API_TOKEN` (или переменные Redis) и данные администратора. В Vercel нет планировщика: вызывайте `POST /admin/api/sources/refresh-all` из внешнего Cron.

</details>

## Панель подписок

| Путь | Назначение |
| --- | --- |
| `/admin` | Панель (нужен вход) |
| `/admin/api/*` | API панели |
| `/<path>` | Исходные ссылки узлов |
| `/<path>/v2ray` | Base64-подписка |
| `/<path>/clash` | Clash/Mihomo YAML |
| `/<path>/surge` | Конфиг Surge |
| `/<path>/singbox` | Sing-Box JSON |
| `/<path>/xray` | Ссылки для Xray |

Пути должны соответствовать `^[a-z0-9-]{5,50}$` и не использовать `admin`, `clash`, `surge`, `singbox`, `xray`, `resolve`, `config`, `shorten-v2`, `favicon.ico`, `s`, `b`, `c`, `x`.

## Объединение источников

1. В `/admin` нажмите **Добавить источник**, укажите имя, URL, User-Agent и интервал.
2. Источник сразу загружается и кэшируется; на карточке можно посмотреть узлы, обновить или изменить его.
3. В целевой подписке нажмите **Источники**, отметьте нужные и выберите «все узлы» или «выбранные узлы».
4. Сохраните: синхронизация произойдёт сразу, дальнейшие обновления источника применятся автоматически.
5. Раздавайте подписку через `/clash`, `/singbox`, `/surge` или исходную ссылку.

## Локальная разработка

Требуется Node.js 18+ (CI использует Node 22).

```bash
npm install
npm run dev        # Cloudflare Worker
npm run dev:node   # Node runtime
npm test           # тесты
npm run build      # сборка Vercel
npm run build:esa  # сборка ESA
npm run build:node # сборка Node
```

## Переменные окружения

| Переменная | По умолчанию | Описание |
| --- | --- | --- |
| `ADMIN_USERNAME` | — | Логин панели |
| `ADMIN_PASSWORD` | — | Пароль панели |
| `ADMIN_PATH` | `admin` | Префикс пути панели |
| `SESSION_SECRET` | `ADMIN_PASSWORD` | Ключ подписи cookie сессии |
| `CONFIG_TTL_SECONDS` | `2592000` | Срок хранения базового конфига (30 дней) |
| `SHORT_LINK_TTL_SECONDS` | — | Срок жизни коротких ссылок |
| `STORAGE_BACKEND` | `kv` | В EdgeOne может быть `edgeone-blob` |
| `SUBLINK_KV_NAMESPACE` | — | Пространство EdgeKV в ESA |
| `REDIS_URL` или `REDIS_HOST` + `REDIS_PORT` | — | Redis для Node/Vercel |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | — | Upstash / Vercel KV |
| `DISABLE_SOURCE_CRON` | `false` | Отключить таймер источников в Node |
| `SOURCE_CRON_TICK_SECONDS` | `300` | Интервал таймера Node |
| `PORT` | `8787` | Порт Node |

## Примечания

- Cloudflare KV согласован в конечном счёте; сессия панели — подписанная cookie и не зависит от чтения KV.
- Добавляйте только доверенные URL источников: загрузка выполняется на сервере.
- Vercel, EdgeOne и ESA не имеют встроенного планировщика — используйте внешний Cron.
- Проект предназначен для обучения и законной конвертации подписок.

## Upstream и лицензия

Репозиторий является fork [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker). Движок конвертации и мультиплатформенная архитектура — из upstream; панель Sub-Hub, объединение источников и защита входа поддерживаются здесь.

Лицензия [MIT](./LICENSE). Исходный копирайт © 2024 7Sageer.

## Связанные проекты

- [sing-box](https://sing-box.sagernet.org/)
- [Mihomo / Clash Meta](https://wiki.metacubex.one/)
- [Xray-core](https://xtls.github.io/config/)
- [Surge](https://manual.nssurge.com/)
