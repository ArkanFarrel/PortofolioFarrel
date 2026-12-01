import { describe, expect, it } from "vitest";
import {
  contactFormSchema,
  contactPayloadSchema,
} from "@/lib/validation/contact";

describe("contact validation schemas", () => {
  it("accepts and trims valid contact submissions", () => {
    const parsed = contactFormSchema.safeParse({
      name: "  Sari Founder  ",
      email: "  sari@startup.id  ",
      subject: "  MVP collaboration  ",
      message: "  Looking to build a web application using Next.js.  ",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name).toBe("Sari Founder");
      expect(parsed.data.email).toBe("sari@startup.id");
    }
  });

  it("rejects empty or invalid fields with typed error keys", () => {
    const parsed = contactFormSchema.safeParse({
      name: "",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const map: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!map[key]) {
          map[key] = issue.message;
        }
      }
      expect(map.name).toBe("nameRequired");
      expect(map.email).toBe("emailInvalid");
      expect(map.subject).toBe("subjectTooShort");
      expect(map.message).toBe("messageTooShort");
    }
  });

  it("defaults optional honeypot and locale on server payload", () => {
    const parsed = contactPayloadSchema.safeParse({
      name: "Daniel",
      email: "daniel@company.com",
      subject: "Interview follow-up",
      message: "Enjoyed reviewing your architecture case studies.",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.website).toBe("");
      expect(parsed.data.locale).toBe("en");
    }
  });
});
