import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = {
  title: 'Contact Us — Fund The Idea',
  description:
    'Discuss an idea, startup proposal, or venture partnership with Fund The Idea managing partners under strict confidentiality.',
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: '80px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading contact form...
        </div>
      }
    >
      <ContactView />
    </Suspense>
  );
}
