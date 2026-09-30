'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Partner } from '@/types';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { PartnerModal } from '@/components/modals/PartnerModal';

interface FeaturedPartnersSectionProps {
  partners: Partner[];
}

export const FeaturedPartnersSection: React.FC<FeaturedPartnersSectionProps> = ({ partners }) => {
  const router = useRouter();
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <section className="section-partners">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          <div>
            <SectionIndex>PARTNERS</SectionIndex>
            <h2 className="section-heading">Our partners</h2>
            <p className="section-subheading">
              The venture funds, engineering studios, and advisory networks we work with.
            </p>
          </div>
          <Link href="/partners" className="btn btn-secondary btn-sm">
            Browse All Partners &rarr;
          </Link>
        </div>

        <div className={`partners-directory-grid ${partners.length === 1 ? 'is-single' : ''}`}>
          {partners.map((partner) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              onSelect={(p) => setSelectedPartner(p)}
            />
          ))}
        </div>
      </div>

      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </section>
  );
};
