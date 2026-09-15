'use client';

import React, { useRef, useState } from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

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
      {project.imageUrl && (
        <div className="project-card-media">
          <img
            src={project.imageUrl}
            alt={`${project.name} interface preview`}
            className="project-card-media-img"
            loading="lazy"
          />
          <div className="project-status-pill">
            <span className="pulse-dot-emerald" />
            <span>{project.status}</span>
          </div>
          {project.highlightMetric && (
            <div className="project-metric-pill">
              <strong>{project.highlightMetric.value}</strong>
              <span>{project.highlightMetric.label}</span>
            </div>
          )}
        </div>
      )}

      <div style={{ padding: '20px 24px 0 24px', flex: '1 1 auto', position: 'relative', zIndex: 3 }}>
        <div className="project-meta-line" style={{ marginBottom: '10px' }}>
          <span style={{ fontWeight: 600, color: 'var(--brand-primary)' }}>{project.category}</span>
          {!project.imageUrl && <span>{project.status}</span>}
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
