'use client';

import React, { useEffect, useRef } from 'react';
import { Partner } from '@/types';
import { Button } from '@/components/ui/Button';

function getSafeExternalUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

interface PartnerModalProps {
  partner: Partner | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({
  partner,
  isOpen,
  onClose,
  onSelectCategory,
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

  if (!isOpen || !partner) return null;

  const handleContactClick = () => {
    onClose();
    onSelectCategory('Partnership');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partnerModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              background: '#ffffff',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
              flexShrink: 0
            }}>
              <img
                src={partner.logoUrl || '/images/partners/rivomind.jpg'}
                alt={`${partner.name} logo`}
                style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }}
              />
            </div>
            <div>
              <h2 id="partnerModalTitle" className="modal-title" style={{ margin: 0 }}>
                {partner.name}
              </h2>
              <span className="modal-meta-label" style={{ display: 'block', marginTop: '4px' }}>
                {partner.category} &middot; {partner.tag}
              </span>
            </div>
          </div>
          <p className="modal-lead-desc">{partner.fullProfile}</p>

          <div className="modal-split-data">
            <div className="modal-data-col">
              <h4>Services & Capabilities</h4>
              <p>{partner.services}</p>
            </div>
            <div className="modal-data-col">
              <h4>Platform Role</h4>
              <p>{partner.collaboration}</p>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                fontSize: '0.8125rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: 'var(--text-muted)',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              Track Record
            </span>
            <div style={{ fontSize: '0.9375rem', fontWeight: 600 }}>{partner.stats}</div>
          </div>

          <div className="modal-actions-bar">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            {getSafeExternalUrl(partner.website) && (
              <a
                href={getSafeExternalUrl(partner.website)!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Visit Website
              </a>
            )}
            <Button variant="primary" size="sm" onClick={handleContactClick}>
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
