'use client';

import React, { useState, useMemo } from 'react';
import { Project } from '@/types';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';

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
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={(p) => onOpenProjectModal(p)}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
