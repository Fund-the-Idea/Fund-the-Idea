'use client';

import React from 'react';

export const BackgroundAtmosphere: React.FC = () => {
  return (
    <div className="bg-atmosphere" aria-hidden="true" style={{ pointerEvents: 'none' }}>
      <div className="bg-spotlight" style={{ pointerEvents: 'none' }} />
      <div className="bg-grid-mesh" style={{ pointerEvents: 'none' }} />
      <div className="bg-dots-mesh" style={{ pointerEvents: 'none' }} />
      <div className="bg-aurora-orb orb-1" style={{ pointerEvents: 'none' }} />
      <div className="bg-aurora-orb orb-2" style={{ pointerEvents: 'none' }} />
    </div>
  );
};
