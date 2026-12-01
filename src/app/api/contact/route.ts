import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email/send-contact-email";
import { contactRateLimiter, extractClientIp } from "@/lib/rate-limit";
import {
  CONTACT_LIMITS,
  contactPayloadSchema,
} from "@/lib/validation/contact";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, code: "unsupported_media_type" },
      { status: 415 },
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredSize = Number.parseInt(contentLengthHeader, 10);
    if (!Number.isNaN(declaredSize) && declaredSize > CONTACT_LIMITS.maxPayloadBytes) {
      return NextResponse.json(
        { ok: false, code: "payload_too_large" },
        { status: 413 },
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_body" },
      { status: 400 },
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > CONTACT_LIMITS.maxPayloadBytes) {
    return NextResponse.json(
      { ok: false, code: "payload_too_large" },
      { status: 413 },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json" },
      { status: 400 },
    );
  }

  // Silent spam checks before validation or rate limit feedback to avoid probing.
  if (parsedJson && typeof parsedJson === "object") {
    const candidate = parsedJson as Record<string, unknown>;
    const honeypot =
      typeof candidate.website === "string" ? candidate.website.trim() : "";
    const startedAt =
      typeof candidate.startedAt === "number" ? candidate.startedAt : undefined;
    const elapsedMs =
      startedAt !== undefined ? Date.now() - startedAt : CONTACT_LIMITS.minFillTimeMs;

    if (honeypot.length > 0 || (startedAt !== undefined && elapsedMs < CONTACT_LIMITS.minFillTimeMs)) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  const validation = contactPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      { ok: false, code: "validation_error", fieldErrors },
      { status: 400 },
    );
  }

  const clientIp = extractClientIp(request.headers);
  const limit = contactRateLimiter.check(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, code: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      },
    );
  }

  const result = await sendContactEmail({
    name: validation.data.name,
    email: validation.data.email,
    subject: validation.data.subject,
    message: validation.data.message,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, code: "delivery_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
