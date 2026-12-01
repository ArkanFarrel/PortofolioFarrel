import "server-only";
import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validation/contact";

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildContactEmailBodies(data: ContactFormValues): {
  text: string;
  html: string;
} {
  const text = [
    "New message from FARREL.DEV portfolio",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message).replaceAll("\n", "<br />");

  const html = [
    '<div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #080808; line-height: 1.6; max-width: 600px;">',
    '  <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #6E6C65;">FARREL.DEV Portfolio Inquiry</p>',
    `  <h1 style="font-size: 20px; margin: 8px 0 16px;">${safeSubject}</h1>`,
    `  <p><strong>From:</strong> ${safeName} (${safeEmail})</p>`,
    '  <hr style="border: 0; border-top: 1px solid #D8D5CB; margin: 20px 0;" />',
    `  <p>${safeMessage}</p>`,
    "</div>",
  ].join("\n");

  return { text, html };
}

export interface SendEmailResult {
  ok: boolean;
  mode: "resend" | "dev-fallback";
  error?: string;
}

export function stripOuterQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function normalizeFromAddress(raw: string): string {
  const cleaned = stripOuterQuotes(raw);
  const match = cleaned.match(/^(.+?)\s*<([^<>]+)>$/);
  if (!match) {
    return cleaned;
  }

  const rawDisplayName = match[1].trim();
  const emailAddress = match[2].trim();
  if (!rawDisplayName) {
    return emailAddress;
  }

  const alreadyQuoted =
    rawDisplayName.length >= 2 &&
    rawDisplayName.startsWith('"') &&
    rawDisplayName.endsWith('"');

  if (alreadyQuoted) {
    return `${rawDisplayName} <${emailAddress}>`;
  }

  if (/[.,:;()[\]@\\"]/.test(rawDisplayName)) {
    const escaped = rawDisplayName.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
    return `"${escaped}" <${emailAddress}>`;
  }

  return `${rawDisplayName} <${emailAddress}>`;
}

export async function sendContactEmail(
  data: ContactFormValues,
): Promise<SendEmailResult> {
  const apiKey = stripOuterQuotes(process.env.RESEND_API_KEY ?? "");
  const toEmail = stripOuterQuotes(process.env.CONTACT_TO_EMAIL ?? "");
  const rawFromEmail = process.env.CONTACT_FROM_EMAIL ?? "";
  const fromEmail = normalizeFromAddress(rawFromEmail);

  const missingVars: string[] = [];
  if (!apiKey) missingVars.push("RESEND_API_KEY");
  if (!toEmail) missingVars.push("CONTACT_TO_EMAIL");
  if (!fromEmail) missingVars.push("CONTACT_FROM_EMAIL");

  if (missingVars.length > 0) {
    if (process.env.NODE_ENV !== "production" || process.env.CONTACT_ALLOW_FALLBACK === "true") {
      console.info(
        "[contact] Resend environment variables not configured; accepted message in local fallback mode.",
      );
      return { ok: true, mode: "dev-fallback" };
    }

    console.error(
      "[contact] Missing required email environment variables:",
      missingVars.join(", "),
    );
    return {
      ok: false,
      mode: "resend",
      error: "missing_email_configuration",
    };
  }

  const resend = new Resend(apiKey);
  const { text, html } = buildContactEmailBodies(data);

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: data.email,
      subject: `[FARREL.DEV] ${data.subject}`,
      text,
      html,
    });

    if (response.error) {
      console.error("[contact] Resend delivery failed:", {
        name: response.error.name,
        statusCode: response.error.statusCode,
        message: response.error.message,
      });
      return {
        ok: false,
        mode: "resend",
        error: "delivery_failed",
      };
    }

    return { ok: true, mode: "resend" };
  } catch (error) {
    console.error(
      "[contact] Resend request threw an unexpected error:",
      error instanceof Error ? error.message : String(error),
    );
    return {
      ok: false,
      mode: "resend",
      error: "delivery_failed",
    };
  }
}
