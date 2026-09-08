'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';
import { PROJECTS } from '@/data/content';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ProjectModal } from '@/components/modals/ProjectModal';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';

const CATEGORIES = ['All', 'AI & SaaS', 'HealthTech', 'ClimateTech', 'FinTech'];

export default function ProjectsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      <PageHeader
        indexTag="05 / PROJECTS"
        title="Completed and ongoing projects"
        description="A curated selection of software platforms, AI applications, and clinical workflows built, funded, and scaled through the Fund The Idea network."
        actions={
          <Link href="/contact?type=idea" className="btn btn-primary btn-sm">
            Submit Similar Concept &rarr;
          </Link>
        }
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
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

          <div className="projects-editorial-grid">
            {filteredProjects.length === 0 ? (
              <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)', padding: '24px 0' }}>
                No projects found in this category.
              </p>
            ) : (
              filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Interactive Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />

      <PreFooterCTA
        title="Have an idea in AI, HealthTech, ClimateTech, or FinTech?"
        description="Let our studio partners build your production platform while syndicated capital covers your development runway."
        primaryBtnText="Submit Your Project"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
