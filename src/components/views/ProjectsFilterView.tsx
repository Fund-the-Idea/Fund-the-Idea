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

    const nodes = streamEl.querySelectorAll<HTMLElement>('.project-flow-node');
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
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0.2,
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filteredProjects]);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  const scrollToProject = (index: number) => {
    const el = document.getElementById(`project-flow-item-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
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
                  VENTURE 0{activeProjectIndex + 1} / 0{filteredProjects.length}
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

      {/* Alternating Flowing Stream Container */}
      <div className="projects-flowing-stream" ref={streamRef}>
        {/* Background Serpentine Flow Line Track */}
        <div className="flowing-stream-track-backdrop" aria-hidden="true" />

        {filteredProjects.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px 0' }}>
            No projects found in this category.
          </p>
        ) : (
          filteredProjects.map((project, index) => {
            const isLeft = index % 2 === 0;
            const flowClass = isLeft ? 'flow-left' : 'flow-right';
            const isLast = index === filteredProjects.length - 1;

            return (
              <React.Fragment key={project.id}>
                {/* Project Card Node */}
                <div
                  id={`project-flow-item-${index}`}
                  className={`project-flow-node ${flowClass} ${activeProjectIndex === index ? 'is-active-venture' : ''}`}
                  data-index={index}
                >
                  <div className="project-flow-header">
                    <span className="flow-step-marker">
                      0{index + 1} &middot; {isLeft ? 'LEFT PHASE' : 'RIGHT PHASE'}
                    </span>
                    <span className="flow-category-marker">{project.category}</span>
                  </div>

                  <ProjectCard
                    project={project}
                    index={index}
                    onSelect={(p) => setSelectedProject(p)}
                  />
                </div>

                {/* Serpentine Connecting Flow Ray between Steps */}
                {!isLast && (
                  <div className={`stream-serpentine-connector ${isLeft ? 'connector-left-to-right' : 'connector-right-to-left'}`} aria-hidden="true">
                    <svg viewBox="0 0 800 120" preserveAspectRatio="none" className="stream-connector-svg">
                      <defs>
                        <linearGradient id={`streamGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                          <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
                        </linearGradient>
                      </defs>
                      {isLeft ? (
                        /* Curves from Left (30%) down to Right (70%) */
                        <path
                          d="M 240 10 C 240 80, 560 40, 560 110"
                          fill="none"
                          stroke={`url(#streamGrad-${index})`}
                          strokeWidth="2.5"
                          strokeDasharray="6 6"
                          className="stream-animated-path"
                        />
                      ) : (
                        /* Curves from Right (70%) down to Left (30%) */
                        <path
                          d="M 560 10 C 560 80, 240 40, 240 110"
                          fill="none"
                          stroke={`url(#streamGrad-${index})`}
                          strokeWidth="2.5"
                          strokeDasharray="6 6"
                          className="stream-animated-path"
                        />
                      )}
                    </svg>

                    <div className="stream-flow-down-indicator">
                      <span className="pulse-dot-emerald" />
                      <span className="stream-flow-label">
                        FLOW 0{index + 1} &rarr; 0{index + 2}
                      </span>
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })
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
