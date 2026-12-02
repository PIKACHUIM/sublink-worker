<div align="center" dir="rtl">
  <img src="./public/favicon.png" width="112" height="112" alt="Sublink Worker" />

  <h1>Sublink Worker</h1>

  <p><em>تبدیل، تجمیع و بازانتشار اشتراک‌های پروکسی</em></p>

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
        <br /><sub>Cloudflare Workers · ایجاد خودکار KV</sub>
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
    <b>فارسی</b> ·
    <a href="./README.ru.md">Русский</a>
  </p>
</div>

## معرفی

Sublink Worker یک پردازشگر اشتراک خودمیزبان است: لینک‌های اشتراک و کانفیگ‌های Clash، Sing-Box و Surge را می‌خواند، نودها را یکسان‌سازی می‌کند و خروجی آماده برای کلاینت‌ها را از یک آدرس ثابت ارائه می‌دهد.

این پروژه همچنین مدیر اشتراک است. پنل Sub-Hub مسیرهای اشتراک متعدد، افزودن و ویرایش نود، مرتب‌سازی، فعال/غیرفعال کردن، QR Code و لینک‌های ورود سریع به کلاینت را در اختیار می‌گذارد. می‌توانید اشتراک‌های خارجی را به‌عنوان «منبع» اضافه کنید؛ نودها واکشی و کش می‌شوند، طبق زمان‌بندی به‌روزرسانی می‌شوند و به‌طور خودکار در اشتراک‌های شما همگام می‌شوند.

این مخزن fork پروژه [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker) است و قابلیت‌های زیر را اضافه می‌کند:

- **پنل مدیریت اشتراک** در `/admin`؛
- **تجمیع منابع** با ورود همه نودها یا انتخاب بخشی از آن‌ها؛
- **همگام‌سازی زمان‌بندی‌شده** با Cloudflare Cron یا تایمر Node؛
- **ورود امن‌تر** با کوکی نشست امضاشده.

> این پروژه نودی ارائه نمی‌دهد و کارکرد اشتراک‌های شخص ثالث را تضمین نمی‌کند. قوانین محلی و شرایط سرویس‌دهنده را رعایت کنید.

## قابلیت‌ها

| بخش | توضیح |
| --- | --- |
| **تبدیل** | لینک اشتراک، Base64، HTTP(S)، Clash YAML، Sing-Box JSON و Surge INI |
| **خروجی** | Sing-Box، Clash/Mihomo، Xray/V2Ray، Surge و کانفیگ خارجی Subconverter |
| **پروتکل‌ها** | ShadowSocks، VMess، VLESS، Trojan، Hysteria2، TUIC و AnyTLS (به‌همراه Snell برای Surge) |
| **قواعد و گروه‌ها** | مجموعه قواعد آماده، قواعد سفارشی، انتخاب خودکار، گروه‌بندی کشوری و لینک کوتاه |
| **پنل اشتراک** | مسیرهای متعدد، فعال/غیرفعال، حذف گروهی، مرتب‌سازی کشیدنی، ویرایش نود و QR Code |
| **تجمیع منابع** | ذخیره چند اشتراک خارجی، کش نودها و ورود کامل یا انتخابی |
| **به‌روزرسانی دوره‌ای** | Cron کلادفلر (هر ۱۵ دقیقه) و تایمر Node؛ همگام‌سازی خودکار اشتراک‌های متصل |
| **زمان اجرا** | Cloudflare Workers، Node.js، Docker، Vercel، Tencent EdgeOne و Alibaba Cloud ESA |
| **زبان رابط** | 简体中文، English، فارسی، Русский |

<details>
<summary><strong>قواعد همگام‌سازی منابع</strong> (برای باز کردن کلیک کنید)</summary>

- نودهای منبع بر اساس لینک یکتا می‌شوند و وضعیت فعال/غیرفعال آن‌ها در هر همگام‌سازی حفظ می‌شود.
- حذف یک نود واردشده آن را برای آن منبع «حذف‌شده» ثبت می‌کند و در به‌روزرسانی بعدی برنمی‌گردد.
- ویرایش دستی نود واردشده آن را از منبع جدا می‌کند و همگام‌سازی بعدی آن را بازنویسی نمی‌کند.
- در حالت «نودهای انتخابی»، نودهای جدید منبع به‌صورت خودکار اضافه نمی‌شوند.
- حذف منبع، همه نودهای واردشده از آن را نیز حذف می‌کند.

</details>

## استقرار با یک کلیک

ردیف بالای صفحه سه پلتفرم را در یک ردیف نمایش می‌دهد:

| پلتفرم | ورود | تنظیمات لازم |
| --- | --- | --- |
| **Cloudflare Workers** | دکمه رسمی Deploy | KV خودکار ساخته می‌شود؛ سپس Secretهای مدیر را تنظیم کنید |
| **Tencent EdgeOne Makers** | دکمه EdgeOne | اتصال `SUBLINK_KV` و تنظیم `STORAGE_BACKEND=kv` یا `edgeone-blob` |
| **Alibaba Cloud ESA** | دکمه ESA کنسول را باز می‌کند | ساخت با `npm run build:esa`، ساخت EdgeKV و تنظیم `SUBLINK_KV_NAMESPACE` |

پس از استقرار، حتماً `ADMIN_USERNAME` و `ADMIN_PASSWORD` را تنظیم کنید؛ در غیر این صورت `/admin` پیام «未配置管理员账号» می‌دهد:

```bash
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

- آدرس پنل: `https://<worker-name>.<your-subdomain>.workers.dev/admin`
- Cron در `wrangler.toml` پس از استقرار فعال می‌شود و هر ۱۵ دقیقه منابع سررسیده را بررسی می‌کند.
- کمترین بازه به‌روزرسانی هر منبع ۵ دقیقه است.

<details>
<summary><strong>استقرار با GitHub Actions</strong> (برای باز کردن کلیک کنید)</summary>

Workflow در `.github/workflows/deploy.yml` قرار دارد. Secretهای مخزن:

| Secret | الزامی | توضیح |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | بله | توکن API با دسترسی ویرایش Workers |
| `CF_ACCOUNT_ID` | بله | شناسه حساب Cloudflare |
| `ADMIN_USERNAME` | بله | نام کاربری پنل |
| `ADMIN_PASSWORD` | بله | رمز عبور پنل |
| `SESSION_SECRET` | خیر | کلید امضای نشست |

Workflow فضای نام KV با نام `sublinks-kvdb` را پیدا یا می‌سازد و id آن را در `wrangler.toml` همان استقرار جای می‌دهد.

</details>

<details>
<summary><strong>سایر زمان‌های اجرا</strong> (برای باز کردن کلیک کنید)</summary>

**Node.js / Docker**

```bash
npm install
npm run build:node
ADMIN_USERNAME=admin ADMIN_PASSWORD=change-me node dist/node-server.cjs
```

```bash
docker compose up -d
# ADMIN_USERNAME / ADMIN_PASSWORD را در .env تنظیم کنید
```

تایمر منابع در Node به‌طور پیش‌فرض هر ۳۰۰ ثانیه اجرا می‌شود؛ با `DISABLE_SOURCE_CRON=true` خاموش و با `SOURCE_CRON_TICK_SECONDS` تنظیم می‌شود.

**Vercel**

از `vercel.json` و `api/index.js` استفاده کنید و `KV_REST_API_URL` / `KV_REST_API_TOKEN` (یا متغیرهای Redis) و اطلاعات مدیر را تنظیم کنید. Vercel زمان‌بند داخلی ندارد؛ از Cron خارجی `POST /admin/api/sources/refresh-all` را فراخوانی کنید.

</details>

## پنل مدیریت اشتراک

| مسیر | کاربرد |
| --- | --- |
| `/admin` | پنل مدیریت (نیازمند ورود) |
| `/admin/api/*` | API پنل |
| `/<path>` | لینک خام نودها |
| `/<path>/v2ray` | اشتراک Base64 |
| `/<path>/clash` | YAML کلش |
| `/<path>/surge` | کانفیگ Surge |
| `/<path>/singbox` | JSON سینگ‌باکس |
| `/<path>/xray` | لینک خام برای Xray |

مسیرها باید با `^[a-z0-9-]{5,50}$` مطابقت داشته باشند و از نام‌های رزرو‌شده مانند `admin`، `clash`، `surge`، `singbox`، `xray` استفاده نکنند.

## تجمیع منابع

۱. در `/admin` روی **افزودن منبع** بزنید و نام، آدرس، User-Agent و بازه به‌روزرسانی را وارد کنید.  
۲. منبع فوراً واکشی و کش می‌شود؛ از کارت منبع می‌توانید نودها را ببینید یا دستی به‌روزرسانی کنید.  
۳. در اشتراک مقصد روی **منابع** بزنید، منابع موردنظر را انتخاب و «همه نودها» یا «نودهای انتخابی» را تعیین کنید.  
۴. ذخیره کنید تا همگام‌سازی فوری انجام شود؛ به‌روزرسانی‌های بعدی منبع به‌طور خودکار اعمال می‌شوند.  
۵. اشتراک را از طریق `/clash`، `/singbox`، `/surge` یا لینک خام منتشر کنید.

## توسعه محلی

Node.js 18+ لازم است (CI از Node 22 استفاده می‌کند).

```bash
npm install
npm run dev        # Cloudflare Worker
npm run dev:node   # Node runtime
npm test           # تست‌ها
npm run build      # بسته Vercel
npm run build:esa  # بسته ESA
npm run build:node # بسته Node
```

## متغیرهای محیطی

| متغیر | پیش‌فرض | توضیح |
| --- | --- | --- |
| `ADMIN_USERNAME` | — | نام کاربری پنل |
| `ADMIN_PASSWORD` | — | رمز عبور پنل |
| `ADMIN_PATH` | `admin` | پیشوند مسیر پنل |
| `SESSION_SECRET` | `ADMIN_PASSWORD` | کلید امضای کوکی نشست |
| `CONFIG_TTL_SECONDS` | `2592000` | مدت نگهداری کانفیگ پایه (۳۰ روز) |
| `SHORT_LINK_TTL_SECONDS` | — | مدت اعتبار لینک کوتاه |
| `STORAGE_BACKEND` | `kv` | در EdgeOne می‌تواند `edgeone-blob` باشد |
| `SUBLINK_KV_NAMESPACE` | — | فضای نام EdgeKV در ESA |
| `REDIS_URL` یا `REDIS_HOST` + `REDIS_PORT` | — | Redis برای Node/Vercel |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | — | Upstash / Vercel KV |
| `DISABLE_SOURCE_CRON` | `false` | خاموش کردن تایمر منابع در Node |
| `SOURCE_CRON_TICK_SECONDS` | `300` | بازه بررسی تایمر Node |
| `PORT` | `8787` | پورت Node |

## نکته‌ها

- Cloudflare KV سازگاری نهایی دارد؛ نشست پنل با کوکی امضاشده است و به خواندن KV وابسته نیست.
- تنها URLهای مورد اعتماد را به‌عنوان منبع اضافه کنید؛ واکشی در سمت سرور انجام می‌شود.
- Vercel، EdgeOne و ESA زمان‌بند داخلی ندارند؛ از Cron خارجی استفاده کنید.
- این پروژه فقط برای یادگیری و تبدیل قانونی اشتراک است.

## بالادست و مجوز

این مخزن fork پروژه [7Sageer/sublink-worker](https://github.com/7Sageer/sublink-worker) است. هسته تبدیل و معماری چندزمان‌اجرایی از بالادست می‌آید؛ پنل Sub-Hub، تجمیع منابع و سخت‌سازی ورود در این مخزن نگهداری می‌شوند.

تحت [مجوز MIT](./LICENSE) منتشر شده است. حق نشر اصلی © 2024 7Sageer.

## پروژه‌های مرتبط

- [sing-box](https://sing-box.sagernet.org/)
- [Mihomo / Clash Meta](https://wiki.metacubex.one/)
- [Xray-core](https://xtls.github.io/config/)
- [Surge](https://manual.nssurge.com/)
