'use client';

import { useState } from 'react';
import Icon from './Icon';

const TOPICS = [
  { en: 'The platform', jp: '製品' },
  { en: 'AI agents', jp: 'エージェント' },
  { en: 'Partnership', jp: '提携' },
  { en: 'Careers', jp: '採用' },
  { en: 'Press', jp: '取材' },
];

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [topic, setTopic] = useState(TOPICS[0].en);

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
      onSubmit={(e) => {
        e.preventDefault();
        setStatus('sending');
        // Connect to your email service / CRM here.
        setTimeout(() => setStatus('sent'), 1100);
      }}
    >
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
        <textarea name="message" rows={4} required placeholder="What would you like AI to handle?" />
      </label>
      <button className="btn btn-sumi btn-lg" disabled={status === 'sending'}>
        {status === 'sending' ? '送信中… Sending' : '送信 · Send message'} <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
