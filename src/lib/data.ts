import { prisma } from './prisma';
import { Partner, Project, IdeaSubmission } from '@/types';
import { PARTNERS, PROJECTS } from '@/data/content';

export async function getProjects(options?: { includeUnpublished?: boolean }): Promise<Project[]> {
  const fallbackProjects = options?.includeUnpublished
    ? PROJECTS
    : PROJECTS.filter((p) => p.published !== false);

  // If no DATABASE_URL is configured, gracefully return curated projects
  if (!process.env.DATABASE_URL) {
    return fallbackProjects;
  }

  try {
    const where = options?.includeUnpublished ? {} : { published: true };
    const projects = await prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    if (projects && projects.length > 0) {
      const CATEGORY_DEFAULT_IMAGES: Record<string, { image: string; metric: { value: string; label: string } }> = {
        'AI & SaaS': { image: '/images/projects/omniflow.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
        'HealthTech': { image: '/images/projects/pulsesync.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
        'ClimateTech': { image: '/images/projects/verdegrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
        'FinTech': { image: '/images/projects/kitepay.svg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
      };

      // Enrich database records with curated visual assets (imageUrl, highlightMetric)
      const enriched = projects.map((p) => {
        const curated = PROJECTS.find(
          (cp) => cp.id === p.id || cp.name.toLowerCase() === p.name.toLowerCase()
        );
        const catAsset = CATEGORY_DEFAULT_IMAGES[p.category] || CATEGORY_DEFAULT_IMAGES['AI & SaaS'];
        return {
          ...p,
          imageUrl: (p as any).imageUrl || curated?.imageUrl || catAsset.image,
          highlightMetric: (p as any).highlightMetric || curated?.highlightMetric || catAsset.metric,
        } as unknown as Project;
      });
      return enriched;
    }

    // Fall back to curated projects if database has no records yet
    return fallbackProjects;
  } catch (error) {
    console.warn('[Database] PostgreSQL unreachable or uninitialized; using curated projects fallback.');
    return fallbackProjects;
  }
}

export async function getPartners(options?: { includeUnpublished?: boolean }): Promise<Partner[]> {
  const fallbackPartners = options?.includeUnpublished
    ? PARTNERS
    : PARTNERS.filter((p) => p.published !== false);

  // If no DATABASE_URL is configured, gracefully return curated partners
  if (!process.env.DATABASE_URL) {
    return fallbackPartners;
  }

  try {
    const where = options?.includeUnpublished ? {} : { published: true };
    const partners = await prisma.partner.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    if (partners && partners.length > 0) {
      const enriched = partners.map((p) => {
        const curated = PARTNERS.find(
          (cp) => cp.id === p.id || cp.name.toLowerCase() === p.name.toLowerCase()
        );
        return {
          ...p,
          logoUrl: (p as any).logoUrl || curated?.logoUrl || '/images/partners/rivomind.jpg',
        } as unknown as Partner;
      });

      const rivo = enriched.filter((p) => p.name.toLowerCase().includes('rivomind') || p.id === 'rivomind');
      if (rivo.length > 0) return rivo;

      return fallbackPartners;
    }

    // Fall back to curated partners if database has no records yet
    return fallbackPartners;
  } catch (error) {
    console.warn('[Database] PostgreSQL unreachable or uninitialized; using curated partners fallback.');
    return fallbackPartners;
  }
}

export async function getIdeaSubmissions(): Promise<IdeaSubmission[]> {
  if (!process.env.DATABASE_URL) {
    try {
      const fs = await import('fs/promises');
      const path = await import('path');
      const leadsFilePath = path.join(process.cwd(), 'src', 'data', 'leads.json');
      const data = await fs.readFile(leadsFilePath, 'utf-8');
      const leads = JSON.parse(data);
      return leads.map((l: any) => ({
        id: l.id || `lead_${Date.now()}`,
        name: l.name || 'Anonymous',
        email: l.email || '',
        phone: l.phone || '',
        category: l.category || 'General',
        message: l.message || '',
        status: 'New',
        createdAt: l.submittedAt ? new Date(l.submittedAt).toISOString() : new Date().toISOString(),
        updatedAt: l.submittedAt ? new Date(l.submittedAt).toISOString() : new Date().toISOString(),
      }));
    } catch {
      return [];
    }
  }

  try {
    const ideas = await prisma.ideaSubmission.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return ideas.map((i) => ({
      ...i,
      createdAt: i.createdAt.toISOString(),
      updatedAt: i.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.warn('[Database] Failed to fetch ideas from database, falling back to local leads storage.');
    return [];
  }
}
