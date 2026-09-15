'use client';

import React from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div
      className="project-case-item"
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
      {/* Top Visual Preview Media */}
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

      <div style={{ padding: '20px 24px 0 24px', flex: '1 1 auto' }}>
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

      <div style={{ padding: '16px 24px 20px 24px' }}>
        <span className="text-link" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          View Project Case Study &rarr;
        </span>
      </div>
    </div>
  );
};
