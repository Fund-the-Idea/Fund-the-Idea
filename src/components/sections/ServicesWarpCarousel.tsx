'use client';

import React, { useState, useMemo } from 'react';
import { SERVICES } from '@/data/content';
import { WarpCarousel, type WarpCard } from '@/components/ui/warp-carousel';

const CARD_PALETTES: Array<{ mesh: string[]; glow: string; accent: string }> = [
  {
    mesh: ['#141414', '#241614', '#4a1f1a', '#8c3227', '#d24b3e', '#141414'],
    glow: '#d24b3e',
    accent: '#fd9d82',
  },
  {
    mesh: ['#171312', '#2b1b18', '#54261f', '#9e382d', '#b93f33', '#171312'],
    glow: '#b93f33',
    accent: '#fd9d82',
  },
  {
    mesh: ['#141414', '#21191a', '#3d2224', '#7a3335', '#d24b3e', '#141414'],
    glow: '#d24b3e',
    accent: '#fcaf93',
  },
];

export const ServicesWarpCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SERVICES.length;

  const cards: WarpCard[] = useMemo(
    () =>
      SERVICES.map((service, idx) => {
        const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
        const words = service.name.split(' & ');
        const title = words.length > 1 ? `${words[0]} &\n${words.slice(1).join(' & ')}` : service.name;
        return {
          title,
          titleColor: '#f8f6f1',
          value: '',
          description: service.summary,
          footer: service.deliverables,
          mesh: palette.mesh,
          glow: palette.glow,
          accent: palette.accent,
        };
      }),
    []
  );

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div style={{ width: '100%' }}>
      <WarpCarousel
        cards={cards}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        step={1}
        interval={4.2}
        background="transparent"
        ariaLabel="What we coordinate services"
        style={{ width: '100%', height: 'clamp(480px, 64vh, 620px)', border: 'none', boxShadow: 'none' }}
      />

      <div className="container">
        <div className="warp-carousel-controls">
        <button
          type="button"
          className="warp-arrow-btn"
          onClick={goPrev}
          aria-label="Previous service"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="warp-dots" role="tablist" aria-label="Select service">
          {SERVICES.map((service, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View ${service.name}`}
                className={`warp-dot ${active ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="warp-arrow-btn"
          onClick={goNext}
          aria-label="Next service"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
      </div>
    </div>
  );
};
