"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

type FieldName = "fullName" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "fullName" && trimmed.length < 2) {
    return "Please enter your full name (at least 2 characters).";
  }
  if (field === "email" && !EMAIL_REGEX.test(trimmed)) {
    return "Enter an email address in the format you@example.com.";
  }
  if (field === "subject" && trimmed.length < 3) {
    return "Please provide a subject (at least 3 characters).";
  }
  if (field === "message" && trimmed.length < 15) {
    return "Please enter a message of at least 15 characters.";
  }
  return undefined;
}

export function Contact() {
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot
  });

  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    message: string;
    deliveryId?: string;
    showDirectMailFallback?: boolean;
  }>({ type: "idle", message: "" });

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (field: FieldName | "website", nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== "website" && errors[field]) {
      const nextErr = validateField(field, nextValue);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
    if (submitState.type !== "idle") {
      setSubmitState({ type: "idle", message: "" });
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    (["fullName", "email", "subject", "message"] as FieldName[]).forEach(
      (field) => {
        const err = validateField(field, values[field]);
        if (err) nextErrors[field] = err;
      }
    );

    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.subject) subjectRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      setSubmitState({
        type: "error",
        message: "Please fix the highlighted fields above before submitting.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        configured?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitState({
          type: "error",
          message:
            payload.error ||
            "Unable to deliver your message right now. Please try direct email.",
          showDirectMailFallback: response.status >= 500 || payload.configured === false,
        });
        return;
      }

      setSubmitState({
        type: "success",
        message:
          payload.message || "Your message has been delivered successfully.",
        deliveryId: payload.id,
      });
      setValues({
        fullName: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      setTouched({});
      setErrors({});
    } catch {
      setSubmitState({
        type: "error",
        message:
          "Network error submitting the form. Please retry or email directly.",
        showDirectMailFallback: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    values.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${values.fullName}\nEmail: ${values.email}\n\n${values.message}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="offscreen-section bg-[#080B12] py-20 sm:py-24"
    >
      <Container>
        <div className="rounded-3xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 sm:p-10 lg:p-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <SectionHeading
                  id="contact-heading"
                  eyebrow="07 // CONTACT"
                  title="Let's Connect and Build Something."
                  description="Open to discussing Data Engineering, Cloud Platforms, Distributed Systems, AI applications and engineering opportunities."
                />
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-h-14 items-center justify-between rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-3 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold">Email</span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {PROFILE.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-between rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-3 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-[#38BDF8]" />
                    <span>
                      <span className="block font-semibold">GitHub</span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        github.com/qazinalam
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-between rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-3 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
                    <span>
                      <span className="block font-semibold">LinkedIn</span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        linkedin.com/in/qazinalam
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] p-6 sm:p-8 lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                method="POST"
                action="/api/contact"
                noValidate
                aria-labelledby="contact-form-heading"
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="contact-form-heading"
                    className="text-lg font-bold text-[#F8FAFC]"
                  >
                    Send a Message
                  </h3>
                  <span className="rounded-md border border-[rgba(148,163,184,0.2)] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]">
                    POST /api/contact · Resend
                  </span>
                </div>

                {/* Honeypot field hidden from human users & assistive tech */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-fullName"
                      className="text-sm font-medium text-[#F8FAFC]"
                    >
                      Name <span className="text-[#38BDF8]" aria-hidden="true">*</span>
                    </label>
                    <span id="contact-fullName-hint" className="text-xs text-[#94A3B8]">
                      Minimum 2 characters
                    </span>
                    <input
                      ref={fullNameRef}
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      enterKeyHint="next"
                      value={values.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      onBlur={() => handleBlur("fullName")}
                      aria-invalid={Boolean(touched.fullName && errors.fullName)}
                      aria-describedby={
                        touched.fullName && errors.fullName
                          ? "contact-fullName-hint contact-fullName-error"
                          : "contact-fullName-hint"
                      }
                      placeholder="Your full name"
                      className={`field-input min-h-12 rounded-xl border bg-[#080B12] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 ${
                        touched.fullName && errors.fullName
                          ? "user-invalid-fallback border-[#F87171]"
                          : "border-[rgba(148,163,184,0.18)]"
                      }`}
                    />
                    {touched.fullName && errors.fullName ? (
                      <p
                        id="contact-fullName-error"
                        className="flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-medium text-[#F8FAFC]"
                    >
                      Email <span className="text-[#38BDF8]" aria-hidden="true">*</span>
                    </label>
                    <span id="contact-email-hint" className="text-xs text-[#94A3B8]">
                      Format: you@example.com
                    </span>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={160}
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={
                        touched.email && errors.email
                          ? "contact-email-hint contact-email-error"
                          : "contact-email-hint"
                      }
                      placeholder="you@example.com"
                      className={`field-input min-h-12 rounded-xl border bg-[#080B12] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 ${
                        touched.email && errors.email
                          ? "user-invalid-fallback border-[#F87171]"
                          : "border-[rgba(148,163,184,0.18)]"
                      }`}
                    />
                    {touched.email && errors.email ? (
                      <p
                        id="contact-email-error"
                        className="flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-sm font-medium text-[#F8FAFC]"
                  >
                    Subject <span className="text-[#38BDF8]" aria-hidden="true">*</span>
                  </label>
                  <span id="contact-subject-hint" className="text-xs text-[#94A3B8]">
                    Topic such as Data Engineering role, architecture consulting, or collaboration
                  </span>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={140}
                    enterKeyHint="next"
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    onBlur={() => handleBlur("subject")}
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={
                      touched.subject && errors.subject
                        ? "contact-subject-hint contact-subject-error"
                        : "contact-subject-hint"
                    }
                    placeholder="Data Engineering Opportunity"
                    className={`field-input min-h-12 rounded-xl border bg-[#080B12] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 ${
                      touched.subject && errors.subject
                        ? "user-invalid-fallback border-[#F87171]"
                        : "border-[rgba(148,163,184,0.18)]"
                    }`}
                  />
                  {touched.subject && errors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-[#F8FAFC]"
                  >
                    Message <span className="text-[#38BDF8]" aria-hidden="true">*</span>
                  </label>
                  <span id="contact-message-hint" className="text-xs text-[#94A3B8]">
                    Minimum 15 characters
                  </span>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    required
                    minLength={15}
                    maxLength={2500}
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      touched.message && errors.message
                        ? "contact-message-hint contact-message-error"
                        : "contact-message-hint"
                    }
                    placeholder="Share details about the engineering role, data platform, or project..."
                    className={`field-input rounded-xl border bg-[#080B12] px-3.5 py-3 text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 ${
                      touched.message && errors.message
                        ? "user-invalid-fallback border-[#F87171]"
                        : "border-[rgba(148,163,184,0.18)]"
                    }`}
                  />
                  {touched.message && errors.message ? (
                    <p
                      id="contact-message-error"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#080B12] transition-colors hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <div aria-live="polite" className="min-h-6">
                  {submitState.type === "success" ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#22C55E]/35 bg-[#22C55E]/10 p-4 text-xs text-emerald-200">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">{submitState.message}</p>
                        {submitState.deliveryId ? (
                          <p className="mt-0.5 font-mono text-[11px] text-emerald-300/80">
                            Delivery ID: {submitState.deliveryId}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  {submitState.type === "error" ? (
                    <div
                      role="alert"
                      className="space-y-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs text-rose-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                          aria-hidden="true"
                        />
                        <p>{submitState.message}</p>
                      </div>
                      {submitState.showDirectMailFallback ? (
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#080B12] hover:bg-sky-300"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Email Client ({PROFILE.email})</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
