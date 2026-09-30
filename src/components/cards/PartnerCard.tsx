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

    const rotateX = ((y - centerY) / centerY) * -9.5;
    const rotateY = ((x - centerX) / centerX) * 9.5;

    setTiltStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`,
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
        transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      });
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
      setIsHoverActive(false);
      leaveTimerRef.current = null;
    }, 2500);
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
    'Cloud Infrastructure',
    'Enterprise Web Apps',
    'Native Mobile Apps',
    'Milestone Sprints',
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
          background: `radial-gradient(circle 440px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.28), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />

      <div className="flagship-partner-inner">
        {/* Left Column: Media & Animated Logo Showcase Frame */}
        <div className="flagship-partner-media-col">
          <div className="flagship-logo-display-frame">
            <div className="flagship-logo-ambient-aura" aria-hidden="true" />
            <div className="flagship-logo-orbit-ring" aria-hidden="true" />

            {!imgError ? (
              <img
                src={logoSrc}
                alt={`${partner.name} logo`}
                className="flagship-logo-img"
                width={140}
                height={140}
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

        {/* Right Column: Narrative, Capabilities & Actions */}
        <div className="flagship-partner-content-col">
          <div className="flagship-partner-eyebrow">
            <span>PRIMARY TECHNOLOGY LAB</span>
            <span className="eyebrow-divider">&middot;</span>
            <span>{partner.tag || 'Next-Gen Software & AI Studio'}</span>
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

          {/* Key Value Propositions */}
          <div className="flagship-features-grid">
            <div className="flagship-feature-item">
              <span className="feature-icon"></span>
              <div>
                <strong>5-Day Technical Scoping</strong>
                <span>Architecture feasibility and sprint roadmap scoping</span>
              </div>
            </div>
            <div className="flagship-feature-item">
              <span className="feature-icon"></span>
              <div>
                <strong>100% Founder IP Ownership</strong>
                <span>Direct code commits, mutual NDA, and zero hidden warrants</span>
              </div>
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
              Explore Partner Profile &rarr;
            </button>
            <a
              href="/contact?type=partner"
              className="text-link"
              onClick={(e) => e.stopPropagation()}
            >
              Partner Collaboration &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
