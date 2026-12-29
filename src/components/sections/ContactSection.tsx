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

        <div>
          <div className="contact-form-container">
            <ContactForm
              initialCategory={selectedCategory || 'Innovators'}
              onSuccessSubmit={onSuccessSubmit}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
