'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { hiringCallUrl } from '../lib/content';
import Icon from './Icon';

/** Button that opens a Calendly booking popup with the hiring manager. */
export default function BookCall({ className = 'btn btn-primary', children }: { className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState(hiringCallUrl);

  useEffect(() => {
    setSrc(`${hiringCallUrl}?embed_type=Inline&hide_gdpr_banner=1&embed_domain=${window.location.host}`);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('modal-open');
    };
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children ?? (
          <>
            <Icon name="phone" size={16} /> Book a call
          </>
        )}
      </button>
      {open &&
        createPortal(
          <div className="modal" role="dialog" aria-modal="true" aria-label="Book a call with our hiring manager" onClick={() => setOpen(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <div className="modal-person">
                  <span className="avatar-sm g-cyan">AS</span>
                  <div>
                    <strong>Akira Sato · Hiring Manager</strong>
                    <span>30-minute call · Video</span>
                  </div>
                </div>
                <div className="modal-actions">
                  <a href={hiringCallUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                    Open in new tab
                  </a>
                  <button type="button" className="modal-close" aria-label="Close" onClick={() => setOpen(false)}>
                    <Icon name="close" size={20} />
                  </button>
                </div>
              </div>
              <iframe className="modal-frame" src={src} title="Book a 30-minute call with Akira Sato" />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
