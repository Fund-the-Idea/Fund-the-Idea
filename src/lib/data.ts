import { prisma } from './prisma';
import { Partner, Project } from '@/types';

export async function getProjects(options?: { includeUnpublished?: boolean }): Promise<Project[]> {
  try {
    const where = options?.includeUnpublished ? {} : { published: true };
    const projects = await prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    console.log(`[Database Query] Fetched ${projects.length} projects from PostgreSQL (includeUnpublished: ${!!options?.includeUnpublished}).`);
    return projects as unknown as Project[];
  } catch (error) {
    console.error('Database query error for projects:', error);
    return [];
  }
}

export async function getPartners(options?: { includeUnpublished?: boolean }): Promise<Partner[]> {
  try {
    const where = options?.includeUnpublished ? {} : { published: true };
    const partners = await prisma.partner.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    console.log(`[Database Query] Fetched ${partners.length} partners from PostgreSQL (includeUnpublished: ${!!options?.includeUnpublished}).`);
    return partners as unknown as Partner[];
  } catch (error) {
    console.error('Database query error for partners:', error);
    return [];
  }
}
