/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { PAGE_STYLES } from './pageStyles.js';
import { getLandingCopy } from '../i18n/landing.js';
import { DOCS_URL } from '../constants.js';

// These are real output artefacts, not decorative identifiers.
const OUTPUT_ROWS = [
    { name: 'Sing-Box', file: 'config.json', tag: '1.11–1.14' },
    { name: 'Clash', file: 'config.yaml', tag: 'mihomo' },
    { name: 'Xray', file: 'links.txt', tag: 'base64' },
    { name: 'Surge', file: 'config.conf', tag: 'ini' }
];

const DEPLOY_CODE = `npx wrangler deploy

# or with Docker
docker compose up -d`;

const SectionHeader = ({ title, note }) => (
    <div class="page-rule grid gap-4 pt-6 md:grid-cols-[1fr_1.2fr] md:items-end">
        <h2 class="page-display text-2xl md:text-[1.9rem]">{title}</h2>
        {note ? (
            <p class="max-w-xl text-base leading-7 text-[var(--page-muted)] md:justify-self-end md:text-end">
                {note}
            </p>
        ) : null}
    </div>
);

export const LandingPage = ({ lang }) => {
    const copy = getLandingCopy(lang);
    const dir = lang === 'fa' ? 'rtl' : 'ltr';

    return (
        <div class="page min-h-screen" dir={dir}>
            <style dangerouslySetInnerHTML={{ __html: PAGE_STYLES }} />
            <Navbar current="landing" lang={lang} />

            <main>
                <section class="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
                    <div class="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                        <div class="page-rise">
                            <p class="page-kicker">
                                <span class="page-kicker-mark" aria-hidden="true"></span>
                                {copy.kicker}
                            </p>

                            <h1 class="page-display mt-6 text-[clamp(2.2rem,4.4vw,3.4rem)]">
                                {copy.titleLead}
                                <br />
                                <span class="page-accent">{copy.titleAccent}</span>
                            </h1>

                            <p class="mt-7 max-w-[48ch] text-[1.02rem] leading-8 text-[var(--page-muted)] md:text-lg md:leading-9">
                                {copy.description}
                            </p>

                            <div class="mt-9 flex flex-wrap gap-3">
                                <a href="/app" class="page-btn">
                                    {copy.primaryCta}
                                    <span class="page-arrow" aria-hidden="true">→</span>
                                </a>
                                <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" class="page-btn-ghost">
                                    {copy.secondaryCta}
                                </a>
                            </div>

                            <p class="page-meta mt-8">{copy.meta}</p>
                        </div>

                        <aside class="page-spec page-rise page-d2" aria-label={copy.specTitle}>
                            <div class="flex items-baseline justify-between gap-4 border-b border-[var(--page-line)] px-5 py-3">
                                <span class="page-label">{copy.specTitle}</span>
                                <span class="page-mono text-[11px] text-[var(--page-muted)]">/sub/&lt;path&gt;</span>
                            </div>

                            <ul class="px-5">
                                {OUTPUT_ROWS.map((row) => (
                                    <li class="page-spec-row">
                                        <span class="page-display text-lg">{row.name}</span>
                                        <span class="page-mono text-[11px] text-[var(--page-muted)]">{row.file}</span>
                                        <span class="page-mono ml-auto text-[10px] text-[var(--page-muted)]">{row.tag}</span>
                                    </li>
                                ))}
                            </ul>

                            <div class="border-t border-[var(--page-line)] px-5 py-3">
                                <div class="page-label">{copy.specInputLabel}</div>
                                <p class="page-mono mt-1 text-[11px] leading-6 text-[var(--page-muted)]">
                                    ss · vmess · vless · hysteria2 · trojan · tuic
                                </p>
                                <p class="page-mono text-[11px] leading-6 text-[var(--page-muted)]">
                                    Clash YAML · Sing-Box JSON · Surge INI · Base64
                                </p>
                            </div>
                        </aside>
                    </div>
                </section>

                <section class="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-20">
                    <SectionHeader title={copy.stepsTitle} note={copy.stepsNote} />
                    <ol class="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
                        {copy.steps.map((step, index) => (
                            <li class="border-t border-[var(--page-line)] pt-5">
                                <div class="flex items-baseline justify-between gap-3">
                                    <span class="page-mono text-[11px] text-[var(--page-accent-ink)]">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span class="page-mono text-[10px] text-[var(--page-muted)]">
                                        {step.tags.join(' · ')}
                                    </span>
                                </div>
                                <h3 class="page-display mt-3 text-xl">{step.title}</h3>
                                <p class="mt-2 text-base leading-7 text-[var(--page-muted)]">{step.desc}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section class="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-20">
                    <SectionHeader title={copy.capabilitiesTitle} />
                    <div class="mt-8 grid gap-x-14 md:grid-cols-2">
                        {copy.capabilities.map((item) => (
                            <div class="border-t border-[var(--page-line)] py-5">
                                <h3 class="text-[0.98rem] font-semibold">{item.title}</h3>
                                <p class="mt-2 text-base leading-7 text-[var(--page-muted)]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section class="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-20">
                    <div class="page-rule grid gap-8 pt-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
                        <div>
                            <h2 class="page-display text-2xl md:text-[1.9rem]">{copy.deployTitle}</h2>
                            <p class="mt-3 max-w-md text-base leading-7 text-[var(--page-muted)]">{copy.deployNote}</p>
                            <a href={`${DOCS_URL}/guide/quick-start/`} target="_blank" rel="noopener noreferrer" class="page-link mt-5 inline-flex text-sm">
                                {copy.secondaryCta}
                                <span class="page-arrow ml-1" aria-hidden="true">→</span>
                            </a>
                            <p class="page-label mt-6">Cloudflare · Docker · Node · Vercel · EdgeOne · ESA</p>
                        </div>
                        <pre class="page-code"><code>{DEPLOY_CODE}</code></pre>
                    </div>
                </section>

                <section class="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8">
                    <div class="flex flex-col gap-6 border-t-2 border-[var(--page-text)] pt-8 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 class="page-display text-3xl md:text-5xl">{copy.ctaTitle}</h2>
                            <p class="mt-3 text-base leading-7 text-[var(--page-muted)]">{copy.ctaDesc}</p>
                        </div>
                        <a href="/app" class="page-btn self-start md:self-auto">
                            {copy.ctaButton}
                            <span class="page-arrow" aria-hidden="true">→</span>
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
