import { prisma } from './prisma';
import { Partner, Project } from '@/types';

export async function getProjects(): Promise<Project[]> {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
    console.log(`[Database Query] Fetched ${projects.length} projects from PostgreSQL.`);
    return projects as unknown as Project[];
  } catch (error) {
    console.error('Database query error for projects:', error);
    return [];
  }
}

export async function getPartners(): Promise<Partner[]> {
  try {
    const partners = await prisma.partner.findMany({
      orderBy: { createdAt: 'desc' },
    });
    console.log(`[Database Query] Fetched ${partners.length} partners from PostgreSQL.`);
    return partners as unknown as Partner[];
  } catch (error) {
    console.error('Database query error for partners:', error);
    return [];
  }
}
