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
        background: 'var(--bg-surface)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Atmospheric Aura & Grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(15, 82, 186, 0.06) 1px, transparent 0)',
          backgroundSize: '32px 32px',
          maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-5%',
          width: '520px',
          height: '520px',
          maxWidth: '100vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />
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
