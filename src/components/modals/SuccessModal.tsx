'use client';

import React, { useEffect, useRef } from 'react';
import { LeadFormData } from '@/types';
import { Button } from '@/components/ui/Button';

interface SuccessModalProps {
  lead: LeadFormData | null;
  whatsappUrl: string;
  mailtoUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  lead,
  whatsappUrl,
  mailtoUrl,
  isOpen,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
      closeBtnRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.classList.remove('modal-open');
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !lead) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="successModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog" style={{ maxWidth: '520px' }}>
        <button
          ref={closeBtnRef}
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="modal-inner">
          <h3 id="successModalTitle" className="modal-title" style={{ fontSize: '1.5rem' }}>
            Inquiry Dispatched
          </h3>
          <p className="modal-lead-desc">
            Thank you <strong>{lead.name}</strong>. Your inquiry under <strong>{lead.category}</strong> has
            been received and routed to <strong>offfice.fundtheidea@gmail.com</strong>. Our managing team reviews all submissions within 5 business days.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                background: 'var(--whatsapp-green)',
                borderColor: 'var(--whatsapp-green)',
              }}
            >
              <span>Message on WhatsApp (+91 63042 85267)</span>
            </a>
            <a href={mailtoUrl} className="btn btn-secondary">
              <span>Send Direct Email to offfice.fundtheidea@gmail.com</span>
            </a>
            <Button
              variant="secondary"
              onClick={onClose}
              style={{ border: 'none', color: 'var(--text-muted)' }}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
