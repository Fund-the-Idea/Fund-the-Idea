import React from 'react';
import type { Metadata } from 'next';
import { getAdminSession } from '@/lib/auth';
import { getProjects, getPartners } from '@/lib/data';
import { prisma } from '@/lib/prisma';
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
      prisma.ideaSubmission.findMany({
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    initialProjects = projects;
    initialPartners = partners;
    initialIdeas = ideas.map((i) => ({
      ...i,
      createdAt: i.createdAt.toISOString(),
      updatedAt: i.updatedAt.toISOString(),
    }));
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
