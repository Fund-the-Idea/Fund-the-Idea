'use client';

import React, { useRef, useState } from 'react';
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
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  // Alternating layout logic modeled after "How it Works":
  // Index 0: Image Left, Text Right (stage-image-left)
  // Index 1: Text Left, Image Right (stage-image-right)
  // Index 2: Image Left, Text Right (stage-image-left)
  // Index 3: Text Left, Image Right (stage-image-right)
  const isImageLeft = reverse !== undefined ? !reverse : (index !== undefined ? index % 2 === 0 : true);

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
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <article
      className={`project-stage-row project-case-item ${isImageLeft ? 'stage-image-left' : 'stage-image-right'}`}
      id={`project-card-${project.id}`}
    >
      {/* Media Column (Image on one side) */}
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
          className="project-media-card card-3d-interactive"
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

      {/* Content Column (Text on the other side) */}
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
    </article>
  );
};
