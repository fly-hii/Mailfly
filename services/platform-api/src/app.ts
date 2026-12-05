import Fastify, { type FastifyInstance } from 'fastify';
import type { HealthResponse } from '@mailfly/shared';

export const SERVICE_NAME = 'platform-api';
export const SERVICE_VERSION = '0.0.0';

/** Builds the Fastify app without starting it, so tests can call it directly. */
export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: process.env.NODE_ENV !== 'test' });

  app.get('/health', async (): Promise<HealthResponse> => ({
    status: 'ok',
    service: SERVICE_NAME,
    version: SERVICE_VERSION,
  }));

  return app;
}
