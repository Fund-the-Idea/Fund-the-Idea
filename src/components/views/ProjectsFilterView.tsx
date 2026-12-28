'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ProjectModal } from '@/components/modals/ProjectModal';

interface ProjectsFilterViewProps {
  initialProjects: Project[];
}

export const ProjectsFilterView: React.FC<ProjectsFilterViewProps> = ({ initialProjects }) => {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      {/* Alternating Projects Stream Container */}
      <div className="projects-editorial-grid">
        {initialProjects.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px 0' }}>
            No projects found.
          </p>
        ) : (
          initialProjects.map((project, index) => (
            <div
              key={project.id}
              id={`project-flow-item-${index}`}
              className="project-stream-row"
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
