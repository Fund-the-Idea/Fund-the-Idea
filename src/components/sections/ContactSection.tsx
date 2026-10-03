'use client';

import React from 'react';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { ContactForm } from '@/components/forms/ContactForm';

interface ContactSectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onSuccessSubmit: (lead: LeadFormData, whatsappUrl: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedCategory,
  onSuccessSubmit,
}) => {
  return (
    <section className="section-contact" id="contact">
      <div className="container contact-open-layout">
        <div className="contact-details-block">
          <SectionIndex>DIRECT DESK</SectionIndex>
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

          {/* Quick Trust Highlights */}
          <div className="contact-trust-grid">
            <div className="contact-trust-card">
              <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                ⚡ 48-Hour Review SLA
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Direct review by partners. No automated reject filters.
              </div>
            </div>

            <div className="contact-trust-card">
              <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                🔒 100% IP Ownership
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Strict mutual NDA. Your concept &amp; code remain yours.
              </div>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="contact-channels-group">
            <h3 className="contact-channels-heading">
              Direct Channels
            </h3>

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
              <span className="channel-caption">Direct encrypted chat with managing partners</span>
            </div>

            <div className="contact-channel-item">
              <span className="channel-title">Email Inquiries</span>
              <a href={SITE_CONFIG.links.email} className="channel-link">
                {SITE_CONFIG.adminEmail}
              </a>
              <span className="channel-caption">Pitch decks, portfolios, and term sheets</span>
            </div>
          </div>
        </div>

        <div>
          <div className="contact-form-container">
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
