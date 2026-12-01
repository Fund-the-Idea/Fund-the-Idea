'use client';

import React, { useState, useMemo } from 'react';
import { SERVICES } from '@/data/content';
import { WarpCarousel, type WarpCard } from '@/components/ui/warp-carousel';

const CARD_PALETTES: Array<{ mesh: string[]; glow: string; accent: string }> = [
  {
    mesh: ['#081233', '#0C1B48', '#143375', '#255CA8', '#62A7EA', '#0C1B48'],
    glow: '#62A7EA',
    accent: '#F2EA1E',
  },
  {
    mesh: ['#0C1B48', '#122A6B', '#1E468E', '#4C8BD1', '#62A7EA', '#081233'],
    glow: '#62A7EA',
    accent: '#F2EA1E',
  },
  {
    mesh: ['#07102E', '#0C1B48', '#173A7A', '#3B78C4', '#62A7EA', '#0E245C'],
    glow: '#62A7EA',
    accent: '#F2EA1E',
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
          titleColor: '#F2EA1E',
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
