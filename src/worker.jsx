import { createApp } from './app/createApp.jsx';
import { createCloudflareRuntime } from './runtime/cloudflare.js';
import { runScheduledRefresh } from './services/subscriptionSourceService.js';

let honoApp;

function getApp(env) {
    if (!honoApp) {
        const runtime = createCloudflareRuntime(env);
        honoApp = createApp(runtime);
    }
    return honoApp;
}

export default {
    fetch(request, env, ctx) {
        const app = getApp(env);
        return app.fetch(request, env, ctx);
    },
    async scheduled(event, env, ctx) {
        const runtime = createCloudflareRuntime(env);
        const refresh = runScheduledRefresh(runtime).catch((error) => {
            console.error('Scheduled source refresh failed', error);
            return [];
        });
        if (ctx?.waitUntil) {
            ctx.waitUntil(refresh);
        } else {
            await refresh;
        }
    }
};
