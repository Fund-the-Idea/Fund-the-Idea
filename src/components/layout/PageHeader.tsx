import React from 'react';
import { SectionIndex } from '@/components/ui/SectionIndex';

interface PageHeaderProps {
  indexTag?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  indexTag,
  title,
  description,
  actions,
}) => {
  return (
    <div
      style={{
        padding: '72px 0 48px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
      }}
    >
      <div className="container">
        <div style={{ maxWidth: '860px' }}>
          {indexTag && <SectionIndex>{indexTag}</SectionIndex>}
          <h1
            style={{
              fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginTop: '8px',
              marginBottom: '16px',
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: '1.1875rem',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              marginBottom: actions ? '28px' : '0',
            }}
          >
            {description}
          </p>
          {actions && <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>{actions}</div>}
        </div>
      </div>
    </div>
  );
};
