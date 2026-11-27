import { NextResponse } from 'next/server';

interface RateBucket {
  count: number;
  resetAt: number;
}

// shortcut: in-memory per-instance store, swap for Redis/Upstash on multi-instance deploys
const rateBuckets = new Map<string, RateBucket>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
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
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  if (!host) return false;

  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const source = origin || referer;
  if (!source) return false;

  try {
    return new URL(source).host.toLowerCase() === host;
  } catch {
    return false;
  }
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
