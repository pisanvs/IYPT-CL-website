import { describe, it, expect, vi, beforeEach } from 'vitest';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);
process.env.MAILCHIMP_API_KEY = 'key-us21';
process.env.MAILCHIMP_AUDIENCE_ID = 'aud123';
process.env.MAILCHIMP_SERVER_PREFIX = 'us21';

import { POST } from './route';

function req(body: unknown) {
  return new Request('http://localhost/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/subscribe', () => {
  beforeEach(() => fetchMock.mockReset());

  it('rejects an invalid email with 400 and does not call Mailchimp', async () => {
    const res = await POST(req({ email: 'not-an-email', source: 'reto' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('silently accepts a honeypot hit without calling Mailchimp', async () => {
    const res = await POST(req({ email: 'a@b.cl', source: 'reto', company: 'bot' }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('upserts a valid email to Mailchimp with subscribed status', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({}) });
    const res = await POST(req({ email: 'Ana@Mail.cl', source: 'reto' }));
    expect(res.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain('us21.api.mailchimp.com/3.0/lists/aud123/members/');
    expect(init.method).toBe('PUT');
    const sent = JSON.parse(init.body);
    expect(sent.email_address).toBe('ana@mail.cl');
    expect(sent.status_if_new).toBe('subscribed');
    expect(sent.status).toBeUndefined();
  });

  it('returns 502 when Mailchimp responds with an error', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 400, json: async () => ({}) });
    const res = await POST(req({ email: 'valid@test.cl', source: 'reto' }));
    expect(res.status).toBe(502);
  });
});
