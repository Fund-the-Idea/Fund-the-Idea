'use client';

import React, { useState, useEffect } from 'react';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { Button } from '@/components/ui/Button';

interface ContactFormProps {
  initialCategory?: string;
  onSuccessSubmit: (lead: LeadFormData, whatsappUrl: string, mailtoUrl: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialCategory = 'Idea Support',
  onSuccessSubmit,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    category: initialCategory,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, category: initialCategory }));
    }
  }, [initialCategory]);

  const getDynamicContext = (category: string) => {
    if (category === 'Investment') {
      return {
        label: 'Investment Thesis & Allocation Criteria *',
        placeholder:
          'Describe your syndicate/fund thesis, typical check size ($50K–$1.5M), vertical preferences, and how you want to co-invest...',
      };
    }
    if (category === 'Partnership' || category === 'Development') {
      return {
        label: 'Organization Profile & Collaboration Scope *',
        placeholder:
          'Describe your studio, engineering team size, technical stack or agency capabilities, and how you wish to collaborate with Fund The Idea...',
      };
    }
    if (category === 'Mentorship') {
      return {
        label: 'Advisory Expertise & Sector Background *',
        placeholder:
          'Describe your founder/operating background, domain expertise, and the stage of ventures you want to mentor...',
      };
    }
    return {
      label: 'Project Overview & What You Seek *',
      placeholder:
        'Explain the problem you solve, your solution, current stage, and the support you need...',
    };
  };

  const context = getDynamicContext(formData.category);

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
      newErrors.message = 'Please describe your requirement';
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
      // 1. Post to backend API for email dispatch & storage
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });

      // 2. Client-side storage backup
      const stored = JSON.parse(localStorage.getItem('fti_leads') || '[]');
      stored.push(leadData);
      localStorage.setItem('fti_leads', JSON.stringify(stored));
    } catch (err) {
      console.warn('Submission network notice:', err);
    } finally {
      setIsSubmitting(false);
    }

    const waText = encodeURIComponent(
      `*NEW INQUIRY — FUND THE IDEA*\nName: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nCategory: ${leadData.category}\nDetails:\n${leadData.message}`
    );
    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;

    const emailSubj = encodeURIComponent(`Inquiry: [${leadData.category}] ${leadData.name}`);
    const emailBody = encodeURIComponent(
      `Full Name: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nCategory: ${leadData.category}\n\nOverview:\n${leadData.message}\n`
    );
    const mailtoUrl = `mailto:${SITE_CONFIG.adminEmail}?subject=${emailSubj}&body=${emailBody}`;

    onSuccessSubmit(leadData, waUrl, mailtoUrl);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: initialCategory,
      message: '',
    });
    setErrors({});
  };

  return (
    <form id="contactForm" noValidate onSubmit={handleSubmit}>
      <div className="form-grid-2">
        <div className="form-row">
          <label className="form-label" htmlFor="leadName">
            Your Name *
          </label>
          <input
            type="text"
            id="leadName"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Sarah Jenkins"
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

        <div className="form-row">
          <label className="form-label" htmlFor="leadEmail">
            Email Address *
          </label>
          <input
            type="email"
            id="leadEmail"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="sarah@example.com"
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

        <div className="form-row">
          <label className="form-label" htmlFor="leadCategory">
            Inquiry Type
          </label>
          <select
            id="leadCategory"
            className="form-select"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="Idea Support">Idea Support (Looking for Capital & Development)</option>
            <option value="Investment">Investment (Angel / Syndicate Allocator)</option>
            <option value="Development">Development (Studio / Engineering Partner)</option>
            <option value="Marketing">Marketing & Growth</option>
            <option value="Partnership">Strategic Partnership</option>
            <option value="Mentorship">Advisory / Mentorship</option>
            <option value="Other">Other Inquiry</option>
          </select>
        </div>

        <div className="form-row span-2">
          <label className="form-label" htmlFor="leadMessage">
            {context.label}
          </label>
          <textarea
            id="leadMessage"
            className={`form-textarea ${errors.message ? 'error' : ''}`}
            rows={5}
            placeholder={context.placeholder}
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

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '8px',
        }}
      >
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          style={{ padding: '12px 28px', fontSize: '0.9375rem', opacity: isSubmitting ? 0.7 : 1 }}
        >
          {isSubmitting ? 'Routing Inquiry...' : 'Submit Inquiry'}
        </Button>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>100% Confidential. Your IP remains yours.</span>
        </div>
      </div>
    </form>
  );
};
