'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
  reverse?: boolean;
}

const PROJECT_CATEGORY_ASSETS: Record<string, { image: string; metric: { value: string; label: string } }> = {
  'AI & SaaS': { image: '/images/projects/omniflow.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'HealthTech': { image: '/images/projects/pulsesync.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'ClimateTech': { image: '/images/projects/verdegrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'FinTech': { image: '/images/projects/kitepay.svg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

const PROJECT_FALLBACK_IMAGES: Record<string, { image: string; metric?: { value: string; label: string } }> = {
  'omniflow-ai': { image: '/images/projects/omniflow.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'neuropulse-ai': { image: '/images/projects/omniflow.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'pulsesync-health': { image: '/images/projects/pulsesync.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'auraflow-health': { image: '/images/projects/pulsesync.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'verdegrid-analytics': { image: '/images/projects/verdegrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'verdantgrid': { image: '/images/projects/verdegrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'kitepay-settlement': { image: '/images/projects/kitepay.svg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
  'paybridge-global': { image: '/images/projects/kitepay.svg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index, reverse }) => {
  const rowRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dockTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Zigzag layout:
  // First project (index 0): Image on Right, Content on Left (layout-image-right)
  // Second project (index 1): Image on Left, Content on Right (layout-image-left)
  // Third project (index 2): Image on Right, Content on Left (layout-image-right)
  // Fourth project (index 3): Image on Left, Content on Right (layout-image-left)
  const isImageRight = reverse !== undefined ? !reverse : (index !== undefined ? index % 2 === 0 : true);
  const layoutClass = isImageRight ? 'layout-image-right' : 'layout-image-left';

  // Scroll choreography stage: 'idle' (below fold) -> 'centered' (hero pop-up) -> 'docked' (docked to its zigzag side)
  const [animationStage, setAnimationStage] = useState<'idle' | 'centered' | 'docked'>('idle');
  const [isHoverActive, setIsHoverActive] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  // Choreographed scroll observation
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimationStage('docked');
      return;
    }

    const evaluateStage = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      // When the card is completely below viewport
      if (rect.top > vh * 0.94) {
        setAnimationStage('idle');
        if (dockTimerRef.current) {
          clearTimeout(dockTimerRef.current);
          dockTimerRef.current = null;
        }
        return;
      }

      // When the card is comfortably scrolled into reading position
      if (rect.top <= vh * 0.52) {
        setAnimationStage('docked');
        if (dockTimerRef.current) {
          clearTimeout(dockTimerRef.current);
          dockTimerRef.current = null;
        }
        return;
      }

      // In the focal entry zone: hero image pops up in center
      if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        setAnimationStage((prev) => {
          if (prev === 'docked') return prev; // Retain docked state once established
          if (prev !== 'centered') {
            if (dockTimerRef.current) clearTimeout(dockTimerRef.current);
            // Theatrical hold: Pop up in center -> smoothly glide to right if user stops scrolling
            dockTimerRef.current = setTimeout(() => {
              setAnimationStage('docked');
              dockTimerRef.current = null;
            }, 550);
            return 'centered';
          }
          return prev;
        });
      }
    };

    evaluateStage();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          evaluateStage();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (dockTimerRef.current) {
        clearTimeout(dockTimerRef.current);
      }
    };
  }, []);

  // Resolve image and metric from props, verified ID/name lookup, or category fallback
  const normalizedId = (project.id || '').toLowerCase();
  const normalizedName = (project.name || '').toLowerCase();
  const categoryAsset = PROJECT_CATEGORY_ASSETS[project.category] || PROJECT_CATEGORY_ASSETS['AI & SaaS'];

  const fallback =
    PROJECT_FALLBACK_IMAGES[project.id] ||
    PROJECT_FALLBACK_IMAGES[normalizedId] ||
    Object.entries(PROJECT_FALLBACK_IMAGES).find(
      ([k]) => normalizedName.includes(k.split('-')[0]) || normalizedId.includes(k.split('-')[0])
    )?.[1] ||
    categoryAsset;

  const resolvedImageUrl = project.imageUrl || fallback?.image || categoryAsset?.image;
  const resolvedMetric = project.highlightMetric || fallback?.metric || categoryAsset?.metric;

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
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`,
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

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  return (
    <article
      ref={rowRef}
      className={`project-stage-row project-case-item ${layoutClass} stage-${animationStage}`}
      id={`project-card-${project.id}`}
      data-local-reveal="true"
    >
      {/* Content Column (Text unfolds on the Left side) */}
      <div className="project-stage-content">
        <div className="project-stage-header">
          <span className="project-category-badge">{project.category}</span>
          <span className="project-status-badge">{project.status}</span>
          {resolvedMetric && (
            <span className="project-metric-tag">
              <strong>{resolvedMetric.value}</strong> {resolvedMetric.label}
            </span>
          )}
        </div>

        <h3
          className="project-stage-title"
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          title="Click to view full context"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
        >
          {project.name}
        </h3>

        <p className="project-stage-summary">
          {project.summary}
        </p>

        {project.feedback && (
          <blockquote className="project-stage-quote">
            &ldquo;{project.feedback}&rdquo;
            {project.feedbackAuthor && (
              <footer>&mdash; <em>{project.feedbackAuthor}</em></footer>
            )}
          </blockquote>
        )}

        <div className="project-tech-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-stage-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSelect(project)}
          >
            View Full Context &rarr;
          </button>
        </div>
      </div>

      {/* Media Column (Image glides to the Right side) */}
      <div
        className="project-stage-media"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        aria-label={`Open case study for ${project.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
      >
        <div
          ref={cardRef}
          className={`project-media-card card-3d-interactive ${isHoverActive ? 'is-animating' : ''}`}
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
              background: `radial-gradient(circle 380px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.26), transparent 75%)`,
              opacity: glarePos.opacity,
            }}
            aria-hidden="true"
          />

          {resolvedImageUrl ? (
            <img
              src={resolvedImageUrl}
              alt={`${project.name} interface preview`}
              className="project-media-img"
              loading="lazy"
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #070B14 0%, #111A2E 50%, #0A1122 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="pulse-dot-emerald" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

