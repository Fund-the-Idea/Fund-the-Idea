import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { verifySameOrigin, logAdminAction, logApiError, sanitizeHttpUrl } from '@/lib/security';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ projects });
  } catch (error) {
    logApiError('[Admin Get Projects Error]', error);
    return NextResponse.json({ error: 'Failed to fetch projects.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      id,
      name,
      category,
      status,
      summary,
      problem,
      solution,
      workDelivered,
      techStack,
      liveUrl,
      driveLink,
      feedback,
      feedbackAuthor,
      metrics,
      published,
    } = body;

    // Validate every single hardcoded field is strictly present
    const errors: Record<string, string> = {};

    if (!id || !String(id).trim()) errors.id = 'Unique Slug / ID is required.';
    if (!name || !String(name).trim()) errors.name = 'Project Name is required.';
    if (!category || !String(category).trim()) errors.category = 'Category is required.';
    if (!status || !String(status).trim()) errors.status = 'Status is required.';
    if (!summary || !String(summary).trim()) errors.summary = 'Summary is required.';
    if (!problem || !String(problem).trim()) errors.problem = 'Problem statement is required.';
    if (!solution || !String(solution).trim()) errors.solution = 'Solution details are required.';
    if (!workDelivered || !String(workDelivered).trim()) errors.workDelivered = 'Work Delivered is required.';
    const cleanLiveUrl = sanitizeHttpUrl(liveUrl ? String(liveUrl) : '');
    if (!cleanLiveUrl) errors.liveUrl = 'Live URL must be a valid http(s) URL.';
    const cleanDriveLink = driveLink && String(driveLink).trim() ? sanitizeHttpUrl(String(driveLink)) : null;
    if (driveLink && String(driveLink).trim() && !cleanDriveLink) {
      errors.driveLink = 'Drive link must be a valid http(s) URL.';
    }
    if (!feedback || !String(feedback).trim()) errors.feedback = 'Founder feedback / testimonial is required.';
    if (!feedbackAuthor || !String(feedbackAuthor).trim()) errors.feedbackAuthor = 'Feedback Author is required.';
    if (!metrics || !String(metrics).trim()) errors.metrics = 'Key Metrics are required.';

    let parsedTechStack: string[] = [];
    if (Array.isArray(techStack)) {
      parsedTechStack = techStack.map((s) => String(s).trim()).filter(Boolean);
    } else if (typeof techStack === 'string') {
      parsedTechStack = techStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (parsedTechStack.length === 0) {
      errors.techStack = 'At least one tech stack item is required.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'Validation failed.', details: errors }, { status: 400 });
    }

    const cleanId = String(id)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-');

    // Check unique ID
    const existing = await prisma.project.findUnique({
      where: { id: cleanId },
    });

    if (existing) {
      return NextResponse.json(
        { error: `A project with slug "${cleanId}" already exists. Please choose a different ID.` },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        id: cleanId,
        name: String(name).trim(),
        category: String(category).trim(),
        status: String(status).trim(),
        summary: String(summary).trim(),
        problem: String(problem).trim(),
        solution: String(solution).trim(),
        workDelivered: String(workDelivered).trim(),
        techStack: parsedTechStack,
        liveUrl: cleanLiveUrl!,
        driveLink: cleanDriveLink,
        feedback: String(feedback).trim(),
        feedbackAuthor: String(feedbackAuthor).trim(),
        metrics: String(metrics).trim(),
        published: typeof published === 'boolean' ? published : false,
      },
    });

    // Revalidate public pages & cache tag
    revalidateTag('projects', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/projects');

    logAdminAction(session.email, 'create', 'project', project.id);

    return NextResponse.json({ success: true, project });
  } catch (error) {
    logApiError('[Admin Create Project Error]', error);
    return NextResponse.json({ error: 'Failed to create project.' }, { status: 500 });
  }
}
