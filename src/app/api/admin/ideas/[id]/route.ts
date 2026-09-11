import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !String(status).trim()) {
      return NextResponse.json({ error: 'Status is required.' }, { status: 400 });
    }

    const existing = await prisma.ideaSubmission.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }

    const updated = await prisma.ideaSubmission.update({
      where: { id },
      data: { status: String(status).trim() },
    });

    return NextResponse.json({ success: true, idea: updated });
  } catch (error) {
    console.error('[Admin Update Idea Status Error]:', error);
    return NextResponse.json({ error: 'Failed to update submission status.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;

    const existing = await prisma.ideaSubmission.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }

    await prisma.ideaSubmission.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Submission deleted successfully.' });
  } catch (error) {
    console.error('[Admin Delete Idea Error]:', error);
    return NextResponse.json({ error: 'Failed to delete submission.' }, { status: 500 });
  }
}
