'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // Hook this up to your email service / CRM API route.
    setTimeout(() => setStatus('sent'), 1200);
  };

  if (status === 'sent') {
    return (
      <div className="form-success glass">
        <span className="success-icon">
          <Icon name="check" size={34} />
        </span>
        <h3>Message received!</h3>
        <p>Thanks for reaching out. Someone from our team will reply within one business day.</p>
        <button className="btn btn-ghost" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form glass" onSubmit={onSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Full name</span>
          <input name="name" required placeholder="Jane Doe" autoComplete="name" />
        </label>
        <label className="field">
          <span>Work email</span>
          <input name="email" type="email" required placeholder="jane@company.com" autoComplete="email" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Company</span>
          <input name="company" placeholder="Company name" autoComplete="organization" />
        </label>
        <label className="field">
          <span>I&apos;m interested in</span>
          <select name="interest" defaultValue="platform">
            <option value="platform">The Hoshimi platform</option>
            <option value="agents">AI agents for my business</option>
            <option value="partner">Partnership / reseller</option>
            <option value="careers">Careers</option>
            <option value="press">Press & media</option>
          </select>
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="Tell us what you'd like AI to handle for you…" />
      </label>
      <button className="btn btn-primary btn-lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
        <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
