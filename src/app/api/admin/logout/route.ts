import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAdminSession, SESSION_COOKIE_NAME } from '@/lib/auth';
import { verifySameOrigin, logAdminAction, logApiError } from '@/lib/security';

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  try {
    const session = await getAdminSession();
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);

    if (session) {
      logAdminAction(session.email, 'logout', 'session');
    }

    return NextResponse.json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch (error) {
    logApiError('[Admin Logout Error]', error);
    return NextResponse.json(
      { error: 'An error occurred during logout.' },
      { status: 500 }
    );
  }
}
