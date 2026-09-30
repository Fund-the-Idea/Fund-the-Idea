'use client';

import React, { useRef, useState } from 'react';

interface ProcessMediaCardProps {
  step: number;
  stageNumber: string;
  badge: string;
  metric: string;
  image: string;
  imageFallback: string;
  imageAlt: string;
}

export const ProcessMediaCard: React.FC<ProcessMediaCardProps> = ({
  step,
  stageNumber,
  badge,
  metric,
  image,
  imageFallback,
  imageAlt,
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

  const [currentSrc, setCurrentSrc] = useState(image);
  const [hasError, setHasError] = useState(false);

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

    const rotateX = ((y - centerY) / centerY) * -8.5;
    const rotateY = ((x - centerX) / centerX) * 8.5;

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

  return (
    <div
      ref={cardRef}
      className={`process-media-card card-3d-interactive ${isHoverActive ? 'is-animating' : ''}`}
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
          background: `radial-gradient(circle 360px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.22), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />



      {/* Visual Image with Fallback Protection */}
      {hasError ? (
        <div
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
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>{stageNumber}</span>
          </div>
          <span style={{ color: '#FFFFFF', fontSize: '1.125rem', fontWeight: 700, marginBottom: '6px' }}>
            {badge}
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>{metric}</span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={imageAlt}
          className="process-media-img"
          loading="lazy"
          decoding="async"
          onError={() => {
            if (currentSrc !== imageFallback) {
              setCurrentSrc(imageFallback);
            } else {
              setHasError(true);
            }
          }}
        />
      )}
    </div>
  );
};
