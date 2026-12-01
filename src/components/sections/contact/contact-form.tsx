"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import {
  contactFormSchema,
  isContactValidationKey,
  type ContactFormValues,
} from "@/lib/validation/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormProps {
  lang: Locale;
  labels: Dictionary["contact"]["form"];
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export function ContactForm({ lang, labels }: ContactFormProps) {
  const [submitState, setSubmitState] = React.useState<SubmitState>({
    status: "idle",
  });
  const [honeypot, setHoneypot] = React.useState("");
  const startedAtRef = React.useRef<number>(0);

  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onSubmit",
    shouldFocusError: true,
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const translateError = (rawMessage?: string): string | undefined => {
    if (!rawMessage) {
      return undefined;
    }
    if (isContactValidationKey(rawMessage)) {
      return labels.validation[rawMessage];
    }
    return rawMessage;
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          website: honeypot,
          startedAt: startedAtRef.current || Date.now() - 5000,
          locale: lang,
        }),
      });

      if (response.ok) {
        setSubmitState({ status: "success" });
        reset();
        setHoneypot("");
        startedAtRef.current = Date.now();
        return;
      }

      if (response.status === 429) {
        setSubmitState({
          status: "error",
          message: labels.errorRateLimit,
        });
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        fieldErrors?: Record<string, string>;
      } | null;

      if (response.status === 400 && payload?.fieldErrors) {
        for (const [field, code] of Object.entries(payload.fieldErrors)) {
          if (
            field === "name" ||
            field === "email" ||
            field === "subject" ||
            field === "message"
          ) {
            setError(field, { message: code });
          }
        }
        setSubmitState({ status: "idle" });
        return;
      }

      setSubmitState({
        status: "error",
        message: labels.errorGeneric,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: labels.errorGeneric,
      });
    }
  };

  const isSubmitting = submitState.status === "submitting";
  const nameError = translateError(errors.name?.message);
  const emailError = translateError(errors.email?.message);
  const subjectError = translateError(errors.subject?.message);
  const messageError = translateError(errors.message?.message);

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      noValidate
      className="space-y-6 rounded-sm border border-border bg-surface p-6 md:p-8"
    >
      {/* Hidden honeypot field for basic spam filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">{labels.nameLabel}</Label>
          <Input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "contact-name-error" : undefined}
            disabled={isSubmitting}
            {...register("name")}
          />
          {nameError ? (
            <p
              id="contact-name-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {nameError}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">{labels.emailLabel}</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "contact-email-error" : undefined}
            disabled={isSubmitting}
            {...register("email")}
          />
          {emailError ? (
            <p
              id="contact-email-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {emailError}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-subject">{labels.subjectLabel}</Label>
        <Input
          id="contact-subject"
          type="text"
          placeholder={labels.subjectPlaceholder}
          aria-invalid={Boolean(subjectError)}
          aria-describedby={subjectError ? "contact-subject-error" : undefined}
          disabled={isSubmitting}
          {...register("subject")}
        />
        {subjectError ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {subjectError}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">{labels.messageLabel}</Label>
        <Textarea
          id="contact-message"
          placeholder={labels.messagePlaceholder}
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? "contact-message-error" : undefined}
          disabled={isSubmitting}
          {...register("message")}
        />
        {messageError ? (
          <p
            id="contact-message-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {messageError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 pt-1">
        <div>
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2
                  className="motion-safe:animate-spin"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{labels.sendingCta}</span>
              </>
            ) : (
              <>
                <span>{labels.submitCta}</span>
                <Send strokeWidth={1.5} aria-hidden="true" />
              </>
            )}
          </Button>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {submitState.status === "success" ? (
            <div
              role="status"
              className="flex items-start gap-3 rounded-sm border border-brand-strong/40 bg-background p-4"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-strong"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-sans text-sm font-semibold text-foreground">
                  {labels.successTitle}
                </p>
                <p className="text-sm text-muted-foreground">
                  {labels.successDescription}
                </p>
              </div>
            </div>
          ) : null}

          {submitState.status === "error" ? (
            <div
              role="alert"
              className="rounded-sm border border-destructive/50 bg-background p-4"
            >
              <p className="font-sans text-sm font-semibold text-destructive">
                {labels.errorTitle}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {submitState.message}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
