import crypto from 'crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'admin_session';

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must be set and at least 32 characters long.');
  }
  return secret;
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(email?: string | null, password?: string | null): boolean {
  if (!email || !password) return false;

  const configuredEmail = process.env.ADMIN_EMAIL?.trim();
  const configuredHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const configuredPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!configuredEmail || (!configuredHash && !configuredPassword)) {
    console.warn('[Admin Auth] ADMIN_EMAIL or ADMIN_PASSWORD_HASH not configured in environment.');
    return false;
  }

  const emailMatch = timingSafeStringEqual(email.trim().toLowerCase(), configuredEmail.toLowerCase());
  if (!emailMatch) return false;

  if (configuredHash) {
    const [salt, storedHex] = configuredHash.split(':');
    if (!salt || !storedHex) return false;
    const derived = crypto.scryptSync(password.trim(), salt, 64);
    const stored = Buffer.from(storedHex, 'hex');
    return derived.length === stored.length && crypto.timingSafeEqual(derived, stored);
  }

  if (process.env.NODE_ENV === 'production') {
    console.error('[Admin Auth] Plaintext ADMIN_PASSWORD fallback is disabled in production. Set ADMIN_PASSWORD_HASH.');
    return false;
  }

  return timingSafeStringEqual(password.trim(), configuredPassword!);
}

function getSessionVersion(): string {
  return process.env.ADMIN_SESSION_VERSION?.trim() || '1';
}

export function createSessionToken(email: string): string {
  const secret = getSessionSecret();
  const payload = {
    email: email.trim().toLowerCase(),
    ver: getSessionVersion(),
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token?: string | null): { email: string } | null {
  if (!token || !token.includes('.')) return null;

  try {
    const [encodedPayload, signature] = token.split('.');
    const secret = getSessionSecret();

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(encodedPayload)
      .digest('base64url');

    const sigBuf = Buffer.from(signature, 'utf8');
    const expectedBuf = Buffer.from(expectedSignature, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const payloadJson = Buffer.from(encodedPayload, 'base64url').toString('utf-8');
    const payload = JSON.parse(payloadJson);

    if (!payload.exp || Date.now() > payload.exp) {
      return null;
    }

    if (payload.ver !== getSessionVersion()) {
      return null;
    }

    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
  } catch {
    return null;
  }
}

export { SESSION_COOKIE_NAME };
