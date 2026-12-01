import { describe, expect, it } from "vitest";
import {
  extractClientIp,
  InMemorySlidingWindowRateLimiter,
} from "@/lib/rate-limit";

describe("InMemorySlidingWindowRateLimiter", () => {
  it("allows up to maxRequests and blocks subsequent calls until window expires", () => {
    const limiter = new InMemorySlidingWindowRateLimiter({
      maxRequests: 3,
      windowMs: 60_000,
    });
    const t0 = 1_000_000;

    expect(limiter.check("1.2.3.4", t0).allowed).toBe(true);
    expect(limiter.check("1.2.3.4", t0 + 1_000).allowed).toBe(true);
    expect(limiter.check("1.2.3.4", t0 + 2_000).allowed).toBe(true);

    const blocked = limiter.check("1.2.3.4", t0 + 3_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBe(57);

    // Different IP stays unaffected
    expect(limiter.check("5.6.7.8", t0 + 3_000).allowed).toBe(true);

    // After sliding window passes oldest request, IP is allowed again
    expect(limiter.check("1.2.3.4", t0 + 61_000).allowed).toBe(true);
  });

  it("extracts client IP from x-forwarded-for or x-real-ip", () => {
    const forwarded = new Headers({
      "x-forwarded-for": "203.0.113.5, 10.0.0.1",
    });
    expect(extractClientIp(forwarded)).toBe("203.0.113.5");

    const real = new Headers({ "x-real-ip": "198.51.100.4" });
    expect(extractClientIp(real)).toBe("198.51.100.4");

    expect(extractClientIp(new Headers())).toBe("unknown");
  });
});
