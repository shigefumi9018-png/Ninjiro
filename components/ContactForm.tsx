'use client';

import { useState } from 'react';
import Icon from './Icon';

const TOPICS = [
  { en: 'Team training', jp: '法人研修' },
  { en: 'Partnership', jp: '提携' },
  { en: 'Schools', jp: '学校' },
  { en: 'Careers', jp: '採用' },
  { en: 'Press', jp: '取材' },
];

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [topic, setTopic] = useState(TOPICS[0].en);
  const [error, setError] = useState('');

  if (status === 'sent') {
    return (
      <div className="form-done">
        <span className="done-seal">受</span>
        <h3>ありがとうございます</h3>
        <p>Thank you. Your message has been received, and we will reply within one business day.</p>
        <button className="btn btn-line" onClick={() => setStatus('idle')}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();
        setError('');
        setStatus('sending');
        const data = Object.fromEntries(new FormData(e.currentTarget));
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, topic }),
          });
          if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Send failed');
          setStatus('sent');
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Send failed');
          setStatus('idle');
        }
      }}
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
      <fieldset className="topics">
        <legend>ご用件 · Topic</legend>
        {TOPICS.map((t) => (
          <label key={t.en} className={`topic ${topic === t.en ? 'on' : ''}`}>
            <input type="radio" name="topic" value={t.en} checked={topic === t.en} onChange={() => setTopic(t.en)} />
            <small>{t.jp}</small>
            {t.en}
          </label>
        ))}
      </fieldset>
      <div className="form-row">
        <label className="fld">
          <span>
            お名前 <em>Name</em>
          </span>
          <input name="name" required placeholder="Your name" autoComplete="name" />
        </label>
        <label className="fld">
          <span>
            メール <em>Email</em>
          </span>
          <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
        </label>
      </div>
      <label className="fld">
        <span>
          会社名 <em>Company</em>
        </span>
        <input name="company" placeholder="Optional" autoComplete="organization" />
      </label>
      <label className="fld">
        <span>
          内容 <em>Message</em>
        </span>
        <textarea name="message" rows={4} required placeholder="Who would you like to train, and what should they learn?" />
      </label>
      <button className="btn btn-sumi btn-lg" disabled={status === 'sending'}>
        {status === 'sending' ? '送信中… Sending' : '送信 · Send message'} <Icon name="arrow" size={18} />
      </button>
      {error && (
        <p role="alert" style={{ color: '#b3261e', marginTop: 12 }}>
          {error}. Please try again or email us at hello@nijiros.com.
        </p>
      )}
    </form>
  );
}
