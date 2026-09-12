import React from 'react';
import type { Metadata } from 'next';
import { getAdminSession } from '@/lib/auth';
import { getProjects, getPartners, getIdeaSubmissions } from '@/lib/data';
import { Project, Partner, IdeaSubmission } from '@/types';
import { AdminPortalClient } from './AdminPortalClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Console — Fund The Idea',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  let initialProjects: Project[] = [];
  let initialPartners: Partner[] = [];
  let initialIdeas: IdeaSubmission[] = [];

  if (session) {
    const [projects, partners, ideas] = await Promise.all([
      getProjects({ includeUnpublished: true }),
      getPartners({ includeUnpublished: true }),
      getIdeaSubmissions(),
    ]);
    initialProjects = projects;
    initialPartners = partners;
    initialIdeas = ideas;
  }

  return (
    <AdminPortalClient
      initialSession={session}
      initialProjects={initialProjects}
      initialPartners={initialPartners}
      initialIdeas={initialIdeas}
    />
  );
}
