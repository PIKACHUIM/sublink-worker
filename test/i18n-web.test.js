import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app/createApp.jsx';
import { MemoryKVAdapter } from '../src/adapters/kv/memoryKv.js';

function createTestApp() {
    return createApp({
        kv: new MemoryKVAdapter(),
        assetFetcher: null,
        logger: console,
        config: { configTtlSeconds: 60, shortLinkTtlSeconds: null }
    });
}

describe('web language support', () => {
    it('defaults to Chinese', async () => {
        const res = await createTestApp().request('http://localhost/');
        const html = await res.text();

        expect(html).toContain('<html lang="zh-CN"');
        expect(html).toContain('概览');
        // Inline scripts must not contain HTML-escaped quotes, or Alpine dies.
        expect(html).toContain('warning.textContent = "页面交互脚本加载失败');
        expect(html).toContain('document.documentElement.lang');
    });

    it('renders English from the lang query and remembers it in a cookie', async () => {
        const res = await createTestApp().request('http://localhost/?lang=en-US');
        const html = await res.text();

        expect(html).toContain('<html lang="en-US"');
        expect(html).toContain('OVERVIEW');
        expect(res.headers.get('set-cookie')).toContain('sublink_lang=en-US');
    });

    it('renders Russian from the remembered cookie', async () => {
        const res = await createTestApp().request('http://localhost/', {
            headers: { Cookie: 'sublink_lang=ru' }
        });
        const html = await res.text();

        expect(html).toContain('<html lang="ru"');
        expect(html).toContain('ОБЗОР');
    });

    it('marks Persian as RTL and translates the converter shell', async () => {
        const res = await createTestApp().request('http://localhost/app?lang=fa');
        const html = await res.text();

        expect(html).toContain('<html lang="fa" dir="rtl"');
        expect(html).toContain('مبدل');
    });

    it('falls back to Chinese for unsupported languages', async () => {
        const res = await createTestApp().request('http://localhost/?lang=xx');
        const html = await res.text();

        expect(html).toContain('<html lang="zh-CN"');
    });

    it('shows every supported language in the switcher', async () => {
        const res = await createTestApp().request('http://localhost/app?lang=en-US');
        const html = await res.text();

        expect(html).toContain('简体中文');
        expect(html).toContain('English');
        expect(html).toContain('فارسی');
        expect(html).toContain('Русский');
    });
});
