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
      case 'investment':
      case 'investor':
      case 'investors':
      case 'partner':
      case 'partnership':
        return 'Investors';
      case 'idea':
      case 'innovator':
      case 'innovators':
      default:
        return 'Innovators';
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
          {/* Left Column: Contact Us & Direct Channels */}
          <div className="contact-details-block">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', letterSpacing: '-0.02em' }}>
              Contact Us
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

            {/* Direct Channels */}
            <div className="contact-channels-group">
              <div className="contact-channel-item">
                <span className="channel-title">Mobile Number</span>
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
