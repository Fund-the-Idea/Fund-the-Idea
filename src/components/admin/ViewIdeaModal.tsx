'use client';

import React from 'react';
import { IdeaSubmission } from '@/types';

interface ViewIdeaModalProps {
  idea: IdeaSubmission | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: string) => void;
  onDelete: (idea: IdeaSubmission) => void;
}

export const ViewIdeaModal: React.FC<ViewIdeaModalProps> = ({
  idea,
  isOpen,
  onClose,
  onStatusChange,
  onDelete,
}) => {
  if (!isOpen || !idea) return null;

  const formattedDate = new Date(idea.createdAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const cleanPhoneForWhatsApp = idea.phone.replace(/[^0-9]/g, '');

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="admin-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div className="admin-modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h2 className="admin-modal-title" style={{ margin: 0 }}>
                {idea.name}
              </h2>
              <span
                className={
                  idea.status === 'New'
                    ? 'admin-pill-status'
                    : 'admin-pill-tag'
                }
                style={{ fontSize: '0.75rem' }}
              >
                {idea.status}
              </span>
            </div>
            <p className="admin-modal-subtitle">
              Submitted on {formattedDate} &middot; Vertical: {idea.category}
            </p>
          </div>
          <button type="button" className="admin-modal-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Contact Details Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              backgroundColor: 'var(--bg-canvas)',
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                EMAIL ADDRESS
              </div>
              <a
                href={`mailto:${idea.email}`}
                className="admin-link"
                style={{ fontSize: '0.875rem', wordBreak: 'break-all' }}
              >
                {idea.email} ↗
              </a>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                PHONE NUMBER
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a href={`tel:${idea.phone}`} className="admin-link" style={{ fontSize: '0.875rem' }}>
                  {idea.phone}
                </a>
                {cleanPhoneForWhatsApp && (
                  <a
                    href={`https://wa.me/${cleanPhoneForWhatsApp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-xs"
                    style={{ color: 'var(--whatsapp-green)', borderColor: 'rgba(18, 140, 126, 0.3)' }}
                    title="Chat on WhatsApp"
                  >
                    WhatsApp ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Message / Idea Briefing */}
          <div>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--text-muted)',
                marginBottom: '8px',
              }}
            >
              Idea Briefing / Message
            </div>
            <div
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: 'var(--text-primary)',
                whiteSpace: 'pre-line',
                maxHeight: '300px',
                overflowY: 'auto',
              }}
            >
              {idea.message}
            </div>
          </div>

          {/* Action Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              {idea.status === 'New' ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onStatusChange(idea.id, 'Reviewed')}
                >
                  ✓ Mark as Reviewed
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onStatusChange(idea.id, 'New')}
                >
                  Mark as New
                </button>
              )}

              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onClose();
                  onDelete(idea);
                }}
              >
                Delete Idea
              </button>
            </div>

            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
