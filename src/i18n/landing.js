// Copy for the landing page and the branded 404 page.
// Kept out of i18n/index.js because these strings are page-level, not UI labels.
export const LANDING_COPY = {
    'zh-CN': {
        kicker: '订阅转换 · 聚合 · 分发',
        titleLead: '订阅管理',
        titleAccent: '转换平台',
        description: '支持分享链接与 Clash、Sing-Box、Surge 订阅导入，集中管理节点与订阅源，按目标客户端输出配置。',
        primaryCta: '打开转换器',
        secondaryCta: '部署文档',
        meta: 'MIT 许可证 · 无账号系统 · 数据存储于自有 KV 或 Redis',
        specTitle: '输出格式',
        specInputLabel: '支持输入',
        stepsTitle: '工作流程',
        stepsNote: '导入、管理、输出。',
        steps: [
            { title: '导入', desc: '支持分享链接、Base64、Clash YAML、Sing-Box JSON、Surge INI，自动识别格式并解析节点。', tags: ['链接', 'YAML', 'JSON', 'INI'] },
            { title: '管理', desc: '维护订阅路径、节点顺序与启停状态；可绑定外部订阅源并按计划同步。', tags: ['订阅', '节点', '订阅源'] },
            { title: '输出', desc: '同一订阅按目标客户端生成 Sing-Box、Clash、Xray 或 Surge 配置。', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: '功能范围',
        capabilities: [
            { title: '订阅源聚合', desc: '接入多个外部订阅，按全部或指定节点导入，并以自有路径分发。' },
            { title: '定时同步', desc: '按设定间隔拉取源节点，绑定关系与节点启停状态保持不变。' },
            { title: '自定义规则', desc: '支持按域名、IP 或协议添加规则，并写入输出配置。' },
            { title: '基础配置合并', desc: '可上传自有配置作为模板；非代理字段合并，proxies 与 rules 保留。' },
            { title: '短链与二维码', desc: '订阅参数存入 KV，生成固定或随机短链。' },
            { title: '运行环境', desc: 'Cloudflare Workers、Node、Docker、Vercel、EdgeOne、阿里云 ESA。' }
        ],
        deployTitle: '部署',
        deployNote: 'Cloudflare Workers 可通过一条命令部署；其他平台参见文档。',
        ctaTitle: '转换器',
        ctaDesc: '无需注册，可粘贴订阅链接或分享链接。',
        ctaButton: '打开转换器',
        notFoundTitle: '页面不存在',
        notFoundDesc: '请求的路径未匹配任何处理器。请检查地址，或返回首页。',
        notFoundHome: '返回首页',
        notFoundConverter: '打开转换器',
        pageTitle: 'Sublink Worker - 订阅管理与格式转换',
        pageDescription: '支持分享链接与 Clash、Sing-Box、Surge 订阅导入，集中管理节点与订阅源，输出 Sing-Box、Clash、Xray、Surge 配置。'
    },
    'en-US': {
        kicker: 'Subscription conversion, aggregation and delivery',
        titleLead: 'Subscription conversion',
        titleAccent: 'and management',
        description: 'Imports share links and Clash, Sing-Box or Surge subscriptions. Nodes and sources are managed centrally; configs are exported for Sing-Box, Clash, Xray or Surge.',
        primaryCta: 'Open converter',
        secondaryCta: 'Deployment docs',
        meta: 'MIT License · no account system · data stored in your KV or Redis',
        specTitle: 'Output formats',
        specInputLabel: 'Supported input',
        stepsTitle: 'Workflow',
        stepsNote: 'Import, manage, export.',
        steps: [
            { title: 'Import', desc: 'Share links, Base64, Clash YAML, Sing-Box JSON and Surge INI. Format detection is automatic.', tags: ['links', 'YAML', 'JSON', 'INI'] },
            { title: 'Manage', desc: 'Subscription paths, node order and enable state. External sources can be bound and refreshed on a schedule.', tags: ['subscriptions', 'nodes', 'sources'] },
            { title: 'Export', desc: 'One subscription, exported as Sing-Box, Clash, Xray or Surge configs.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'Capabilities',
        capabilities: [
            { title: 'Source aggregation', desc: 'Multiple external subscriptions as sources. Import all or selected nodes and publish them under your own path.' },
            { title: 'Scheduled refresh', desc: 'Sources are fetched at the configured interval. Bindings and node enable state are preserved.' },
            { title: 'Custom rules', desc: 'Rules by domain, IP or protocol are added to the generated config.' },
            { title: 'Base config merge', desc: 'A custom base config is used as a template. Non-proxy fields merge; proxies and rules are preserved.' },
            { title: 'Short links and QR codes', desc: 'Subscription parameters are stored in KV and exposed as fixed or random short links.' },
            { title: 'Supported runtimes', desc: 'Cloudflare Workers, Node, Docker, Vercel, EdgeOne, Alibaba Cloud ESA.' }
        ],
        deployTitle: 'Deployment',
        deployNote: 'Cloudflare Workers deploys with a single command. Other platforms are covered in the documentation.',
        ctaTitle: 'Converter',
        ctaDesc: 'No registration. Paste a subscription link or a share link.',
        ctaButton: 'Open converter',
        notFoundTitle: 'Page not found',
        notFoundDesc: 'The requested path has no handler. Check the URL or return to the home page.',
        notFoundHome: 'Back home',
        notFoundConverter: 'Open converter',
        pageTitle: 'Sublink Worker - Subscription management and conversion',
        pageDescription: 'Imports share links and Clash, Sing-Box or Surge subscriptions, manages nodes and sources centrally, and exports Sing-Box, Clash, Xray or Surge configs.'
    },
    fa: {
        kicker: 'تبدیل، تجمیع و انتشار اشتراک',
        titleLead: 'مدیریت و تبدیل',
        titleAccent: 'اشتراک‌ها',
        description: 'وارد کردن لینک اشتراک و کانفیگ‌های Clash، Sing-Box و Surge؛ مدیریت متمرکز نودها و منابع؛ خروجی به قالب Sing-Box، Clash، Xray یا Surge.',
        primaryCta: 'باز کردن مبدل',
        secondaryCta: 'مستندات استقرار',
        meta: 'مجوز MIT · بدون سیستم حساب · داده‌ها در KV یا Redis شما',
        specTitle: 'قالب‌های خروجی',
        specInputLabel: 'ورودی پشتیبانی‌شده',
        stepsTitle: 'روند کار',
        stepsNote: 'ورود، مدیریت، خروجی.',
        steps: [
            { title: 'ورود', desc: 'لینک اشتراک، Base64، Clash YAML، Sing-Box JSON و Surge INI پشتیبانی می‌شود؛ قالب به‌صورت خودکار تشخیص داده می‌شود.', tags: ['link', 'YAML', 'JSON', 'INI'] },
            { title: 'مدیریت', desc: 'مسیرهای اشتراک، ترتیب و فعال/غیرفعال بودن نودها؛ اتصال منابع خارجی و به‌روزرسانی دوره‌ای.', tags: ['subscriptions', 'nodes', 'sources'] },
            { title: 'خروجی', desc: 'هر اشتراک به قالب Sing-Box، Clash، Xray یا Surge تولید می‌شود.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'قابلیت‌ها',
        capabilities: [
            { title: 'تجمیع منابع', desc: 'چند اشتراک خارجی به‌عنوان منبع؛ ورود همه یا بخشی از نودها و انتشار با مسیر اختصاصی.' },
            { title: 'همگام‌سازی دوره‌ای', desc: 'واکشی نودها در بازه تعیین‌شده؛ اتصال‌ها و وضعیت فعال/غیرفعال نودها حفظ می‌شود.' },
            { title: 'قواعد سفارشی', desc: 'افزودن قاعده بر اساس دامنه، IP یا پروتکل و درج آن در کانفیگ خروجی.' },
            { title: 'ادغام کانفیگ پایه', desc: 'کانفیگ پایه سفارشی؛ فیلدهای غیرپروکسی ادغام می‌شوند و proxies و rules حفظ می‌شوند.' },
            { title: 'لینک کوتاه و QR', desc: 'پارامترها در KV ذخیره و لینک کوتاه ثابت یا تصادفی تولید می‌شود.' },
            { title: 'محیط‌های اجرا', desc: 'Cloudflare Workers، Node، Docker، Vercel، EdgeOne، Alibaba Cloud ESA.' }
        ],
        deployTitle: 'استقرار',
        deployNote: 'استقرار روی Cloudflare Workers با یک فرمان؛ سایر پلتفرم‌ها در مستندات.',
        ctaTitle: 'مبدل',
        ctaDesc: 'بدون ثبت‌نام. لینک اشتراک یا لینک نود را وارد کنید.',
        ctaButton: 'باز کردن مبدل',
        notFoundTitle: 'صفحه یافت نشد',
        notFoundDesc: 'مسیر درخواست‌شده پردازشگری ندارد. آدرس را بررسی کنید یا به صفحه اصلی برگردید.',
        notFoundHome: 'صفحه اصلی',
        notFoundConverter: 'باز کردن مبدل',
        pageTitle: 'Sublink Worker - مدیریت و تبدیل اشتراک',
        pageDescription: 'لینک‌ها و اشتراک‌های Clash، Sing-Box و Surge را وارد کنید، نودها و منابع را متمرکز مدیریت کنید و خروجی Sing-Box / Clash / Xray / Surge بگیرید.'
    },
    ru: {
        kicker: 'Конвертация, объединение и раздача подписок',
        titleLead: 'Управление подписками',
        titleAccent: 'и конвертация',
        description: 'Импорт ссылок и подписок Clash, Sing-Box, Surge. Централизованное управление узлами и источниками. Экспорт в Sing-Box, Clash, Xray или Surge.',
        primaryCta: 'Открыть конвертер',
        secondaryCta: 'Документация',
        meta: 'Лицензия MIT · без учётных записей · данные в вашем KV или Redis',
        specTitle: 'Форматы вывода',
        specInputLabel: 'Поддерживаемый ввод',
        stepsTitle: 'Порядок работы',
        stepsNote: 'Импорт, управление, экспорт.',
        steps: [
            { title: 'Импорт', desc: 'Ссылки, Base64, Clash YAML, Sing-Box JSON, Surge INI. Формат определяется автоматически.', tags: ['links', 'YAML', 'JSON', 'INI'] },
            { title: 'Управление', desc: 'Пути подписок, порядок и включение узлов. Подключение внешних источников и обновление по расписанию.', tags: ['subscriptions', 'nodes', 'sources'] },
            { title: 'Экспорт', desc: 'Одна подписка — конфиг Sing-Box, Clash, Xray или Surge.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'Возможности',
        capabilities: [
            { title: 'Объединение источников', desc: 'Несколько внешних подписок как источники. Импорт всех или выбранных узлов и раздача по своему пути.' },
            { title: 'Обновление по расписанию', desc: 'Узлы загружаются с заданным интервалом. Привязки и состояние узлов сохраняются.' },
            { title: 'Свои правила', desc: 'Правила по домену, IP или протоколу добавляются в итоговый конфиг.' },
            { title: 'Базовый конфиг', desc: 'Свой конфиг как шаблон: непрокси-поля объединяются, proxies и rules сохраняются.' },
            { title: 'Короткие ссылки и QR', desc: 'Параметры хранятся в KV, выдаётся постоянная или случайная короткая ссылка.' },
            { title: 'Среды выполнения', desc: 'Cloudflare Workers, Node, Docker, Vercel, EdgeOne, Alibaba Cloud ESA.' }
        ],
        deployTitle: 'Развёртывание',
        deployNote: 'Cloudflare Workers разворачивается одной командой. Остальные платформы описаны в документации.',
        ctaTitle: 'Конвертер',
        ctaDesc: 'Без регистрации. Вставьте ссылку подписки или узла.',
        ctaButton: 'Открыть конвертер',
        notFoundTitle: 'Страница не найдена',
        notFoundDesc: 'Для этого пути нет обработчика. Проверьте адрес или вернитесь на главную.',
        notFoundHome: 'На главную',
        notFoundConverter: 'Открыть конвертер',
        pageTitle: 'Sublink Worker - управление и конвертация подписок',
        pageDescription: 'Входные ссылки и подписки Clash, Sing-Box, Surge; централизованное управление узлами и источниками; экспорт Sing-Box / Clash / Xray / Surge.'
    }
};

export function getLandingCopy(lang) {
    const fallback = LANDING_COPY['en-US'];
    if (!lang) return fallback;
    if (LANDING_COPY[lang]) return LANDING_COPY[lang];
    if (lang.startsWith('fa')) return LANDING_COPY.fa;
    if (lang.startsWith('ru')) return LANDING_COPY.ru;
    if (lang.startsWith('en')) return fallback;
    return LANDING_COPY['zh-CN'];
}
