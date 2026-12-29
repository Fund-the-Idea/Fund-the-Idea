import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { verifySameOrigin, logAdminAction, logApiError, sanitizeHttpUrl } from '@/lib/security';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const partners = await prisma.partner.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ partners });
  } catch (error) {
    logApiError('[Admin Get Partners Error]', error);
    return NextResponse.json({ error: 'Failed to fetch partners.' }, { status: 500 });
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
      tag,
      shortDesc,
      fullProfile,
      services,
      collaboration,
      stats,
      website,
      published,
    } = body;

    // Validate every single hardcoded field is strictly present
    const errors: Record<string, string> = {};

    if (!id || !String(id).trim()) errors.id = 'Unique Slug / ID is required.';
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

    const cleanId = String(id)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-');

    // Check unique ID
    const existing = await prisma.partner.findUnique({
      where: { id: cleanId },
    });

    if (existing) {
      return NextResponse.json(
        { error: `A partner with slug "${cleanId}" already exists. Please choose a different ID.` },
        { status: 400 }
      );
    }

    const partner = await prisma.partner.create({
      data: {
        id: cleanId,
        name: String(name).trim(),
        category: String(category).trim(),
        tag: String(tag).trim(),
        shortDesc: String(shortDesc).trim(),
        fullProfile: String(fullProfile).trim(),
        services: String(services).trim(),
        collaboration: String(collaboration).trim(),
        stats: String(stats).trim(),
        website: cleanWebsite!,
        published: typeof published === 'boolean' ? published : false,
      },
    });

    // Revalidate public pages
    revalidatePath('/');
    revalidatePath('/partners');

    logAdminAction(session.email, 'create', 'partner', partner.id);

    return NextResponse.json({ success: true, partner });
  } catch (error) {
    logApiError('[Admin Create Partner Error]', error);
    return NextResponse.json({ error: 'Failed to create partner.' }, { status: 500 });
  }
}
