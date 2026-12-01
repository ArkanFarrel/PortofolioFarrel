import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { contactRateLimiter } from "@/lib/rate-limit";

function buildRequest(
  body: unknown,
  options?: { contentType?: string; ip?: string },
): Request {
  const headers = new Headers({
    "content-type": options?.contentType ?? "application/json",
    "x-forwarded-for": options?.ip ?? "203.0.113.99",
  });
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/contact route handler", () => {
  beforeEach(() => {
    contactRateLimiter.reset();
  });

  it("rejects non-JSON requests with 415", async () => {
    const res = await POST(
      buildRequest("plain text", { contentType: "text/plain" }),
    );
    expect(res.status).toBe(415);
  });

  it("rejects payloads larger than 10 KB with 413", async () => {
    const res = await POST(
      buildRequest({
        name: "Alice",
        email: "alice@example.com",
        subject: "Huge",
        message: "x".repeat(11_000),
      }),
    );
    expect(res.status).toBe(413);
  });

  it("returns 400 with fieldErrors for invalid input", async () => {
    const res = await POST(
      buildRequest({
        name: "",
        email: "bad",
        subject: "a",
        message: "tiny",
        startedAt: Date.now() - 5_000,
      }),
    );
    expect(res.status).toBe(400);
    const json = (await res.json()) as {
      ok: boolean;
      fieldErrors: Record<string, string>;
    };
    expect(json.ok).toBe(false);
    expect(json.fieldErrors.email).toBe("emailInvalid");
  });

  it("silently accepts honeypot and too-fast submissions without consuming rate limit", async () => {
    const honeyRes = await POST(
      buildRequest({
        name: "Bot",
        email: "bot@example.com",
        subject: "Spam",
        message: "Automated submission content.",
        website: "https://spam.example",
        startedAt: Date.now() - 5_000,
      }),
    );
    expect(honeyRes.status).toBe(200);

    const fastRes = await POST(
      buildRequest({
        name: "Bot",
        email: "bot@example.com",
        subject: "Fast",
        message: "Submitted way too fast.",
        startedAt: Date.now() - 500,
      }),
    );
    expect(fastRes.status).toBe(200);
  });

  it("rate limits after 5 valid requests per IP with 429 and Retry-After", async () => {
    const payload = {
      name: "Sari",
      email: "sari@startup.id",
      subject: "Project collaboration",
      message: "Would love to discuss a web engineering role.",
      startedAt: Date.now() - 5_000,
    };

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(buildRequest(payload, { ip: "198.51.100.77" }));
      expect(res.status).toBe(200);
    }

    const sixth = await POST(buildRequest(payload, { ip: "198.51.100.77" }));
    expect(sixth.status).toBe(429);
    expect(Number(sixth.headers.get("retry-after"))).toBeGreaterThan(0);
  });
});
