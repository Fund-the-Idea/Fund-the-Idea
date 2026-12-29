import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { verifySameOrigin, logAdminAction, logApiError, sanitizeHttpUrl } from '@/lib/security';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;

    const existing = await prisma.project.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    const body = await request.json();
    const {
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

    const errors: Record<string, string> = {};

    if (!name || !String(name).trim()) errors.name = 'Project Name is required.';
    if (!category || !String(category).trim()) errors.category = 'Category is required.';
    if (!status || !String(status).trim()) errors.status = 'Status is required.';
    if (!summary || !String(summary).trim()) errors.summary = 'Summary is required.';
    if (!problem || !String(problem).trim()) errors.problem = 'Problem statement is required.';
    if (!solution || !String(solution).trim()) errors.solution = 'Solution details are required.';
    if (!workDelivered || !String(workDelivered).trim()) errors.workDelivered = 'Work Delivered is required.';
    const cleanLiveUrl = sanitizeHttpUrl(liveUrl ? String(liveUrl) : '');
    if (!cleanLiveUrl) errors.liveUrl = 'Live URL must be a valid http(s) URL.';
    const hasDriveUpdate = driveLink !== undefined;
    const cleanDriveLink = hasDriveUpdate && driveLink && String(driveLink).trim()
      ? sanitizeHttpUrl(String(driveLink))
      : null;
    if (hasDriveUpdate && driveLink && String(driveLink).trim() && !cleanDriveLink) {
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

    const updated = await prisma.project.update({
      where: { id },
      data: {
        name: String(name).trim(),
        category: String(category).trim(),
        status: String(status).trim(),
        summary: String(summary).trim(),
        problem: String(problem).trim(),
        solution: String(solution).trim(),
        workDelivered: String(workDelivered).trim(),
        techStack: parsedTechStack,
        liveUrl: cleanLiveUrl!,
        driveLink: hasDriveUpdate ? cleanDriveLink : existing.driveLink,
        feedback: String(feedback).trim(),
        feedbackAuthor: String(feedbackAuthor).trim(),
        metrics: String(metrics).trim(),
        ...(typeof published === 'boolean' ? { published } : {}),
      },
    });

    revalidateTag('projects', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/projects');

    logAdminAction(session.email, 'update', 'project', id);

    return NextResponse.json({ success: true, project: updated });
  } catch (error) {
    logApiError('[Admin Update Project Error]', error);
    return NextResponse.json({ error: 'Failed to update project.' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;

    const existing = await prisma.project.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    const body = await request.json();
    const { published } = body;

    if (typeof published !== 'boolean') {
      return NextResponse.json(
        { error: 'Published boolean status is required.' },
        { status: 400 }
      );
    }

    const updated = await prisma.project.update({
      where: { id },
      data: { published },
    });

    revalidateTag('projects', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/projects');

    logAdminAction(session.email, 'patch_published', 'project', id);

    return NextResponse.json({ success: true, project: updated });
  } catch (error) {
    logApiError('[Admin Patch Project Error]', error);
    return NextResponse.json({ error: 'Failed to update project status.' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;

    const existing = await prisma.project.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    await prisma.project.delete({
      where: { id },
    });

    revalidateTag('projects', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/projects');

    logAdminAction(session.email, 'delete', 'project', id);

    return NextResponse.json({ success: true, message: 'Project removed successfully.' });
  } catch (error) {
    logApiError('[Admin Delete Project Error]', error);
    return NextResponse.json({ error: 'Failed to delete project.' }, { status: 500 });
  }
}
