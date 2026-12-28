import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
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

    const existing = await prisma.partner.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Partner not found.' }, { status: 404 });
    }

    const body = await request.json();
    const {
      name,
      category,
      tag,
      shortDesc,
      fullProfile,
      services,
      collaboration,
      stats,
      website,
      published,
    } = body;

    const errors: Record<string, string> = {};

    if (!name || !String(name).trim()) errors.name = 'Partner Name is required.';
    if (!category || !String(category).trim()) errors.category = 'Category is required.';
    if (!tag || !String(tag).trim()) errors.tag = 'Badge / Tag is required.';
    if (!shortDesc || !String(shortDesc).trim()) errors.shortDesc = 'Short Description is required.';
    if (!fullProfile || !String(fullProfile).trim()) errors.fullProfile = 'Full Profile Description is required.';
    if (!services || !String(services).trim()) errors.services = 'Services Delivered are required.';
    if (!collaboration || !String(collaboration).trim()) errors.collaboration = 'Collaboration Model is required.';
    if (!stats || !String(stats).trim()) errors.stats = 'Highlight Stats are required.';
    const cleanWebsite = sanitizeHttpUrl(website ? String(website) : '');
    if (!cleanWebsite) errors.website = 'Website URL must be a valid http(s) URL.';

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'Validation failed.', details: errors }, { status: 400 });
    }

    const updated = await prisma.partner.update({
      where: { id },
      data: {
        name: String(name).trim(),
        category: String(category).trim(),
        tag: String(tag).trim(),
        shortDesc: String(shortDesc).trim(),
        fullProfile: String(fullProfile).trim(),
        services: String(services).trim(),
        collaboration: String(collaboration).trim(),
        stats: String(stats).trim(),
        website: cleanWebsite!,
        ...(typeof published === 'boolean' ? { published } : {}),
      },
    });

    revalidatePath('/');
    revalidatePath('/partners');

    logAdminAction(session.email, 'update', 'partner', id);

    return NextResponse.json({ success: true, partner: updated });
  } catch (error) {
    logApiError('[Admin Update Partner Error]', error);
    return NextResponse.json({ error: 'Failed to update partner.' }, { status: 500 });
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

    const existing = await prisma.partner.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Partner not found.' }, { status: 404 });
    }

    const body = await request.json();
    const { published } = body;

    if (typeof published !== 'boolean') {
      return NextResponse.json(
        { error: 'Published boolean status is required.' },
        { status: 400 }
      );
    }

    const updated = await prisma.partner.update({
      where: { id },
      data: { published },
    });

    revalidatePath('/');
    revalidatePath('/partners');

    logAdminAction(session.email, 'patch_published', 'partner', id);

    return NextResponse.json({ success: true, partner: updated });
  } catch (error) {
    logApiError('[Admin Patch Partner Error]', error);
    return NextResponse.json({ error: 'Failed to update partner status.' }, { status: 500 });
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

    const existing = await prisma.partner.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Partner not found.' }, { status: 404 });
    }

    await prisma.partner.delete({
      where: { id },
    });

    revalidatePath('/');
    revalidatePath('/partners');

    logAdminAction(session.email, 'delete', 'partner', id);

    return NextResponse.json({ success: true, message: 'Partner removed successfully.' });
  } catch (error) {
    logApiError('[Admin Delete Partner Error]', error);
    return NextResponse.json({ error: 'Failed to delete partner.' }, { status: 500 });
  }
}
