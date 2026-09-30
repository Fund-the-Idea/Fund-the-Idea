'use client';

import React, { useRef, useState } from 'react';

interface CapabilityMediaCardProps {
  id: string;
  name: string;
  image: string;
  imageAlt?: string;
  index: number;
}

const CAPABILITY_BADGES: Record<string, { badge: string; metric: string }> = {
  funding: {
    badge: '01 / CAPITAL ALLOCATION',
    metric: 'SAFE & Cap Table Structuring',
  },
  mentorship: {
    badge: '02 / OPERATOR ADVISORY',
    metric: 'Bi-Weekly Partner Sprints',
  },
  development: {
    badge: '03 / PRODUCTION STUDIO',
    metric: 'Web, Mobile & Cloud CI/CD',
  },
  'ai-ml': {
    badge: '04 / NEURAL SYSTEMS',
    metric: 'Multi-Agent & RAG Pipelines',
  },
  marketing: {
    badge: '05 / GTM ACCELERATOR',
    metric: 'Full-Funnel CAC/LTV Playbook',
  },
  legal: {
    badge: '06 / VENTURE GOVERNANCE',
    metric: 'Delaware C-Corp & Post-Money SAFE',
  },
};

export const CapabilityMediaCard: React.FC<CapabilityMediaCardProps> = ({
  id,
  name,
  image,
  imageAlt,
  index,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isHoverActive, setIsHoverActive] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  const meta = CAPABILITY_BADGES[id] || {
    badge: `0${index + 1} / CAPABILITY`,
    metric: 'Institutional Verification',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsHoverActive(true);

    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9.5;
    const rotateY = ((x - centerX) / centerX) * 9.5;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`,
      transition: 'transform 0.08s ease-out',
    });

    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35,
    });
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }

    // 2.5s latency: keep 3D tilt, glare, and active animation for 2.5 seconds after cursor leaves
    leaveTimerRef.current = setTimeout(() => {
      setTiltStyle({
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      });
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
      setIsHoverActive(false);
      leaveTimerRef.current = null;
    }, 2500);
  };

  React.useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const [currentSrc, setCurrentSrc] = useState(image);
  const [hasError, setHasError] = useState(false);

  React.useEffect(() => {
    setCurrentSrc(image);
    setHasError(false);
  }, [image]);

  return (
    <div
      ref={cardRef}
      className={`capability-image-frame card-3d-interactive ${isHoverActive ? 'is-animating' : ''}`}
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Kinetic Electric Border Beam */}
      <div className="card-3d-border-beam" aria-hidden="true" />

      {/* Specular Light Glare */}
      <div
        className="card-3d-glare"
        style={{
          background: `radial-gradient(circle 360px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.25), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />


      {/* Visual Image with Fallback Protection */}
      {hasError ? (
        <div
          className="capability-fallback-visual"
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #070B14 0%, #111A2E 50%, #0A1122 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2.5rem',
            textAlign: 'center',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <span style={{ color: '#FFFFFF', fontSize: '1.125rem', fontWeight: 700, marginBottom: '6px' }}>
            {name}
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', maxWidth: '280px' }}>
            {meta.metric}
          </span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={imageAlt || `${name} capability visual`}
          className="capability-image"
          loading="eager"
          decoding="async"
          onError={() => {
            if (currentSrc.includes('?')) {
              setCurrentSrc(currentSrc.split('?')[0]);
            } else {
              setHasError(true);
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}
    </div>
  );
};
