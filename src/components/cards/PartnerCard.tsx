'use client';

import React, { useRef, useState } from 'react';
import { Partner } from '@/types';

interface PartnerCardProps {
  partner: Partner;
  onSelect: (partner: Partner) => void;
}

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -11.5;
    const rotateY = ((x - centerX) / centerX) * 11.5;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`,
      transition: 'transform 0.08s ease-out',
    });

    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className="partner-entry card-3d-interactive"
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
      <div className="card-3d-border-beam" aria-hidden="true" />
      <div
        className="card-3d-glare"
        style={{
          background: `radial-gradient(circle 320px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.22), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />

      <div style={{ position: 'relative', zIndex: 3 }}>
        <h3>{partner.name}</h3>
        <span className="partner-category-label">
          {partner.category} &middot; {partner.tag}
        </span>
        <p className="partner-entry-desc">{partner.shortDesc}</p>
      </div>
      <div style={{ position: 'relative', zIndex: 3 }}>
        <span className="text-link">Partner Profile &rarr;</span>
      </div>
    </div>
  );
};
