import { NextResponse } from 'next/server';

interface RateBucket {
  count: number;
  resetAt: number;
}

const MAX_RATE_BUCKETS = 10_000;
const rateBuckets = new Map<string, RateBucket>();

function pruneRateBuckets(now: number): void {
  for (const [k, v] of rateBuckets) {
    if (now >= v.resetAt) rateBuckets.delete(k);
  }
  while (rateBuckets.size >= MAX_RATE_BUCKETS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey === undefined) break;
    rateBuckets.delete(oldestKey);
  }
}

export function getClientIp(request: Request): string {
  // Prefer platform-verified headers over client-spoofable X-Forwarded-For leftmost entries
  const vercelIp = request.headers.get('x-vercel-forwarded-for');
  if (vercelIp) return vercelIp.split(',')[0].trim();
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded.split(',').map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return 'unknown';
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    if (rateBuckets.size >= MAX_RATE_BUCKETS) {
      pruneRateBuckets(now);
    }
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (bucket.count >= limit) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function rateLimitResponse(retryAfterSec: number) {
  return NextResponse.json(
    { error: 'Too many requests. Please try again later.' },
    { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
  );
}

export function verifySameOrigin(request: Request): boolean {
  const rawHost = (request.headers.get('host') || request.headers.get('x-forwarded-host') || '').toLowerCase();
  const expectedHost = process.env.NEXT_PUBLIC_SITE_URL
    ? (() => {
        try {
          return new URL(process.env.NEXT_PUBLIC_SITE_URL).host.toLowerCase();
        } catch {
          return rawHost;
        }
      })()
    : rawHost;

  if (!expectedHost) return false;

  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const source = origin || referer;
  if (!source) return false;

  try {
    const parsedHost = new URL(source).host.toLowerCase();
    return parsedHost === expectedHost || parsedHost === rawHost;
  } catch {
    return false;
  }
}

export function sanitizeHttpUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function stripControlChars(value: string): string {
  return value.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').trim();
}

export function logAdminAction(
  actor: string,
  action: string,
  resource: string,
  resourceId?: string
): void {
  console.info(
    JSON.stringify({
      type: 'admin_audit',
      timestamp: new Date().toISOString(),
      actor,
      action,
      resource,
      ...(resourceId ? { resourceId } : {}),
    })
  );
}

export function logApiError(context: string, error: unknown): void {
  if (process.env.NODE_ENV === 'production') {
    const msg = error instanceof Error ? error.message : String(error);
    console.error(`${context}:`, msg);
  } else {
    console.error(`${context}:`, error);
  }
}
