import { z } from "zod";

export type ContactValidationKey =
  | "nameRequired"
  | "nameTooShort"
  | "emailInvalid"
  | "subjectRequired"
  | "subjectTooShort"
  | "messageRequired"
  | "messageTooShort";

export const CONTACT_LIMITS = {
  maxPayloadBytes: 10 * 1024,
  minFillTimeMs: 3000,
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  subjectMin: 3,
  subjectMax: 160,
  messageMin: 10,
  messageMax: 4000,
} as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: "nameRequired" })
    .min(CONTACT_LIMITS.nameMin, { error: "nameTooShort" })
    .max(CONTACT_LIMITS.nameMax, { error: "nameTooShort" }),
  email: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.emailMax, { error: "emailInvalid" })
    .email({ error: "emailInvalid" }),
  subject: z
    .string()
    .trim()
    .min(1, { error: "subjectRequired" })
    .min(CONTACT_LIMITS.subjectMin, { error: "subjectTooShort" })
    .max(CONTACT_LIMITS.subjectMax, { error: "subjectTooShort" }),
  message: z
    .string()
    .trim()
    .min(1, { error: "messageRequired" })
    .min(CONTACT_LIMITS.messageMin, { error: "messageTooShort" })
    .max(CONTACT_LIMITS.messageMax, { error: "messageTooShort" }),
});

export const contactPayloadSchema = contactFormSchema.extend({
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().finite().optional(),
  locale: z.enum(["en", "id"]).optional().default("en"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export function isContactValidationKey(
  value: string,
): value is ContactValidationKey {
  return (
    value === "nameRequired" ||
    value === "nameTooShort" ||
    value === "emailInvalid" ||
    value === "subjectRequired" ||
    value === "subjectTooShort" ||
    value === "messageRequired" ||
    value === "messageTooShort"
  );
}
