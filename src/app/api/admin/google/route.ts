import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const OAUTH_STATE_COOKIE = 'admin_google_oauth_state';
const ALLOWED_GOOGLE_EMAIL = 'office.fundtheidea@gmail.com';

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/admin?error=google_not_configured', request.url));
  }

  const state = crypto.randomBytes(32).toString('hex');
  const cookieStore = await cookies();

  cookieStore.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 10 * 60, // 10 minutes
  });

  const redirectUri = new URL('/api/admin/google/callback', request.url).toString();
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
    login_hint: ALLOWED_GOOGLE_EMAIL,
  });

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}
