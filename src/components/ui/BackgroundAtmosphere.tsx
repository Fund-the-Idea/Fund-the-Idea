'use client';

import React from 'react';

export const BackgroundAtmosphere: React.FC = () => {
  return (
    <div className="bg-atmosphere" aria-hidden="true">
      <div className="bg-spotlight" />
      <div className="bg-grid-mesh" />
      <div className="bg-dots-mesh" />
      <div className="bg-aurora-orb orb-1" />
      <div className="bg-aurora-orb orb-2" />
    </div>
  );
};
