'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ProjectModal } from '@/components/modals/ProjectModal';

const CATEGORIES = ['All', 'AI & SaaS', 'HealthTech', 'ClimateTech', 'FinTech'];

interface ProjectsFilterViewProps {
  initialProjects: Project[];
}

export const ProjectsFilterView: React.FC<ProjectsFilterViewProps> = ({ initialProjects }) => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const streamRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return initialProjects;
    return initialProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, initialProjects]);

  const currentProject = filteredProjects[activeProjectIndex] || filteredProjects[0];

  // IntersectionObserver to dynamically track which project is currently active in viewport
  useEffect(() => {
    const streamEl = streamRef.current;
    if (!streamEl) return;

    const nodes = streamEl.querySelectorAll<HTMLElement>('.project-stream-row');
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const indexAttr = entry.target.getAttribute('data-index');
            if (indexAttr !== null) {
              setActiveProjectIndex(parseInt(indexAttr, 10));
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-15% 0px -35% 0px',
        threshold: 0.2,
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filteredProjects]);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      {/* Sticky Corner Tracking Navigation Bar */}
      <div className="corner-tracking-bar-wrapper">
        <div className="corner-tracking-bar">
          {/* Left / Center: Filter Tabs */}
          <div className="corner-tracking-tabs" id="projectFilterNav">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveProjectIndex(0);
                }}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>

          {/* Corner Telemetry Capsule: Real-time active tracking */}
          {filteredProjects.length > 0 && (
            <div className="corner-telemetry-capsule" aria-live="polite">
              <span className="pulse-dot-emerald" />
              <div className="telemetry-info">
                <span className="telemetry-index">
                  ACTIVE VENTURE
                </span>
                {currentProject && (
                  <span className="telemetry-name" title={currentProject.name}>
                    {currentProject.name}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Alternating Projects Stream Container */}
      <div className="projects-editorial-grid" ref={streamRef}>
        {filteredProjects.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px 0' }}>
            No projects found in this category.
          </p>
        ) : (
          filteredProjects.map((project, index) => (
            <div
              key={project.id}
              id={`project-flow-item-${index}`}
              className={`project-stream-row ${activeProjectIndex === index ? 'is-active-venture' : ''}`}
              data-index={index}
            >
              <ProjectCard
                project={project}
                index={index}
                onSelect={(p) => setSelectedProject(p)}
              />
            </div>
          ))
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </>
  );
};
