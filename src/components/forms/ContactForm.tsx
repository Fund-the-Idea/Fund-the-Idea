'use client';

import React, { useState, useEffect } from 'react';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { Button } from '@/components/ui/Button';

interface ContactFormProps {
  initialCategory?: string;
  onSuccessSubmit: (lead: LeadFormData, whatsappUrl: string, mailtoUrl: string) => void;
}

const CATEGORIES = [
  { id: 'Idea Support', label: 'Submit Concept', icon: 'idea' },
  { id: 'Investment', label: 'Investor Syndicate', icon: 'capital' },
  { id: 'Development', label: 'Studio & Engineering', icon: 'code' },
  { id: 'Mentorship', label: 'Sector Advisory', icon: 'mentor' },
  { id: 'Marketing', label: 'Growth & GTM', icon: 'growth' },
  { id: 'Other', label: 'General Inquiry', icon: 'other' },
];

const STAGES = [
  'Concept / Whitepaper',
  'Technical Architecture',
  'Working Prototype',
  'Early Revenue Traction',
];

const NEEDS = [
  'Pre-Seed / Seed Capital',
  'Dedicated Engineering Studio',
  'Operator Mentorship',
  'Customer Acquisition & GTM',
];

export const ContactForm: React.FC<ContactFormProps> = ({
  initialCategory = 'Idea Support',
  onSuccessSubmit,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    category: initialCategory,
    conceptStage: 'Concept / Whitepaper',
    primaryNeed: 'Pre-Seed / Seed Capital',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, category: initialCategory }));
    }
  }, [initialCategory]);

  const renderIcon = (type: string, isSelected: boolean) => {
    const iconStyle: React.CSSProperties = {
      width: 15,
      height: 15,
      minWidth: 15,
      minHeight: 15,
      flexShrink: 0,
      stroke: isSelected ? '#FFFFFF' : 'currentColor',
    };

    switch (type) {
      case 'idea':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z" />
          </svg>
        );
      case 'capital':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v12M15 9.5a3 3 0 0 0-3-2.5H10a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 1 0 5H9a3 3 0 0 1-3-2.5" />
          </svg>
        );
      case 'code':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      case 'mentor':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'growth':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        );
      default:
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        );
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid contact number';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your inquiry';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const leadData: LeadFormData = {
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });

      const stored = JSON.parse(localStorage.getItem('fti_leads') || '[]');
      stored.push(leadData);
      localStorage.setItem('fti_leads', JSON.stringify(stored));
    } catch (err) {
      console.warn('Submission network notice:', err);
    } finally {
      setIsSubmitting(false);
    }

    const stageNote = formData.conceptStage ? `Stage: ${formData.conceptStage}\nNeed: ${formData.primaryNeed}\n` : '';
    const waText = encodeURIComponent(
      `*NEW INQUIRY — FUND THE IDEA*\nName: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nCategory: ${leadData.category}\n${stageNote}Details:\n${leadData.message}`
    );
    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;

    const emailSubj = encodeURIComponent(`Inquiry: [${leadData.category}] ${leadData.name}`);
    const emailBody = encodeURIComponent(
      `Full Name: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nCategory: ${leadData.category}\n${stageNote}\nOverview:\n${leadData.message}\n`
    );
    const mailtoUrl = `mailto:${SITE_CONFIG.adminEmail}?subject=${emailSubj}&body=${emailBody}`;

    onSuccessSubmit(leadData, waUrl, mailtoUrl);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: initialCategory,
      conceptStage: 'Concept / Whitepaper',
      primaryNeed: 'Pre-Seed / Seed Capital',
      message: '',
    });
    setErrors({});
  };

  return (
    <form id="contactForm" noValidate onSubmit={handleSubmit}>
      {/* 1. Category Selector Chips (No Emojis, Bulletproof Styling) */}
      <div style={{ marginBottom: '22px' }}>
        <label className="form-label" style={{ marginBottom: '10px', display: 'block' }}>
          Select Inquiry Type
        </label>
        <div
          className="chip-group"
          role="radiogroup"
          aria-label="Inquiry Category"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '6px 0 0 0' }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = formData.category === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                role="radio"
                aria-checked={isSelected}
                className={`selector-chip ${isSelected ? 'active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '4px',
                  border: isSelected
                    ? '1px solid var(--brand-primary, #0F52BA)'
                    : '1px solid var(--border-subtle, #E5E2DA)',
                  backgroundColor: isSelected
                    ? 'var(--brand-primary, #0F52BA)'
                    : 'var(--bg-surface, #FFFFFF)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary, #4A5160)',
                  fontSize: '0.8125rem',
                  fontWeight: isSelected ? 600 : 500,
                  cursor: 'pointer',
                  outline: 'none',
                  boxShadow: isSelected ? '0 2px 8px rgba(15, 82, 186, 0.28)' : 'none',
                  transition: 'all 0.16s ease',
                }}
                onClick={() => setFormData({ ...formData, category: cat.id })}
              >
                {renderIcon(cat.icon, isSelected)}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Extra Concept Selector Chips if Idea Support */}
      {formData.category === 'Idea Support' && (
        <div
          style={{
            padding: '20px',
            background: 'var(--bg-canvas, #FAF9F6)',
            borderRadius: '6px',
            marginBottom: '24px',
            border: '1px solid var(--border-subtle, #E5E2DA)',
          }}
        >
          <div style={{ marginBottom: '18px' }}>
            <label className="form-label" style={{ fontSize: '0.8125rem', marginBottom: '8px', display: 'block' }}>
              Current Project Maturity
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {STAGES.map((stg) => {
                const isSelected = formData.conceptStage === stg;
                return (
                  <button
                    type="button"
                    key={stg}
                    className={`selector-chip ${isSelected ? 'active' : ''}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '7px 13px',
                      borderRadius: '4px',
                      border: isSelected
                        ? '1px solid var(--brand-primary, #0F52BA)'
                        : '1px solid var(--border-subtle, #E5E2DA)',
                      backgroundColor: isSelected
                        ? 'var(--brand-primary, #0F52BA)'
                        : 'var(--bg-surface, #FFFFFF)',
                      color: isSelected ? '#FFFFFF' : 'var(--text-secondary, #4A5160)',
                      fontSize: '0.8125rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 2px 8px rgba(15, 82, 186, 0.28)' : 'none',
                      transition: 'all 0.16s ease',
                    }}
                    onClick={() => setFormData({ ...formData, conceptStage: stg })}
                  >
                    <span>{stg}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="form-label" style={{ fontSize: '0.8125rem', marginBottom: '8px', display: 'block' }}>
              Primary Partnership Requirement
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {NEEDS.map((nd) => {
                const isSelected = formData.primaryNeed === nd;
                return (
                  <button
                    type="button"
                    key={nd}
                    className={`selector-chip ${isSelected ? 'active' : ''}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '7px 13px',
                      borderRadius: '4px',
                      border: isSelected
                        ? '1px solid var(--brand-primary, #0F52BA)'
                        : '1px solid var(--border-subtle, #E5E2DA)',
                      backgroundColor: isSelected
                        ? 'var(--brand-primary, #0F52BA)'
                        : 'var(--bg-surface, #FFFFFF)',
                      color: isSelected ? '#FFFFFF' : 'var(--text-secondary, #4A5160)',
                      fontSize: '0.8125rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 2px 8px rgba(15, 82, 186, 0.28)' : 'none',
                      transition: 'all 0.16s ease',
                    }}
                    onClick={() => setFormData({ ...formData, primaryNeed: nd })}
                  >
                    <span>{nd}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. Standard Inputs */}
      <div className="form-grid-2">
        <div className="form-row">
          <label className="form-label" htmlFor="leadName">
            Your Full Name *
          </label>
          <input
            type="text"
            id="leadName"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Alex Mercer"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <span className="field-error-msg" role="alert" style={{ display: 'block' }}>
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-row">
          <label className="form-label" htmlFor="leadPhone">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            id="leadPhone"
            className={`form-input ${errors.phone ? 'error' : ''}`}
            placeholder="+1 555 234 5678"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <span className="field-error-msg" role="alert" style={{ display: 'block' }}>
              {errors.phone}
            </span>
          )}
        </div>

        <div className="form-row span-2">
          <label className="form-label" htmlFor="leadEmail">
            Work Email Address *
          </label>
          <input
            type="email"
            id="leadEmail"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="alex@venture.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <span className="field-error-msg" role="alert" style={{ display: 'block' }}>
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-row span-2">
          <label className="form-label" htmlFor="leadMessage">
            {formData.category === 'Idea Support'
              ? 'Concept Briefing & Target Problem *'
              : 'Inquiry Overview & Details *'}
          </label>
          <textarea
            id="leadMessage"
            className={`form-textarea ${errors.message ? 'error' : ''}`}
            rows={4}
            placeholder={
              formData.category === 'Idea Support'
                ? 'Describe the problem you are solving, your envisioned solution, target users, and what milestones you intend to reach with our capital and development team...'
                : 'Explain your syndicate thesis, studio development capacity, or advisory background...'
            }
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            aria-invalid={!!errors.message}
          />
          {errors.message && (
            <span className="field-error-msg" role="alert" style={{ display: 'block' }}>
              {errors.message}
            </span>
          )}
        </div>
      </div>

      <div className="form-submit-row" style={{ marginTop: '20px' }}>
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {isSubmitting ? 'Submitting Confidential Briefing...' : 'Submit Confidential Briefing \u2192'}
        </Button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '14px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, flexShrink: 0 }}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>Protected under strict mutual non-disclosure &middot; 48-hour review SLA</span>
      </div>
    </form>
  );
};
