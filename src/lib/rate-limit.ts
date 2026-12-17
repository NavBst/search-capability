interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 60_000;
const MAX_EVENTS_PER_WINDOW = 60;
const MAX_BUCKETS = 5_000;

const buckets = new Map<string, RateLimitBucket>();

function pruneExpired(now: number): void {
  if (buckets.size <= MAX_BUCKETS) {
    return;
  }
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

export function checkRateLimit(sessionId: string): {
  allowed: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();
  pruneExpired(now);

  const existing = buckets.get(sessionId);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + WINDOW_MS;
    buckets.set(sessionId, { count: 1, resetAt });
    return {
      allowed: true,
      remaining: MAX_EVENTS_PER_WINDOW - 1,
      resetAt,
    };
  }

  if (existing.count >= MAX_EVENTS_PER_WINDOW) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: existing.resetAt,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: MAX_EVENTS_PER_WINDOW - existing.count,
    resetAt: existing.resetAt,
  };
}
