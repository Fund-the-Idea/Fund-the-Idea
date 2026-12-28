import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';
import { getClientIp, rateLimit, rateLimitResponse, logAdminAction, logApiError } from '@/lib/security';

const OAUTH_STATE_COOKIE = 'admin_google_oauth_state';
const ALLOWED_GOOGLE_EMAIL = 'office.fundtheidea@gmail.com';

export async function GET(request: Request) {
  const rl = rateLimit(`admin-google-login:${getClientIp(request)}`, 10, 15 * 60 * 1000);
  if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec);

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const oauthError = url.searchParams.get('error');

  if (oauthError) {
    return NextResponse.redirect(new URL('/admin?error=oauth_failed', request.url));
  }

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;
  cookieStore.delete(OAUTH_STATE_COOKIE);

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(new URL('/admin?error=invalid_state', request.url));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/admin?error=google_not_configured', request.url));
  }

  try {
    const redirectUri = new URL('/api/admin/google/callback', request.url).toString();

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      logApiError('[Admin Google OAuth Token Error]', await tokenRes.text());
      return NextResponse.redirect(new URL('/admin?error=oauth_failed', request.url));
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      return NextResponse.redirect(new URL('/admin?error=oauth_failed', request.url));
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      logApiError('[Admin Google Userinfo Error]', await userRes.text());
      return NextResponse.redirect(new URL('/admin?error=oauth_failed', request.url));
    }

    const userInfo = (await userRes.json()) as { email?: string; email_verified?: boolean };
    const verifiedEmail = userInfo.email?.trim().toLowerCase();

    if (!userInfo.email_verified || verifiedEmail !== ALLOWED_GOOGLE_EMAIL) {
      logAdminAction(verifiedEmail || 'unknown', 'google_login_unauthorized', 'session');
      return NextResponse.redirect(new URL('/admin?error=unauthorized', request.url));
    }

    const token = createSessionToken(ALLOWED_GOOGLE_EMAIL);

    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    logAdminAction(ALLOWED_GOOGLE_EMAIL, 'google_login_success', 'session');

    return NextResponse.redirect(new URL('/admin', request.url));
  } catch (error) {
    logApiError('[Admin Google OAuth Error]', error);
    return NextResponse.redirect(new URL('/admin?error=oauth_failed', request.url));
  }
}
