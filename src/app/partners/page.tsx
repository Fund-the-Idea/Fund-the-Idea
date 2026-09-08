'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Partner } from '@/types';
import { PARTNERS } from '@/data/content';
import { PageHeader } from '@/components/layout/PageHeader';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { PartnerModal } from '@/components/modals/PartnerModal';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { Button } from '@/components/ui/Button';

const CATEGORIES = [
  'All',
  'Venture Capital',
  'Tech & AI Lab',
  'Product Studio',
  'Growth Agency',
  'Legal & Mentorship',
];

export default function PartnersPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const filteredPartners = useMemo(() => {
    if (activeCategory === 'All') return PARTNERS;
    return PARTNERS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      <PageHeader
        indexTag="04 / PARTNERS"
        title="Our partner ecosystem"
        description="The vetted institutional funds, artificial intelligence labs, product engineering studios, and legal networks collaborating with Fund The Idea."
        actions={
          <Link href="/contact?type=partner" className="btn btn-secondary btn-sm">
            Partner With Us &rarr;
          </Link>
        }
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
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

          <div className="partners-directory-grid">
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
        </div>
      </section>

      {/* Interactive Modal */}
      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />

      <PreFooterCTA
        title="Represent a fund, studio, or advisory practice?"
        description="We are continuously vetting specialized engineering studios and seed syndicates to join our venture allocation network."
        primaryBtnText="Apply as a Partner"
        primaryBtnHref="/contact?type=partner"
        secondaryBtnText="Submit an Idea"
        secondaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
