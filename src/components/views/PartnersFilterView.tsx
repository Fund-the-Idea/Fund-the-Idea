'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Partner } from '@/types';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { PartnerModal } from '@/components/modals/PartnerModal';

const CATEGORIES = [
  'All',
  'Venture Capital',
  'Tech & AI Lab',
  'Product Studio',
  'Growth Agency',
  'Legal & Mentorship',
];

interface PartnersFilterViewProps {
  initialPartners: Partner[];
}

export const PartnersFilterView: React.FC<PartnersFilterViewProps> = ({ initialPartners }) => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const availableCategories = useMemo(() => {
    const cats = new Set(initialPartners.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, [initialPartners]);

  const filteredPartners = useMemo(() => {
    if (activeCategory === 'All') return initialPartners;
    return initialPartners.filter((p) => p.category === activeCategory);
  }, [activeCategory, initialPartners]);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      <div className="category-filter-nav" id="partnerFilterNav">
        {availableCategories.map((cat) => (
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

      <div className={`partners-directory-grid ${filteredPartners.length === 1 ? 'is-single' : ''}`}>
        {filteredPartners.length === 0 ? (
          <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)', padding: '24px 0' }}>
            No partners found in this category.
          </p>
        ) : (
          filteredPartners.map((partner) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              onSelect={(p) => setSelectedPartner(p)}
            />
          ))
        )}
      </div>

      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </>
  );
};
