import { createHash } from 'crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubscribeBody {
  email?: string;
  source?: string;
  company?: string; // honeypot — must stay empty
}

export async function POST(request: Request): Promise<Response> {
  let body: SubscribeBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot: pretend success, do nothing.
  if (body.company) return Response.json({ ok: true });

  const email = (body.email ?? '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: 'invalid_email' }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const prefix = process.env.MAILCHIMP_SERVER_PREFIX;
  if (!apiKey || !audienceId || !prefix) {
    return Response.json({ error: 'not_configured' }, { status: 500 });
  }

  const hash = createHash('md5').update(email).digest('hex');
  const url = `https://${prefix}.api.mailchimp.com/3.0/lists/${audienceId}/members/${hash}`;
  const auth = Buffer.from(`anystring:${apiKey}`).toString('base64');

  const mcRes = await fetch(url, {
    method: 'PUT',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email_address: email,
      // single opt-in for NEW members only; omit `status` so the upsert never
      // tries to re-subscribe a previously unsubscribed/cleaned member (Mailchimp
      // rejects that with a 400 compliance error).
      status_if_new: 'subscribed',
      tags: [body.source === 'final_cta' ? 'final_cta' : 'reto'],
    }),
  });

  if (!mcRes.ok) {
    return Response.json({ error: 'mailchimp_error' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
