export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string, now?: number): RateLimitResult;
  reset(key?: string): void;
}

export class InMemorySlidingWindowRateLimiter implements RateLimiter {
  private readonly store = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(options?: { maxRequests?: number; windowMs?: number }) {
    this.maxRequests = options?.maxRequests ?? 5;
    this.windowMs = options?.windowMs ?? 10 * 60 * 1000;
  }

  check(key: string, now = Date.now()): RateLimitResult {
    const windowStart = now - this.windowMs;
    const timestamps = (this.store.get(key) ?? []).filter(
      (ts) => ts > windowStart,
    );

    if (timestamps.length >= this.maxRequests) {
      this.store.set(key, timestamps);
      const oldest = timestamps[0] ?? now;
      const retryAfterMs = Math.max(1000, oldest + this.windowMs - now);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    timestamps.push(now);
    this.store.set(key, timestamps);

    // Opportunistic cleanup to keep memory bounded across long-lived processes.
    if (this.store.size > 500) {
      for (const [storedKey, entries] of this.store.entries()) {
        const active = entries.filter((ts) => ts > windowStart);
        if (active.length === 0) {
          this.store.delete(storedKey);
        } else {
          this.store.set(storedKey, active);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - timestamps.length),
      retryAfterSeconds: 0,
    };
  }

  reset(key?: string): void {
    if (key) {
      this.store.delete(key);
    } else {
      this.store.clear();
    }
  }
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  return "unknown";
}

export const contactRateLimiter: RateLimiter =
  new InMemorySlidingWindowRateLimiter({
    maxRequests: 5,
    windowMs: 10 * 60 * 1000,
  });
