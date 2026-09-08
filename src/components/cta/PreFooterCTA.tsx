import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface PreFooterCTAProps {
  title?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
}

export const PreFooterCTA: React.FC<PreFooterCTAProps> = ({
  title = 'Ready to discuss your idea or join our network?',
  description = 'Whether you are an idea creator seeking funding and engineering, or an investor/studio looking to collaborate, our managing desk reviews inquiries within 5 business days under strict NDA.',
  primaryBtnText = 'Submit an Idea',
  primaryBtnHref = '/contact?type=idea',
  secondaryBtnText = 'Investor & Partner Inquiries',
  secondaryBtnHref = '/contact?type=partner',
}) => {
  return (
    <section
      style={{
        padding: '80px 0',
        background: 'var(--bg-canvas)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              marginBottom: '16px',
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              marginBottom: '32px',
            }}
          >
            {description}
          </p>
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link href={primaryBtnHref} className="btn btn-primary">
              {primaryBtnText}
            </Link>
            <Link href={secondaryBtnHref} className="btn btn-secondary">
              {secondaryBtnText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
