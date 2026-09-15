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
        indexTag="CONTACT"
        title="Discuss an idea or partnership"
        description="Whether you have an early concept that needs capital and software development, or represent a venture syndicate or studio, submit a confidential briefing."
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container contact-open-layout">
          {/* Left Column: Founder Trust & Assessment Lifecycle Rail */}
          <div className="contact-details-block">
            <h2 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '12px' }}>
              Venture Assessment Lifecycle
            </h2>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}
            >
              Every concept submitted undergoes structured diligence by operating partners and technical leads. Here is what happens once you submit:
            </p>

            {/* 3-Step Visual Roadmap */}
            <div className="trust-timeline-list">
              <div className="trust-timeline-step">
                <div className="trust-step-dot">1</div>
                <div className="trust-step-content">
                  <h4>Confidential Ingestion</h4>
                  <p>Encrypted receipt logged under mutual non-disclosure. Your IP and source code remain 100% yours.</p>
                </div>
              </div>

              <div className="trust-timeline-step">
                <div className="trust-step-dot">2</div>
                <div className="trust-step-content">
                  <h4>48-Hour Technical Review</h4>
                  <p>Senior engineering studio architects evaluate technical feasibility, stack choices, and product scope.</p>
                </div>
              </div>

              <div className="trust-timeline-step">
                <div className="trust-step-dot">3</div>
                <div className="trust-step-content">
                  <h4>Syndicate &amp; Studio Match</h4>
                  <p>Vetted opportunities are paired with co-investors, dedicated dev studios, and sector advisors.</p>
                </div>
              </div>
            </div>

            {/* 48-Hour Review SLA Guarantee Banner */}
            <div className="trust-sla-banner" style={{ marginBottom: '24px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div>
                <h5>48-Hour Response Commitment</h5>
                <p>Direct review by managing partners within two business days. No boilerplate automated rejection queues.</p>
              </div>
            </div>

            {/* Direct Channels */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: '14px' }}>
                Direct Partner Desk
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
                <span className="channel-caption">Pitch decks, studio portfolios, and term sheet drafts</span>
              </div>
            </div>

            <div className="confidentiality-notice">
              <strong>100% Confidentiality Guarantee</strong>
              <br />
              All concept details and IP submitted to Fund The Idea are protected under strict confidentiality.
              Your idea, code, and intellectual property remain entirely yours.
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div>
            <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '32px' }}>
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
        mailtoUrl={successMailtoUrl}
        isOpen={!!submittedLead}
        onClose={() => setSubmittedLead(null)}
      />
    </>
  );
};
