import Fastify from 'fastify';
import sensible from 'fastify-sensible';
import { healthRoutes } from './routes/health';
import { prismaPlugin } from './plugins/prisma';

export function buildServer() {
  const app = Fastify({ logger: true });

  app.register(sensible);
  app.register(prismaPlugin);
  app.register(healthRoutes, { prefix: '/api' });

  app.get('/api/status', async () => ({
    service: 'mise-cook-api',
    environment: process.env.NODE_ENV ?? 'development'
  }));

  return app;
}

async function start() {
  const app = buildServer();
  const port = Number(process.env.PORT ?? 3001);
  const host = '0.0.0.0';

  try {
    await app.listen({ port, host });
    app.log.info(`API listening on http://${host}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  start();
}
