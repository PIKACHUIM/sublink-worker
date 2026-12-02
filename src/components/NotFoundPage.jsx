/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { PAGE_STYLES } from './pageStyles.js';
import { getLandingCopy } from '../i18n/landing.js';

export const NotFoundPage = ({ lang, path = '/' }) => {
    const copy = getLandingCopy(lang);
    const dir = lang === 'fa' ? 'rtl' : 'ltr';

    return (
        <div class="page flex min-h-screen flex-col" dir={dir}>
            <style dangerouslySetInnerHTML={{ __html: PAGE_STYLES }} />
            <Navbar lang={lang} />

            <main class="flex flex-1 items-center">
                <div class="mx-auto w-full max-w-6xl px-5 py-24 md:px-8">
                    <div class="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                        <div class="page-rise">
                            <p class="page-kicker">
                                <span class="page-kicker-mark" aria-hidden="true"></span>
                                {copy.notFoundKicker}
                            </p>
                            <div class="page-display page-accent mt-4 text-[clamp(5rem,16vw,9rem)] leading-none">
                                404
                            </div>
                            <h1 class="page-display mt-4 text-2xl md:text-3xl">{copy.notFoundTitle}</h1>
                            <p class="mt-4 max-w-md text-base leading-7 text-[var(--page-muted)] md:leading-8">
                                {copy.notFoundDesc}
                            </p>
                            <div class="mt-8 flex flex-wrap gap-3">
                                <a href="/" class="page-btn">
                                    {copy.notFoundHome}
                                    <span class="page-arrow" aria-hidden="true">←</span>
                                </a>
                                <a href="/app" class="page-btn-ghost">{copy.notFoundConverter}</a>
                            </div>
                        </div>

                        <div class="page-spec page-rise page-d2">
                            <div class="border-b border-[var(--page-line)] px-5 py-3">
                                <span class="page-label">REQUEST</span>
                            </div>
                            <dl class="space-y-4 px-5 py-4">
                                <div>
                                    <dt class="page-label">path</dt>
                                    <dd class="page-mono mt-1 break-all text-sm">{path}</dd>
                                </div>
                                <div class="flex items-baseline justify-between border-t border-[var(--page-line)] pt-4">
                                    <dt class="page-label">status</dt>
                                    <dd class="page-mono text-sm">404</dd>
                                </div>
                                <div class="flex items-baseline justify-between border-t border-[var(--page-line)] pt-4">
                                    <dt class="page-label">handler</dt>
                                    <dd class="page-mono text-sm">none</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};
