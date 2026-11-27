import { prisma } from './prisma';
import { PARTNERS, PROJECTS } from '../data/content';

export async function seedDatabaseIfEmpty() {
  if (!process.env.DATABASE_URL) return;
  try {
    const partnerCount = await prisma.partner.count();
    if (partnerCount === 0) {
      console.log('Seeding initial partners into database...');
      for (const p of PARTNERS) {
        if (!/^[a-z0-9-]+$/.test(p.id) || !p.name.trim() || !p.category.trim()) continue;
        await prisma.partner.create({
          data: {
            id: p.id,
            name: p.name,
            category: p.category,
            tag: p.tag,
            shortDesc: p.shortDesc,
            fullProfile: p.fullProfile,
            services: p.services,
            collaboration: p.collaboration,
            stats: p.stats,
            website: p.website,
            published: true,
          },
        });
      }
      console.log(`Successfully seeded ${PARTNERS.length} partners.`);
    }

    const projectCount = await prisma.project.count();
    if (projectCount === 0) {
      console.log('Seeding initial projects into database...');
      for (const p of PROJECTS) {
        if (!/^[a-z0-9-]+$/.test(p.id) || !p.name.trim() || !p.category.trim()) continue;
        await prisma.project.create({
          data: {
            id: p.id,
            name: p.name,
            category: p.category,
            status: p.status,
            summary: p.summary,
            problem: p.problem,
            solution: p.solution,
            workDelivered: p.workDelivered,
            techStack: p.techStack,
            liveUrl: p.liveUrl,
            feedback: p.feedback,
            feedbackAuthor: p.feedbackAuthor,
            metrics: p.metrics,
            published: true,
          },
        });
      }
      console.log(`Successfully seeded ${PROJECTS.length} projects.`);
    }
  } catch (error) {
    console.error('Error during database seeding check:', error);
  }
}
