import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const ideas = await prisma.ideaSubmission.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ ideas });
  } catch (error) {
    console.error('[Admin Get Ideas Error]:', error);
    return NextResponse.json({ error: 'Failed to fetch idea submissions.' }, { status: 500 });
  }
}
