'use client';

import React, { useState, useMemo } from 'react';
import { Partner } from '@/types';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { Button } from '@/components/ui/Button';

interface PartnersSectionProps {
  initialPartners?: Partner[];
  onOpenPartnerModal: (partner: Partner) => void;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = [
  'All',
  'Venture Capital',
  'Tech & AI Lab',
  'Product Studio',
  'Growth Agency',
  'Legal & Mentorship',
];

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  initialPartners = [],
  onOpenPartnerModal,
  onSelectCategory,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPartners = useMemo(() => {
    if (activeCategory === 'All') return initialPartners;
    return initialPartners.filter((p) => p.category === activeCategory);
  }, [activeCategory, initialPartners]);

  const handlePartnerInquiryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelectCategory('Partnership');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-partners" id="partners">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          <div>
            <SectionIndex>PARTNERS</SectionIndex>
            <h2 className="section-heading">Our partners</h2>
            <p className="section-subheading">
              The venture funds, engineering studios, and advisory networks we work with.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={handlePartnerInquiryClick}>
            Partner Inquiries
          </Button>
        </div>

        <div className="category-filter-nav" id="partnerFilterNav">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'All'
                ? 'All Partners'
                : cat === 'Tech & AI Lab'
                ? 'Tech & AI Labs'
                : cat === 'Product Studio'
                ? 'Product Studios'
                : cat === 'Growth Agency'
                ? 'Growth Agencies'
                : cat}
            </button>
          ))}
        </div>

        <div className="partners-directory-grid" id="partnersContainer">
          {filteredPartners.length === 0 ? (
            <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)', padding: '24px 0' }}>
              No partners found in this category.
            </p>
          ) : (
            filteredPartners.map((partner) => (
              <div
                key={partner.id}
                className="partner-entry"
                tabIndex={0}
                role="button"
                aria-label={`View ${partner.name} details`}
                onClick={() => onOpenPartnerModal(partner)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenPartnerModal(partner);
                  }
                }}
              >
                <div>
                  <h3>{partner.name}</h3>
                  <span className="partner-category-label">
                    {partner.category} &middot; {partner.tag}
                  </span>
                  <p className="partner-entry-desc">{partner.shortDesc}</p>
                </div>
                <div>
                  <span className="text-link">Partner Profile &rarr;</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
