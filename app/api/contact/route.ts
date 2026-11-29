import { NextResponse } from 'next/server';

const TO = process.env.CONTACT_TO_EMAIL || 'hello@nijiros.com';
const FROM = process.env.CONTACT_FROM_EMAIL || 'Nijiros Website <onboarding@resend.dev>';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const get = (k: string, max: number) => String(body[k] ?? '').trim().slice(0, max);
  const name = get('name', 200);
  const email = get('email', 200);
  const company = get('company', 200);
  const topic = get('topic', 100);
  const message = get('message', 5000);
  const honeypot = get('website', 200);

  if (honeypot) return NextResponse.json({ ok: true }); // bot
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please fill in name, a valid email and a message.' }, { status: 400 });
  }

  const html = `
    <h2>New message from the Nijiros website</h2>
    <p><b>Topic:</b> ${esc(topic)}</p>
    <p><b>Name:</b> ${esc(name)}</p>
    <p><b>Email:</b> ${esc(email)}</p>
    <p><b>Company:</b> ${esc(company || '-')}</p>
    <p><b>Message:</b></p>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `[Nijiros] ${topic || 'Contact'} — ${name}`,
      html,
      text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return NextResponse.json({ error: 'Could not send message' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
