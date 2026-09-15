'use client';

import React from 'react';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { ContactForm } from '@/components/forms/ContactForm';

interface ContactSectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onSuccessSubmit: (lead: LeadFormData, whatsappUrl: string, mailtoUrl: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onSuccessSubmit,
}) => {
  return (
    <section className="section-contact" id="contact">
      <div className="container contact-open-layout">
        <div className="contact-details-block">
          <SectionIndex>CONTACT</SectionIndex>
          <h2 className="section-heading" style={{ marginTop: '8px', marginBottom: '12px' }}>
            Submit an idea or inquiry
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '24px',
            }}
          >
            Connect directly with our investment syndicate, engineering studios, and operating mentors.
          </p>

          <div className="trust-timeline-list">
            <div className="trust-timeline-step">
              <div className="trust-step-dot">1</div>
              <div className="trust-step-content">
                <h4>Confidential Ingestion</h4>
                <p>Protected under mutual non-disclosure. 100% founder IP ownership guaranteed.</p>
              </div>
            </div>

            <div className="trust-timeline-step">
              <div className="trust-step-dot">2</div>
              <div className="trust-step-content">
                <h4>48-Hour Technical Review</h4>
                <p>Architects evaluate technical feasibility and development runway requirements.</p>
              </div>
            </div>

            <div className="trust-timeline-step">
              <div className="trust-step-dot">3</div>
              <div className="trust-step-content">
                <h4>Syndicate &amp; Studio Match</h4>
                <p>Matching with aligned capital allocators and dedicated production studios.</p>
              </div>
            </div>
          </div>

          <div className="trust-sla-banner" style={{ marginBottom: '24px' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <div>
              <h5>48-Hour Response Commitment</h5>
              <p>Direct review by managing partners within two business days.</p>
            </div>
          </div>

          <div className="contact-channel-item">
            <span className="channel-title">WhatsApp Direct Desk</span>
            <a
              href={SITE_CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-link"
            >
              {SITE_CONFIG.displayPhone}
            </a>
          </div>

          <div className="contact-channel-item">
            <span className="channel-title">Email Inquiries</span>
            <a href={SITE_CONFIG.links.email} className="channel-link">
              {SITE_CONFIG.adminEmail}
            </a>
          </div>
        </div>

        <div>
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '32px' }}>
            <ContactForm
              initialCategory={selectedCategory || 'Idea Support'}
              onSuccessSubmit={onSuccessSubmit}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
