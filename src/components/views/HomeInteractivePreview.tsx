'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Partner, Project } from '@/types';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { PartnerModal } from '@/components/modals/PartnerModal';
import { ProjectModal } from '@/components/modals/ProjectModal';

interface HomeInteractivePreviewProps {
  partners: Partner[];
  projects: Project[];
}

export const HomeInteractivePreview: React.FC<HomeInteractivePreviewProps> = ({
  partners,
  projects,
}) => {
  const router = useRouter();
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      {/* Featured Partners Grid */}
      <div className={`partners-directory-grid ${partners.length === 1 ? 'is-single' : ''}`}>
        {partners.map((partner) => (
          <PartnerCard
            key={partner.id}
            partner={partner}
            onSelect={(p) => setSelectedPartner(p)}
          />
        ))}
      </div>

      {/* Featured Projects Grid */}
      <div className="projects-editorial-grid" style={{ marginTop: '48px' }}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={(p) => setSelectedProject(p)}
          />
        ))}
      </div>

      {/* Modals */}
      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </>
  );
};
