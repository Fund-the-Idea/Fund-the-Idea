'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { SuccessModal } from '@/components/modals/SuccessModal';

export const ContactView: React.FC = () => {
  const searchParams = useSearchParams();
  const rawType = searchParams?.get('type') || '';

  const getInitialCategory = (type: string) => {
    switch (type.toLowerCase()) {
      case 'idea':
        return 'Idea Support';
      case 'investment':
      case 'investor':
        return 'Investment';
      case 'development':
      case 'studio':
      case 'partner':
      case 'partnership':
        return 'Development';
      default:
        return 'Idea Support';
    }
  };

  const [submittedLead, setSubmittedLead] = useState<LeadFormData | null>(null);
  const [successWhatsAppUrl, setSuccessWhatsAppUrl] = useState('');

  const handleSuccessSubmit = (lead: LeadFormData, waUrl: string) => {
    setSubmittedLead(lead);
    setSuccessWhatsAppUrl(waUrl);
  };

  return (
    <>
      <PageHeader
        indexTag="CONTACT"
        title="Discuss an idea or partnership"
        description="Whether you have an early concept that needs capital and software development, or represent a venture syndicate or studio, submit a confidential briefing."
      />

      <section className="contact-view-section">
        <div className="container contact-open-layout">
          {/* Left Column: Direct Desk & Founder Trust */}
          <div className="contact-details-block">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', letterSpacing: '-0.02em' }}>
              Direct Venture Desk
            </h2>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}
            >
              Share your vision. Our managing partners and engineering leads review every submission within 48 hours under mutual non-disclosure.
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

          {/* Right Column: Clean Streamlined Form */}
          <div>
            <div className="contact-form-container">
              <ContactForm
                initialCategory={getInitialCategory(rawType)}
                onSuccessSubmit={handleSuccessSubmit}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <SuccessModal
        lead={submittedLead}
        whatsappUrl={successWhatsAppUrl}
        isOpen={!!submittedLead}
        onClose={() => setSubmittedLead(null)}
      />
    </>
  );
};
