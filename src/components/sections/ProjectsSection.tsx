'use client';

import React, { useState, useMemo } from 'react';
import { Project } from '@/types';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { Button } from '@/components/ui/Button';

interface ProjectsSectionProps {
  initialProjects?: Project[];
  onOpenProjectModal: (project: Project) => void;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = ['All', 'AI & SaaS', 'HealthTech', 'ClimateTech', 'FinTech'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  initialProjects = [],
  onOpenProjectModal,
  onSelectCategory,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return initialProjects;
    return initialProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, initialProjects]);

  const handleSubmitSimilarClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelectCategory('Idea Support');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-projects" id="projects">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          <div>
            <SectionIndex>PROJECTS</SectionIndex>
            <h2 className="section-heading">Completed and ongoing projects</h2>
            <p className="section-subheading">
              A selection of platforms built and funded through the network.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={handleSubmitSimilarClick}>
            Submit Similar Project
          </Button>
        </div>

        <div className="category-filter-nav" id="projectFilterNav">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'All' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        <div className="projects-editorial-grid" id="projectsContainer">
          {filteredProjects.length === 0 ? (
            <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)', padding: '24px 0' }}>
              No projects found in this category.
            </p>
          ) : (
            filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-case-item"
                tabIndex={0}
                role="button"
                aria-label={`View ${project.name} case study`}
                onClick={() => onOpenProjectModal(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProjectModal(project);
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
            ))
          )}
        </div>
      </div>
    </section>
  );
};
