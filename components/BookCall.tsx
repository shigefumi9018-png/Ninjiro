'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { meeting } from '../lib/content';
import Icon from './Icon';

/** Opens a Calendly popup to book a 30-minute call with Vien Nguyen. */
export default function BookCall({ className = 'btn btn-shu', children }: { className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState(meeting.url);

  useEffect(() => {
    setSrc(`${meeting.url}?embed_type=Inline&hide_gdpr_banner=1&embed_domain=${window.location.host}`);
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
      <button type="button" className={className} onClick={() => setOpen(true)} data-cursor="予約 Book">
        {children ?? (
          <>
            <span className="btn-jp">予約</span> Book a call
          </>
        )}
      </button>
      {open &&
        createPortal(
          <div className="modal" role="dialog" aria-modal="true" aria-label={`Book a call with ${meeting.host}`} onClick={() => setOpen(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <div className="modal-who">
                  <span className="modal-seal">{meeting.initials}</span>
                  <div>
                    <span className="modal-kicker">面談のご予約 · Book a call</span>
                    <strong>
                      {meeting.host} <em>{meeting.hostJp}</em>
                    </strong>
                    <span>
                      {meeting.role} · {meeting.length.replace(' ', '-')} video call
                    </span>
                  </div>
                </div>
                <div className="modal-actions">
                  <a href={meeting.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light btn-sm">
                    Open in new tab
                  </a>
                  <button type="button" className="modal-x" aria-label="Close" onClick={() => setOpen(false)}>
                    <Icon name="close" size={20} />
                  </button>
                </div>
              </div>
              <iframe className="modal-frame" src={src} title={`Book a ${meeting.length} call with ${meeting.host}`} />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
