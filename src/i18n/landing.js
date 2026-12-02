// Copy for the landing page and the branded 404 page.
// Kept out of i18n/index.js because these strings are page-level, not UI labels.
export const LANDING_COPY = {
    'zh-CN': {
        kicker: '订阅转换与聚合',
        titleLead: '订阅整理好，',
        titleAccent: '再按客户端发出去。',
        description: 'Sublink Worker 读得懂分享链接、Clash、Sing-Box 和 Surge 订阅，把节点收进一份列表。加节点、接别人的订阅、按客户端格式分发，都在同一个面板里完成。',
        primaryCta: '打开转换器',
        secondaryCta: '看部署文档',
        meta: 'MIT 许可 · 不需要注册 · 数据存在你自己的 KV 或 Redis 里',
        specTitle: '一份订阅，四种写法',
        specInputLabel: '读取',
        stepsTitle: '从链接到配置',
        stepsNote: '粘贴、整理、分发。没有需要本地安装的步骤。',
        steps: [
            { title: '读进来', desc: '分享链接、Base64、Clash YAML、Sing-Box JSON、Surge INI 都能直接粘贴，格式自动判断。', tags: ['链接', 'YAML', 'JSON', 'INI'] },
            { title: '整理', desc: '规则、分组、节点顺序和开关都在面板里改；接进来的外部订阅会按计划更新。', tags: ['规则', '分组', '订阅源'] },
            { title: '发出去', desc: '同一个订阅路径，按客户端输出 Sing-Box、Clash、Xray 或 Surge。不用维护四份节点列表。', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: '除了转换，还能管订阅',
        capabilities: [
            { title: '把几个订阅合成一个', desc: '把别人的订阅接进来当来源，挑需要的节点，用自己的路径重新分发。' },
            { title: '上游更新，这边跟着变', desc: '定时拉取源节点，绑定关系不变；你手动关掉的节点不会被重新打开。' },
            { title: '规则可以自己写', desc: '预置规则不够用，就按域名、IP 或协议补；自定义规则会带进输出配置。' },
            { title: '保留自己的基础配置', desc: '上传自己的配置当模板，非代理字段合并进去，proxies 和 rules 不会被覆盖。' },
            { title: '短链和二维码', desc: '订阅参数存进 KV，生成固定或随机短链；换设备不用重新找地址。' },
            { title: '部署位置自己选', desc: 'Cloudflare Workers、Node、Docker、Vercel、EdgeOne、阿里云 ESA 都能跑。' }
        ],
        deployTitle: '部署',
        deployNote: '有 Cloudflare 账号的话，一条命令就能跑。其他平台的做法在文档里。',
        ctaTitle: '先拿一条订阅试试',
        ctaDesc: '不用注册，打开页面就能粘贴。',
        ctaButton: '打开转换器',
        notFoundKicker: '页面未找到',
        notFoundTitle: '这个地址没有内容',
        notFoundDesc: '可能拼错了，或者页面已经移走。回首页，或者直接打开转换器。',
        notFoundHome: '返回主页',
        notFoundConverter: '打开转换器',
        pageTitle: 'Sublink Worker - 订阅转换、聚合与分发',
        pageDescription: '把分享链接、Clash、Sing-Box、Surge 订阅整理成一份节点列表，按客户端输出 Sing-Box / Clash / Xray / Surge 配置。'
    },
    'en-US': {
        kicker: 'Subscription conversion and aggregation',
        titleLead: 'One node list.',
        titleAccent: 'Any client format.',
        description: 'Sublink Worker reads share links, Clash, Sing-Box and Surge subscriptions and keeps the nodes in one list. Add nodes, pull in other subscriptions, and publish each client the format it expects, from the same panel.',
        primaryCta: 'Open converter',
        secondaryCta: 'Deployment docs',
        meta: 'MIT licensed · no signup · data stays in your KV or Redis',
        specTitle: 'One subscription, four formats',
        specInputLabel: 'Reads',
        stepsTitle: 'From link to config',
        stepsNote: 'Paste, arrange, publish. Nothing to install locally.',
        steps: [
            { title: 'Read', desc: 'Paste share links, Base64, Clash YAML, Sing-Box JSON or Surge INI. The format is detected for you.', tags: ['links', 'YAML', 'JSON', 'INI'] },
            { title: 'Arrange', desc: 'Rules, groups, node order and on/off state live in one panel. Imported sources refresh on a schedule.', tags: ['rules', 'groups', 'sources'] },
            { title: 'Publish', desc: 'One subscription path, output as Sing-Box, Clash, Xray or Surge. No four node lists to maintain.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'It manages subscriptions, too',
        capabilities: [
            { title: 'Merge several sources', desc: 'Take other subscriptions as sources, pick the nodes you need, and republish them under your own path.' },
            { title: 'Follow upstream changes', desc: 'Sources refresh on a schedule. Bindings stay put, and nodes you turned off stay off.' },
            { title: 'Write your own rules', desc: 'When the presets are not enough, add rules by domain, IP or protocol and carry them into the output.' },
            { title: 'Keep your base config', desc: 'Use your own config as a template. Non-proxy fields merge in; proxies and rules are left alone.' },
            { title: 'Short links and QR codes', desc: 'Subscription parameters live in KV and resolve through fixed or random short links.' },
            { title: 'Pick where it runs', desc: 'Cloudflare Workers, Node, Docker, Vercel, EdgeOne or Alibaba Cloud ESA.' }
        ],
        deployTitle: 'Deploy',
        deployNote: 'If you already use Cloudflare, one command is enough. Other platforms are covered in the docs.',
        ctaTitle: 'Try it with one subscription',
        ctaDesc: 'No signup. Open the page and paste a link.',
        ctaButton: 'Open converter',
        notFoundKicker: 'Not found',
        notFoundTitle: 'Nothing at this address',
        notFoundDesc: 'The path may be misspelled or moved. Go back home, or open the converter.',
        notFoundHome: 'Back home',
        notFoundConverter: 'Open converter',
        pageTitle: 'Sublink Worker - Subscription conversion, aggregation and publishing',
        pageDescription: 'Turn share links and Clash, Sing-Box or Surge subscriptions into one node list, then publish Sing-Box / Clash / Xray / Surge configs.'
    },
    fa: {
        kicker: 'تبدیل و تجمیع اشتراک',
        titleLead: 'یک فهرست نود.',
        titleAccent: 'هر قالب کلاینت.',
        description: 'Sublink Worker لینک‌ها و اشتراک‌های Clash، Sing-Box و Surge را می‌خواند و نودها را در یک فهرست نگه می‌دارد. افزودن نود، اتصال اشتراک دیگران و انتشار به قالب هر کلاینت، همه از یک پنل.',
        primaryCta: 'باز کردن مبدل',
        secondaryCta: 'راهنمای استقرار',
        meta: 'مجوز MIT · بدون ثبت‌نام · داده‌ها در KV یا Redis خودت',
        specTitle: 'یک اشتراک، چهار قالب',
        specInputLabel: 'ورودی',
        stepsTitle: 'از لینک تا کانفیگ',
        stepsNote: 'بچسبان، مرتب کن، منتشر کن. چیزی برای نصب محلی نیست.',
        steps: [
            { title: 'خواندن', desc: 'لینک اشتراک، Base64، Clash YAML، Sing-Box JSON یا Surge INI را بچسبان؛ قالب خودکار تشخیص داده می‌شود.', tags: ['link', 'YAML', 'JSON', 'INI'] },
            { title: 'مرتب کردن', desc: 'قواعد، گروه‌ها، ترتیب و روشن/خاموش نودها در یک پنل؛ منابع متصل طبق برنامه به‌روز می‌شوند.', tags: ['rules', 'groups', 'sources'] },
            { title: 'انتشار', desc: 'یک مسیر اشتراک، خروجی Sing-Box، Clash، Xray یا Surge؛ لازم نیست چهار فهرست نود نگه داری.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'فقط تبدیل نیست؛ مدیریت اشتراک هم هست',
        capabilities: [
            { title: 'چند اشتراک را یکی کن', desc: 'اشتراک دیگران را به‌عنوان منبع وصل کن، نودهای لازم را بردار و با مسیر خودت منتشر کن.' },
            { title: 'منبع به‌روز شود، اینجا هم', desc: 'نودها طبق برنامه واکشی می‌شوند؛ اتصال‌ها ثابت می‌مانند و نودی که خاموش کرده‌ای روشن نمی‌شود.' },
            { title: 'قاعده خودت را بنویس', desc: 'اگر قواعد آماده کافی نبود، بر اساس دامنه، IP یا پروتکل اضافه کن؛ به خروجی هم می‌رود.' },
            { title: 'کانفیگ پایه خودت', desc: 'کانفیگ خودت را قالب کن؛ فیلدهای غیرپروکسی ادغام می‌شوند و proxies و rules دست‌نخورده می‌مانند.' },
            { title: 'لینک کوتاه و QR', desc: 'پارامترها در KV ذخیره می‌شوند و با لینک کوتاه ثابت یا تصادفی بازمی‌گردند.' },
            { title: 'هر جا که بخواهی', desc: 'Cloudflare Workers، Node، Docker، Vercel، EdgeOne یا Alibaba Cloud ESA.' }
        ],
        deployTitle: 'استقرار',
        deployNote: 'اگر حساب Cloudflare داری، یک فرمان کافی است. بقیه پلتفرم‌ها در مستندات آمده‌اند.',
        ctaTitle: 'با یک اشتراک امتحان کن',
        ctaDesc: 'بدون ثبت‌نام. صفحه را باز کن و لینک را بچسبان.',
        ctaButton: 'باز کردن مبدل',
        notFoundKicker: 'صفحه پیدا نشد',
        notFoundTitle: 'این آدرس محتوایی ندارد',
        notFoundDesc: 'ممکن است آدرس اشتباه باشد یا صفحه جابه‌جا شده باشد. به صفحه اصلی برگرد یا مبدل را باز کن.',
        notFoundHome: 'صفحه اصلی',
        notFoundConverter: 'باز کردن مبدل',
        pageTitle: 'Sublink Worker - تبدیل، تجمیع و انتشار اشتراک',
        pageDescription: 'لینک‌ها و اشتراک‌های Clash، Sing-Box و Surge را به یک فهرست نود تبدیل کن و خروجی Sing-Box / Clash / Xray / Surge بگیر.'
    },
    ru: {
        kicker: 'Конвертация и объединение подписок',
        titleLead: 'Один список узлов.',
        titleAccent: 'Любой формат.',
        description: 'Sublink Worker читает ссылки и подписки Clash, Sing-Box и Surge и хранит узлы в одном списке. Добавляйте узлы, подключайте чужие подписки и отдавайте каждому клиенту его формат из одной панели.',
        primaryCta: 'Открыть конвертер',
        secondaryCta: 'Документация',
        meta: 'Лицензия MIT · без регистрации · данные в вашем KV или Redis',
        specTitle: 'Одна подписка, четыре формата',
        specInputLabel: 'Читает',
        stepsTitle: 'От ссылки до конфига',
        stepsNote: 'Вставить, привести в порядок, опубликовать. Локально ставить ничего не нужно.',
        steps: [
            { title: 'Чтение', desc: 'Вставьте ссылку, Base64, Clash YAML, Sing-Box JSON или Surge INI — формат определится сам.', tags: ['links', 'YAML', 'JSON', 'INI'] },
            { title: 'Порядок', desc: 'Правила, группы, порядок и включение узлов — в одной панели. Подключённые источники обновляются по расписанию.', tags: ['rules', 'groups', 'sources'] },
            { title: 'Публикация', desc: 'Один путь подписки, вывод в Sing-Box, Clash, Xray или Surge. Четыре списка узлов держать не нужно.', tags: ['sing-box', 'clash', 'xray', 'surge'] }
        ],
        capabilitiesTitle: 'Это ещё и менеджер подписок',
        capabilities: [
            { title: 'Несколько источников в одном', desc: 'Подключите чужие подписки как источники, выберите нужные узлы и публикуйте под своим путём.' },
            { title: 'Следит за источником', desc: 'Узлы обновляются по расписанию. Привязки остаются, а выключенные вручную узлы не включаются обратно.' },
            { title: 'Свои правила', desc: 'Если готовых наборов мало, добавьте правила по домену, IP или протоколу — они попадут в конфиг.' },
            { title: 'Свой базовый конфиг', desc: 'Используйте свой конфиг как шаблон: непрокси-поля объединяются, proxies и rules не трогаются.' },
            { title: 'Короткие ссылки и QR', desc: 'Параметры подписки хранятся в KV и отдаются коротким адресом, фиксированным или случайным.' },
            { title: 'Где запускать', desc: 'Cloudflare Workers, Node, Docker, Vercel, EdgeOne или Alibaba Cloud ESA.' }
        ],
        deployTitle: 'Развёртывание',
        deployNote: 'Если у вас есть Cloudflare, хватит одной команды. Остальные платформы описаны в документации.',
        ctaTitle: 'Попробуйте на одной подписке',
        ctaDesc: 'Без регистрации. Откройте страницу и вставьте ссылку.',
        ctaButton: 'Открыть конвертер',
        notFoundKicker: 'Страница не найдена',
        notFoundTitle: 'По этому адресу ничего нет',
        notFoundDesc: 'Возможно, путь с ошибкой или страница переехала. Вернитесь на главную или откройте конвертер.',
        notFoundHome: 'На главную',
        notFoundConverter: 'Открыть конвертер',
        pageTitle: 'Sublink Worker - конвертация, объединение и публикация подписок',
        pageDescription: 'Соберите ссылки и подписки Clash, Sing-Box и Surge в один список узлов и отдайте конфиги Sing-Box / Clash / Xray / Surge.'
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
