'use client';

import React, { useEffect, useState } from 'react';
import FluidFieldBackground from '@/components/ui/fluid-field';

export const BackgroundAtmosphere: React.FC = () => {
  const [isFluid, setIsFluid] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsFluid(document.documentElement.getAttribute('data-bg') === '21st');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-bg'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-atmosphere" aria-hidden="true" style={{ pointerEvents: 'none' }}>
      <div className="bg-spotlight" style={{ pointerEvents: 'none' }} />
      <div className="bg-grid-mesh" style={{ pointerEvents: 'none' }} />
      <div className="bg-dots-mesh" style={{ pointerEvents: 'none' }} />
      <div className="bg-aurora-orb orb-1" style={{ pointerEvents: 'none' }} />
      <div className="bg-aurora-orb orb-2" style={{ pointerEvents: 'none' }} />
      {isFluid && (
        <div className="bg-fluid-field" style={{ pointerEvents: 'none' }}>
          <FluidFieldBackground style={{ pointerEvents: 'none' }} />
        </div>
      )}
    </div>
  );
};
