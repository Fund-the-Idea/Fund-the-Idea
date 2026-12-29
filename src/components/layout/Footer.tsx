'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/data/config';
import MarkerWordmarkFooter, { type MarkerColumn } from '@/components/ui/marker-wordmark-footer';

const FOOTER_COLUMNS: MarkerColumn[] = [
  {
    title: 'Navigation',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'What We Provide', href: '/services' },
      { label: 'How It Works', href: '/process' },
      { label: 'Our Partners', href: '/partners' },
      { label: 'Our Projects', href: '/projects' },
    ],
  },
  {
    title: 'Capabilities',
    links: [
      { label: 'Funding & Investment', href: '/services' },
      { label: 'Software & App Dev', href: '/services' },
      { label: 'AI & Machine Learning', href: '/services' },
      { label: 'Mentorship Network', href: '/services' },
      { label: 'Growth & GTM Strategy', href: '/services' },
      { label: 'Legal & IP Structuring', href: '/services' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Submit an Idea', href: '/contact?type=idea' },
      { label: 'WhatsApp Admin', href: SITE_CONFIG.links.whatsapp },
      { label: 'Partner Inquiries', href: '/contact?type=partner' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-and-conditions' },
    ],
  },
];

export const Footer: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <MarkerWordmarkFooter
      columns={FOOTER_COLUMNS}
      email={SITE_CONFIG.adminEmail}
      owner={SITE_CONFIG.name}
      year={new Date().getFullYear()}
      availability={`Admin Desk: ${SITE_CONFIG.displayPhone}`}
      height="680px"
    />
  );
};
