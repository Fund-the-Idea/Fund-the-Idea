import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyAdminCredentials, createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';
import { getClientIp, rateLimit, rateLimitResponse, logAdminAction, logApiError } from '@/lib/security';

export async function POST(request: Request) {
  const rl = rateLimit(`admin-login:${getClientIp(request)}`, 5, 15 * 60 * 1000);
  if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec);

  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are both required.' },
        { status: 400 }
      );
    }

    const isValid = verifyAdminCredentials(email, password);

    if (!isValid) {
      logAdminAction(String(email).trim().toLowerCase(), 'login_failed', 'session');
      return NextResponse.json(
        { error: 'Invalid admin credentials.' },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const cookieStore = await cookies();

    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    logAdminAction(String(email).trim().toLowerCase(), 'login_success', 'session');

    return NextResponse.json({
      success: true,
      message: 'Authentication successful.',
    });
  } catch (error) {
    logApiError('[Admin Login Error]', error);
    return NextResponse.json(
      { error: 'An error occurred during authentication.' },
      { status: 500 }
    );
  }
}
