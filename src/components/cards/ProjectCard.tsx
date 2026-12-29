'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Project } from '@/types';
import { resolveDriveImageUrl } from '@/lib/drive';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
  reverse?: boolean;
}

const PROJECT_CATEGORY_ASSETS: Record<string, { image: string; metric: { value: string; label: string } }> = {
  'AI & SaaS': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'HealthTech': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'ClimateTech': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'FinTech': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

const PROJECT_FALLBACK_IMAGES: Record<string, { image: string; metric?: { value: string; label: string } }> = {
  'omniflow-ai': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'neuropulse-ai': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'neuropulse': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'pulsesync-health': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'auraflow-health': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'auraflow': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'verdegrid-analytics': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'verdantgrid': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'kitepay-settlement': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
  'paybridge-global': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
  'paybridge': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index, reverse }) => {
  const rowRef = useRef<HTMLElement>(null);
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

  const driveImageUrl = resolveDriveImageUrl(project.driveLink);
  const physicalFallbackUrl = fallback?.image || categoryAsset?.image || project.imageUrl;
  const resolvedImageUrl = driveImageUrl || physicalFallbackUrl;
  const [imgSrc, setImgSrc] = useState<string | undefined>(resolvedImageUrl);
  const resolvedMetric = project.highlightMetric || fallback?.metric || categoryAsset?.metric;

  useEffect(() => {
    setImgSrc(resolvedImageUrl);
  }, [resolvedImageUrl]);

  return (
    <article
      ref={rowRef}
      className={`project-stage-row project-case-item ${layoutClass} stage-${animationStage}`}
      id={`project-card-${project.id}`}
      data-local-reveal="true"
    >
      {/* Content Column (Text unfolds on the Left side) */}
      <div className="project-stage-content">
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
        <div className="project-media-card">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={`${project.name} interface preview`}
              className="project-media-img"
              loading="lazy"
              onError={() => {
                if (physicalFallbackUrl && imgSrc !== physicalFallbackUrl) {
                  setImgSrc(physicalFallbackUrl);
                }
              }}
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

