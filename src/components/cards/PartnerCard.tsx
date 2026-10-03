'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Partner } from '@/types';

interface PartnerCardProps {
  partner: Partner;
  onSelect: (partner: Partner) => void;
}

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isHoverActive, setIsHoverActive] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsHoverActive(true);

    const targetEl = cardRef.current;
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7.0;
    const rotateY = ((x - centerX) / centerX) * 7.0;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`,
      transition: 'transform 0.08s ease-out',
    });

    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.28,
    });
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }

    leaveTimerRef.current = setTimeout(() => {
      setTiltStyle({
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      });
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
      setIsHoverActive(false);
      leaveTimerRef.current = null;
    }, 1800);
  };

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setImgError(false);
  }, [partner.logoUrl]);

  const logoSrc = partner.logoUrl || '/images/partners/rivomind.jpg';

  const capabilities = [
    'Next.js & React',
    'Custom AI & LLMs',
    'Cloud & DevOps',
    'Rapid MVPs',
  ];

  return (
    <div
      ref={cardRef}
      className={`flagship-partner-card card-3d-interactive ${isHoverActive ? 'is-animating' : ''}`}
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      role="button"
      aria-label={`View ${partner.name} details`}
      onClick={() => onSelect(partner)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(partner);
        }
      }}
    >
      {/* 3D Kinetic Electric Border Beam */}
      <div className="card-3d-border-beam" aria-hidden="true" />

      {/* Dynamic Specular Light Glare */}
      <div
        className="card-3d-glare"
        style={{
          background: `radial-gradient(circle 380px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.25), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />

      <div className="flagship-partner-inner">
        {/* Media & Animated Logo Showcase Frame */}
        <div className="flagship-partner-media-col">
          <div className="flagship-logo-display-frame">
            <div className="flagship-logo-ambient-aura" aria-hidden="true" />
            <div className="flagship-logo-orbit-ring" aria-hidden="true" />

            {!imgError ? (
              <img
                src={logoSrc}
                alt={`${partner.name} logo`}
                className="flagship-logo-img"
                width={76}
                height={76}
                loading="eager"
                decoding="async"
                onError={(e) => {
                  if (typeof window !== 'undefined' && e.currentTarget.src !== window.location.origin + '/images/partners/rivomind.jpg') {
                    e.currentTarget.src = '/images/partners/rivomind.jpg';
                  } else {
                    setImgError(true);
                  }
                }}
              />
            ) : (
              <div className="flagship-logo-fallback">
                <span className="fallback-symbol">R</span>
              </div>
            )}
          </div>
        </div>

        {/* Narrative, Capabilities & Actions */}
        <div className="flagship-partner-content-col">
          <div className="flagship-partner-eyebrow">
            <span>FEATURED TECH STUDIO</span>
            <span className="eyebrow-divider">&middot;</span>
            <span>{partner.tag || 'AI & Full-Stack Lab'}</span>
          </div>

          <h2 className="flagship-partner-name">{partner.name}</h2>

          <p className="flagship-partner-lead">
            {partner.shortDesc ||
              'Next-gen software engineering and product studio building scalable web apps, mobile platforms, and AI/ML systems with a demo-first approach.'}
          </p>

          {/* Capabilities Badges */}
          <div className="flagship-capability-tags">
            {capabilities.map((tag) => (
              <span key={tag} className="flagship-tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Compact Value Highlights */}
          <div className="flagship-highlights-strip">
            <div className="flagship-highlight-pill">
              <span className="highlight-icon"></span>
              <span>5-Day Technical Scoping</span>
            </div>
            <div className="flagship-highlight-pill">
              <span className="highlight-icon"></span>
              <span>100% Founder IP Ownership</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flagship-partner-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(partner);
              }}
            >
              Explore Studio Profile &rarr;
            </button>
            <a
              href="/contact?type=partner"
              className="text-link"
              onClick={(e) => e.stopPropagation()}
            >
              Collaborate &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
