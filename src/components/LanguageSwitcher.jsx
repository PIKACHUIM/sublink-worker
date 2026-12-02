/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { SUPPORTED_LANGUAGES, resolveLanguage } from '../i18n/index.js';

const optionClass = (active) =>
    [
        'flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
        active
            ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
    ].join(' ');

/**
 * Server-rendered language menu. Links use `?lang=`, and the middleware stores
 * the choice in a cookie so later navigations keep the same language.
 */
export const LanguageSwitcher = ({ lang } = {}) => {
    const current = resolveLanguage(lang);
    const currentItem = SUPPORTED_LANGUAGES.find((item) => item.code === current) || SUPPORTED_LANGUAGES[0];

    return (
        <details class="relative">
            <summary
                class="flex cursor-pointer list-none items-center gap-2 whitespace-nowrap rounded-full px-2 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 md:px-3"
                aria-label={`Language: ${currentItem.nativeName}`}
            >
                <i class="fas fa-language"></i>
                <span class="hidden text-[10px] font-mono tracking-[0.14em] sm:inline">{currentItem.short}</span>
                <i class="fas fa-chevron-down text-[9px] opacity-60"></i>
            </summary>
            <div class="absolute right-0 z-50 mt-2 min-w-[160px] rounded-xl border border-gray-200 bg-white p-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
                {SUPPORTED_LANGUAGES.map((item) => (
                    <a
                        href={`?lang=${item.code}`}
                        class={optionClass(item.code === current)}
                        hreflang={item.code}
                        lang={item.code}
                    >
                        <span>{item.nativeName}</span>
                        {item.code === current ? <i class="fas fa-check text-xs"></i> : null}
                    </a>
                ))}
            </div>
        </details>
    );
};
