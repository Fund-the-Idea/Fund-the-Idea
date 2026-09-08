'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { SuccessModal } from '@/components/modals/SuccessModal';

function ContactContent() {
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
        return 'Development';
      case 'marketing':
      case 'growth':
        return 'Marketing';
      case 'partner':
      case 'partnership':
        return 'Partnership';
      case 'mentorship':
      case 'mentor':
        return 'Mentorship';
      default:
        return 'Idea Support';
    }
  };

  const [submittedLead, setSubmittedLead] = useState<LeadFormData | null>(null);
  const [successWhatsAppUrl, setSuccessWhatsAppUrl] = useState('');
  const [successMailtoUrl, setSuccessMailtoUrl] = useState('');

  const handleSuccessSubmit = (lead: LeadFormData, waUrl: string, mailtoUrl: string) => {
    setSubmittedLead(lead);
    setSuccessWhatsAppUrl(waUrl);
    setSuccessMailtoUrl(mailtoUrl);
  };

  return (
    <>
      <PageHeader
        indexTag="06 / CONTACT"
        title="Discuss an idea or partnership"
        description="Whether you have a concept that needs funding and an engineering team, or you represent a venture syndicate or studio, send us a confidential summary."
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container contact-open-layout">
          <div className="contact-details-block">
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>
              Direct Coordination Channels
            </h2>
            <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '32px' }}>
              Our managing partners monitor both our encrypted WhatsApp desk and direct inquiry inbox.
              Expect an initial assessment within 5 business days.
            </p>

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
              <span className="channel-caption">Encrypted direct messaging with managing partners</span>
            </div>

            <div className="contact-channel-item">
              <span className="channel-title">Email Inquiries</span>
              <a href={SITE_CONFIG.links.email} className="channel-link">
                {SITE_CONFIG.adminEmail}
              </a>
              <span className="channel-caption">For pitch summaries, partnership proposals, and decks</span>
            </div>

            <div className="confidentiality-notice">
              <strong>100% Confidentiality Guarantee</strong>
              <br />
              All concept details and IP submitted to Fund The Idea are protected under strict confidentiality.
              Your idea, code, and intellectual property remain entirely yours.
            </div>
          </div>

          <div>
            <ContactForm
              initialCategory={getInitialCategory(rawType)}
              onSuccessSubmit={handleSuccessSubmit}
            />
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <SuccessModal
        lead={submittedLead}
        whatsappUrl={successWhatsAppUrl}
        mailtoUrl={successMailtoUrl}
        isOpen={!!submittedLead}
        onClose={() => setSubmittedLead(null)}
      />
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: '80px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading contact form...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
