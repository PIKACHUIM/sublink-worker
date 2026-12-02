import { createApp } from '../app/createApp.jsx';
import { createNodeRuntime } from '../runtime/node.js';
import { startNodeHttpServer } from './nodeHttpServer.js';
import { runScheduledRefresh } from '../services/subscriptionSourceService.js';

const runtime = createNodeRuntime(process.env);
const app = createApp(runtime);
const port = Number(process.env.PORT || 8787);

startNodeHttpServer(app, { port, logger: runtime.logger });

// Cloudflare uses `triggers.crons`; self-hosted Node needs its own timer.
if (process.env.DISABLE_SOURCE_CRON !== 'true') {
    const tickMs = Number(process.env.SOURCE_CRON_TICK_SECONDS || 300) * 1000;
    const timer = setInterval(() => {
        runScheduledRefresh(runtime).catch((error) => {
            runtime.logger.error?.('Scheduled source refresh failed', error);
        });
    }, tickMs);
    timer.unref?.();
}

