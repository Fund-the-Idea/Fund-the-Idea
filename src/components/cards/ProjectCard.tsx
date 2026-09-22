'use client';

import React, { useRef, useState } from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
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

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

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
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // 3D Tilt angles (high-impact physical tilt +/- 13.5 deg)
    const rotateX = ((y - centerY) / centerY) * -13.5;
    const rotateY = ((x - centerX) / centerX) * 13.5;

    setTiltStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(12px)`,
      transition: 'transform 0.08s ease-out',
    });

    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.42,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className="project-case-item card-3d-interactive"
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.name} case study`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      {/* 3D Kinetic Electric Border Beam */}
      <div className="card-3d-border-beam" aria-hidden="true" />

      {/* 3D Dynamic Specular Light Glare */}
      <div
        className="card-3d-glare"
        style={{
          background: `radial-gradient(circle 380px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.28), transparent 75%)`,
          opacity: glarePos.opacity,
        }}
        aria-hidden="true"
      />

      {/* Top Visual Preview Media with 3D Spatial Depth */}
      {resolvedImageUrl ? (
        <div className="project-card-media">
          <img
            src={resolvedImageUrl}
            alt={`${project.name} interface preview`}
            className="project-card-media-img"
            loading="lazy"
          />
          <div className="project-status-pill">
            <span className="pulse-dot-emerald" />
            <span>{project.status}</span>
          </div>
          {resolvedMetric && (
            <div className="project-metric-pill">
              <strong>{resolvedMetric.value}</strong>
              <span>{resolvedMetric.label}</span>
            </div>
          )}
        </div>
      ) : (
        <div
          className="project-card-media"
          style={{
            background: 'linear-gradient(135deg, #0d131f 0%, #172033 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div className="project-status-pill">
            <span className="pulse-dot-emerald" />
            <span>{project.status}</span>
          </div>
        </div>
      )}

      <div style={{ padding: '20px 24px 0 24px', flex: '1 1 auto', position: 'relative', zIndex: 3 }}>
        <div className="project-meta-line" style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {index !== undefined && (
              <span className="project-sequence-badge">
                0{index + 1}
              </span>
            )}
            <span style={{ fontWeight: 600, color: 'var(--brand-primary)' }}>{project.category}</span>
          </div>
          {!resolvedImageUrl && <span>{project.status}</span>}
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>{project.name}</h3>
        <p className="project-case-summary" style={{ fontSize: '0.9375rem', lineHeight: 1.55 }}>
          {project.summary}
        </p>

        <div className="project-quote-text" style={{ margin: '14px 0', fontSize: '0.875rem' }}>
          &ldquo;{project.feedback.length > 110 ? `${project.feedback.substring(0, 110)}...` : project.feedback}&rdquo; &mdash;{' '}
          <em>{project.feedbackAuthor}</em>
        </div>

        <div className="project-tech-tags" style={{ marginTop: 'auto', paddingTop: '10px' }}>
          {project.techStack.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 24px 20px 24px', position: 'relative', zIndex: 3 }}>
        <span className="text-link" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          View Project Case Study &rarr;
        </span>
      </div>
    </div>
  );
};
