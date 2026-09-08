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
      <div>
        <div className="project-meta-line">
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-case-summary">{project.summary}</p>
        <div className="project-quote-text">
          &ldquo;{project.feedback.substring(0, 110)}...&rdquo; &mdash;{' '}
          <em>{project.feedbackAuthor}</em>
        </div>
        <div className="project-tech-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div>
        <span className="text-link">View Project Case Study &rarr;</span>
      </div>
    </div>
  );
};
