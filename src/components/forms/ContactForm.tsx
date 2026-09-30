'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LeadFormData } from '@/types';
import { SITE_CONFIG } from '@/data/config';
import { Button } from '@/components/ui/Button';

interface ContactFormProps {
  initialCategory?: string;
  onSuccessSubmit: (lead: LeadFormData, whatsappUrl: string, mailtoUrl: string) => void;
}

interface CategoryConfig {
  id: string;
  label: string;
  badge: string;
  icon: string;
  description: string;
  subField1: {
    label: string;
    options: string[];
    default: string;
  };
  subField2: {
    label: string;
    options: string[];
    default: string;
  };
}

const INQUIRY_CATEGORIES: CategoryConfig[] = [
  {
    id: 'Idea Support',
    label: 'Submit Concept / Idea Support',
    badge: 'Founders',
    icon: 'idea',
    description: 'Pitch a platform concept for syndicated funding & dedicated studio engineering.',
    subField1: {
      label: 'Current Project Maturity',
      options: [
        'Concept / Whitepaper',
        'Technical Architecture Spec',
        'Working Functional Prototype',
        'Early Revenue & Traction',
      ],
      default: 'Concept / Whitepaper',
    },
    subField2: {
      label: 'Primary Partnership Requirement',
      options: [
        'Pre-Seed / Seed Capital',
        'Dedicated Engineering Studio',
        'Operator Mentorship & Advisory',
        'Customer Acquisition & GTM',
      ],
      default: 'Pre-Seed / Seed Capital',
    },
  },
  {
    id: 'Investment',
    label: 'Investor Syndicate Ingestion',
    badge: 'Investors',
    icon: 'capital',
    description: 'Co-invest alongside leading seed syndicates and vetted venture studios.',
    subField1: {
      label: 'Investor Profile & Ticket Size',
      options: [
        'Angel / Private Office ($10k - $50k)',
        'Syndicate Co-Lead ($50k - $250k)',
        'Institutional VC / Fund ($250k+)',
        'Strategic Ecosystem Allocator',
      ],
      default: 'Angel / Private Office ($10k - $50k)',
    },
    subField2: {
      label: 'Primary Sector Focus',
      options: [
        'AI & Autonomous SaaS',
        'HealthTech & Digital Health',
        'ClimateTech & Clean Energy',
        'FinTech & Global Settlement',
      ],
      default: 'AI & Autonomous SaaS',
    },
  },
  {
    id: 'Development',
    label: 'Studio & Engineering Network',
    badge: 'Studios',
    icon: 'code',
    description: 'Deploy engineering squads to build production platforms with funded founders.',
    subField1: {
      label: 'Studio Core Capability',
      options: [
        'Full-Stack Web & Mobile Engineering',
        'AI, LLM & Machine Learning Lab',
        'Cloud Infrastructure & DevOps',
        'Product Design System & UI/UX',
      ],
      default: 'Full-Stack Web & Mobile Engineering',
    },
    subField2: {
      label: 'Available Studio Capacity',
      options: [
        'Immediate Deployment (Within 2 Weeks)',
        'Dedicated Squad Pod (Next Quarter)',
        'Equity / Co-Founding Engineering',
        'Technical Due Diligence & Audit',
      ],
      default: 'Immediate Deployment (Within 2 Weeks)',
    },
  },
  {
    id: 'Mentorship',
    label: 'Sector Advisory & Executive Mentorship',
    badge: 'Mentors',
    icon: 'mentor',
    description: 'Advise venture founders through technical hurdles, regulatory rails, and scaling.',
    subField1: {
      label: 'Domain Advisory Expertise',
      options: [
        'Healthcare & Clinical Compliance',
        'Venture Scale & Seed Fundraising',
        'Enterprise AI & Architecture',
        'Regulatory & FinTech Operations',
      ],
      default: 'Healthcare & Clinical Compliance',
    },
    subField2: {
      label: 'Involvement Model',
      options: [
        'Strategic Advisory Board',
        'Hands-on Weekly Founder Mentorship',
        'Commercial Introductions & BD',
        'Angel Advisor / Co-Investor',
      ],
      default: 'Strategic Advisory Board',
    },
  },
  {
    id: 'Marketing',
    label: 'Growth, Marketing & GTM',
    badge: 'Growth',
    icon: 'growth',
    description: 'Accelerate user acquisition, corporate pilots, and international market launch.',
    subField1: {
      label: 'Growth Focus Area',
      options: [
        'B2B Enterprise Pipeline & Sales',
        'Product-Led Growth (PLG) & Virality',
        'Founder PR & Brand Positioning',
        'Global Cross-Border Expansion',
      ],
      default: 'B2B Enterprise Pipeline & Sales',
    },
    subField2: {
      label: 'Target Geography',
      options: [
        'North America (US & Canada)',
        'Europe & UK',
        'Asia-Pacific & Emerging Markets',
        'Global Multi-Region',
      ],
      default: 'North America (US & Canada)',
    },
  },
  {
    id: 'Other',
    label: 'General Inquiry & Ecosystem Desk',
    badge: 'General',
    icon: 'other',
    description: 'Press inquiries, institutional partnerships, and bespoke venture questions.',
    subField1: {
      label: 'Inquiry Nature',
      options: [
        'Press, Media & Speaking Request',
        'Institutional Ecosystem Partnership',
        'Careers & Studio Joining',
        'General Question / Feedback',
      ],
      default: 'Press, Media & Speaking Request',
    },
    subField2: {
      label: 'Estimated Timeline',
      options: [
        'Urgent (Within 48 Hours)',
        'This Month',
        'Quarterly / Future Planning',
        'Exploratory',
      ],
      default: 'Urgent (Within 48 Hours)',
    },
  },
];

interface SmartDropdownOption {
  value: string;
  label: string;
  badge?: string;
  icon?: string;
  subtext?: string;
}

interface SmartDropdownProps {
  label: string;
  value: string;
  options: SmartDropdownOption[];
  onChange: (value: string) => void;
  renderCustomIcon?: (icon: string, isSelected: boolean) => React.ReactNode;
  ariaLabel?: string;
}

const SmartDropdown: React.FC<SmartDropdownProps> = ({
  label,
  value,
  options,
  onChange,
  renderCustomIcon,
  ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="smart-dropdown-wrapper" ref={dropdownRef}>
      <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>
        {label}
      </label>
      <button
        type="button"
        className={`smart-dropdown-trigger ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel || label}
      >
        <div className="trigger-content">
          {selectedOption?.icon && renderCustomIcon && (
            <span className="trigger-icon">
              {renderCustomIcon(selectedOption.icon, true)}
            </span>
          )}
          <div className="trigger-text-group">
            <span className="trigger-title">{selectedOption?.label || value}</span>
            {selectedOption?.subtext && (
              <span className="trigger-subtext">{selectedOption.subtext}</span>
            )}
          </div>
          {selectedOption?.badge && (
            <span className="trigger-badge">{selectedOption.badge}</span>
          )}
        </div>
        <svg
          className="trigger-chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="smart-dropdown-menu" role="listbox">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                type="button"
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                className={`smart-dropdown-item ${isSelected ? 'is-selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
              >
                <div className="item-content">
                  {opt.icon && renderCustomIcon && (
                    <span className="item-icon">
                      {renderCustomIcon(opt.icon, isSelected)}
                    </span>
                  )}
                  <div className="item-text-group">
                    <span className="item-title">{opt.label}</span>
                    {opt.subtext && (
                      <span className="item-subtext">{opt.subtext}</span>
                    )}
                  </div>
                  {opt.badge && (
                    <span className="trigger-badge" style={{ marginLeft: 'auto' }}>
                      {opt.badge}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <svg
                    className="item-check"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const ContactForm: React.FC<ContactFormProps> = ({
  initialCategory = 'Idea Support',
  onSuccessSubmit,
}) => {
  const initialConfig =
    INQUIRY_CATEGORIES.find((c) => c.id.toLowerCase() === initialCategory.toLowerCase()) ||
    INQUIRY_CATEGORIES[0];

  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    category: initialConfig.id,
    conceptStage: initialConfig.subField1.default,
    primaryNeed: initialConfig.subField2.default,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialCategory) {
      const matched =
        INQUIRY_CATEGORIES.find((c) => c.id.toLowerCase() === initialCategory.toLowerCase()) ||
        INQUIRY_CATEGORIES.find((c) => c.label.toLowerCase().includes(initialCategory.toLowerCase())) ||
        INQUIRY_CATEGORIES[0];

      setFormData((prev) => ({
        ...prev,
        category: matched.id,
        conceptStage: matched.subField1.default,
        primaryNeed: matched.subField2.default,
      }));
    }
  }, [initialCategory]);

  const activeCategoryConfig =
    INQUIRY_CATEGORIES.find((c) => c.id === formData.category) ||
    INQUIRY_CATEGORIES[0];

  const handleCategorySelect = (selectedId: string) => {
    const matched = INQUIRY_CATEGORIES.find((c) => c.id === selectedId) || INQUIRY_CATEGORIES[0];
    setFormData((prev) => ({
      ...prev,
      category: matched.id,
      conceptStage: matched.subField1.default,
      primaryNeed: matched.subField2.default,
    }));
  };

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

    const stageNote = formData.conceptStage
      ? `${activeCategoryConfig.subField1.label}: ${formData.conceptStage}\n${activeCategoryConfig.subField2.label}: ${formData.primaryNeed}\n`
      : '';

    const waText = encodeURIComponent(
      `*NEW INQUIRY — FUND THE IDEA*\nName: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nInquiry Category: ${activeCategoryConfig.label}\n${stageNote}Details:\n${leadData.message}`
    );
    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;

    const emailSubj = encodeURIComponent(`Inquiry: [${leadData.category}] ${leadData.name}`);
    const emailBody = encodeURIComponent(
      `Full Name: ${leadData.name}\nPhone: ${leadData.phone}\nEmail: ${leadData.email}\nCategory: ${activeCategoryConfig.label}\n${stageNote}\nOverview:\n${leadData.message}\n`
    );
    const mailtoUrl = `mailto:${SITE_CONFIG.adminEmail}?subject=${emailSubj}&body=${emailBody}`;

    onSuccessSubmit(leadData, waUrl, mailtoUrl);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: initialConfig.id,
      conceptStage: initialConfig.subField1.default,
      primaryNeed: initialConfig.subField2.default,
      message: '',
    });
    setErrors({});
  };

  return (
    <form id="contactForm" noValidate onSubmit={handleSubmit}>
      {/* 1. Master Category Dropdown */}
      <div style={{ marginBottom: '16px' }}>
        <SmartDropdown
          label="Select Inquiry Type"
          value={formData.category}
          options={INQUIRY_CATEGORIES.map((cat) => ({
            value: cat.id,
            label: cat.label,
            badge: cat.badge,
            icon: cat.icon,
            subtext: cat.description,
          }))}
          onChange={handleCategorySelect}
          renderCustomIcon={renderIcon}
          ariaLabel="Select Inquiry Type"
        />
      </div>

      {/* 2. Contextual 2-Column Aligned Sub-Dropdowns */}
      <div className="smart-dropdown-subgrid">
        <SmartDropdown
          label={activeCategoryConfig.subField1.label}
          value={formData.conceptStage || activeCategoryConfig.subField1.default}
          options={activeCategoryConfig.subField1.options.map((opt) => ({
            value: opt,
            label: opt,
          }))}
          onChange={(val) => setFormData((prev) => ({ ...prev, conceptStage: val }))}
          ariaLabel={activeCategoryConfig.subField1.label}
        />

        <SmartDropdown
          label={activeCategoryConfig.subField2.label}
          value={formData.primaryNeed || activeCategoryConfig.subField2.default}
          options={activeCategoryConfig.subField2.options.map((opt) => ({
            value: opt,
            label: opt,
          }))}
          onChange={(val) => setFormData((prev) => ({ ...prev, primaryNeed: val }))}
          ariaLabel={activeCategoryConfig.subField2.label}
        />
      </div>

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
