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
        padding: '76px 0 52px',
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
