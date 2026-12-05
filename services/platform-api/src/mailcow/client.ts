/**
 * Minimal client for the mailcow REST API.
 *
 * mailcow publishes its API docs on every server at https://<mailcow-host>/api.
 * Check endpoint shapes there before adding new calls.
 *
 * Security rules:
 * - The API key is server-wide (read-only or read-write for the whole mailcow), so it must
 *   only ever live on the Platform API server, never in a browser or mobile app.
 * - Every call that touches a domain or mailbox must first be checked against the calling
 *   tenant in the Platform API. This client does not do tenant checks itself.
 */

export interface MailcowClientOptions {
  /** Base URL including /api/v1, for example https://mail-1.mailfly.example/api/v1 */
  baseUrl: string;
  apiKey: string;
  fetchImpl?: typeof fetch;
}

export interface MailcowDomain {
  domain_name: string;
  active: number | string;
  mboxes_in_domain?: number;
  max_num_mboxes_for_domain?: number;
}

export class MailcowError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'MailcowError';
  }
}

export class MailcowClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly fetchImpl: typeof fetch;

  constructor(options: MailcowClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '');
    this.apiKey = options.apiKey;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  /** Lists every domain on this mailcow server. */
  async listDomains(): Promise<MailcowDomain[]> {
    return this.request<MailcowDomain[]>('GET', '/get/domain/all');
  }

  private async request<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
    const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
      method,
      headers: {
        'X-API-Key': this.apiKey,
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!res.ok) {
      throw new MailcowError(`mailcow API ${method} ${path} failed with ${res.status}`, res.status);
    }
    return (await res.json()) as T;
  }
}
