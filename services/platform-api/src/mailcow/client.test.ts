import { describe, expect, it, vi } from 'vitest';
import { MailcowClient, MailcowError } from './client.js';

describe('MailcowClient', () => {
  it('sends the API key and returns domains', async () => {
    const fetchImpl = vi.fn(async () =>
      new Response(JSON.stringify([{ domain_name: 'college.edu.in', active: 1 }]), { status: 200 }),
    );
    const client = new MailcowClient({
      baseUrl: 'https://mail-1.example/api/v1/',
      apiKey: 'test-key',
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    const domains = await client.listDomains();

    expect(domains).toEqual([{ domain_name: 'college.edu.in', active: 1 }]);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://mail-1.example/api/v1/get/domain/all');
    expect((init.headers as Record<string, string>)['X-API-Key']).toBe('test-key');
  });

  it('throws a MailcowError on a failed response', async () => {
    const fetchImpl = vi.fn(async () => new Response('denied', { status: 401 }));
    const client = new MailcowClient({
      baseUrl: 'https://mail-1.example/api/v1',
      apiKey: 'bad-key',
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    await expect(client.listDomains()).rejects.toBeInstanceOf(MailcowError);
  });
});
