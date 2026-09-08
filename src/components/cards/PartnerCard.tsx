'use client';

import React from 'react';
import { Partner } from '@/types';

interface PartnerCardProps {
  partner: Partner;
  onSelect: (partner: Partner) => void;
}

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner, onSelect }) => {
  return (
    <div
      className="partner-entry"
      tabIndex={0}
      role="button"
      aria-label={`View ${partner.name} details`}
      onClick={() => onSelect(partner)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(partner);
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
  );
};
