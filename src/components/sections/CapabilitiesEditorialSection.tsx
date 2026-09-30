'use client';

import React from 'react';
import { SERVICES } from '@/data/content';
import { CapabilitiesAtmosphere } from '@/components/ui/CapabilitiesAtmosphere';
import { CapabilityChapterItem } from '@/components/cards/CapabilityChapterItem';

export const CapabilitiesEditorialSection: React.FC = () => {
  return (
    <section className="capabilities-editorial-section" id="capabilities">
      {/* Background Animated Kinetic Grid & Atmosphere */}
      <CapabilitiesAtmosphere />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="capabilities-chapters-stack">
          {SERVICES.map((service, index) => (
            <CapabilityChapterItem
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
