import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getProjects } from '@/lib/data';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProjectsFilterView } from '@/components/views/ProjectsFilterView';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Projects — Fund The Idea',
  description:
    'A curated selection of software platforms, AI applications, and clinical workflows built, funded, and scaled through the Fund The Idea network.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        indexTag="PROJECTS"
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
          <ProjectsFilterView initialProjects={projects} />
        </div>
      </section>

      <PreFooterCTA
        title="Have an idea in AI, HealthTech, ClimateTech, or FinTech?"
        description="Let our studio partners build your production platform while syndicated capital covers your development runway."
        primaryBtnText="Submit Your Project"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
