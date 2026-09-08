import React from 'react';
import { SITE_CONFIG } from '@/data/config';

export const WhatsAppFab: React.FC = () => {
  return (
    <a
      href={SITE_CONFIG.links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      id="whatsappFab"
      aria-label="Direct WhatsApp chat with Fund The Idea admin"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.44 19.65L5.27 16.61L5.09 16.31C4.26 15 3.81 13.48 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
      </svg>
      <span>WhatsApp Desk</span>
    </a>
  );
};
