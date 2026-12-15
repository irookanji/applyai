import { describe, expect, it } from 'bun:test';

import { createApp } from './app';

describe('createApp', () => {
  it('responds to health checks', async () => {
    const app = createApp({} as never);
    const response = await app.request('/health');

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: 'ok' });
  });

  it('returns validation failures as 400', async () => {
    const app = createApp({} as never);
    const response = await app.request('/applications', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({}),
    });

    expect(response.status).toBe(400);
    const body: unknown = await response.json();
    expect(body).toMatchObject({
      error: expect.stringContaining('companyName'),
    });
  });

  it('hides unexpected failures behind a generic 500', async () => {
    const app = createApp({
      select: () => {
        throw new Error('database password leaked');
      },
    } as never);

    const response = await app.request('/applications');

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: 'Internal server error' });
  });
});
