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
      className="page-header-wrap"
      style={{
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-canvas)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div style={{ maxWidth: '860px' }}>
          {indexTag && <SectionIndex>{indexTag}</SectionIndex>}
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 5vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginTop: '8px',
              marginBottom: '14px',
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 'clamp(0.9375rem, 2vw, 1.1875rem)',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              marginBottom: actions ? '24px' : '0',
            }}
          >
            {description}
          </p>
          {actions && <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>{actions}</div>}
        </div>
      </div>
    </div>
  );
};
