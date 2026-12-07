export interface ContactRequestBody {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_REQUEST_BYTES = 16 * 1024;
const rateLimitStore = new Map<string, RateLimitRecord>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export async function handleContactSubmission(request: Request): Promise<{
  status: number;
  body: Record<string, unknown>;
  headers?: Record<string, string>;
}> {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return {
      status: 429,
      headers: { "Retry-After": String(rateLimit.retryAfterSec) },
      body: {
        ok: false,
        error: "Too many messages sent recently. Please wait and try again.",
      },
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > MAX_REQUEST_BYTES) {
      return {
        status: 413,
        body: { ok: false, error: "Request payload exceeds size limit." },
      };
    }
  }

  let body: ContactRequestBody;
  try {
    const rawText = await request.text();
    if (new TextEncoder().encode(rawText).length > MAX_REQUEST_BYTES) {
      return {
        status: 413,
        body: { ok: false, error: "Request payload exceeds size limit." },
      };
    }
    body = JSON.parse(rawText) as ContactRequestBody;
  } catch {
    return {
      status: 400,
      body: { ok: false, error: "Invalid request payload." },
    };
  }

  // Honeypot spam filter
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return {
      status: 200,
      body: { ok: true, id: "filtered", message: "Submission received." },
    };
  }

  const fullName = sanitizeSingleLine(body.fullName, 100);
  const email = sanitizeSingleLine(body.email, 160);
  const subject = sanitizeSingleLine(body.subject, 140);
  const message = sanitizeMultiline(body.message, 2500);

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName =
      "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email =
      "Enter a valid email address in the format you@example.com.";
  }
  if (subject.length < 3) {
    fieldErrors.subject =
      "Please provide a subject (at least 3 characters).";
  }
  if (message.length < 15) {
    fieldErrors.message =
      "Please enter a message of at least 15 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 422,
      body: {
        ok: false,
        error: "Please fix the highlighted fields before submitting.",
        fieldErrors,
      },
    };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!resendApiKey || !contactEmail || !contactFromEmail) {
    return {
      status: 503,
      body: {
        ok: false,
        configured: false,
        error:
          "Transactional email delivery is not configured yet (RESEND_API_KEY, CONTACT_EMAIL, and CONTACT_FROM_EMAIL must be set on the server).",
      },
    };
  }

  if (!EMAIL_PATTERN.test(contactEmail)) {
    console.error("[contact-api] Invalid CONTACT_EMAIL server configuration.");
    return {
      status: 500,
      body: {
        ok: false,
        configured: false,
        error: "Server recipient configuration is invalid.",
      },
    };
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactEmail],
        reply_to: email,
        subject: `[Portfolio Contact] ${subject}`,
        text: [
          `New message from Qazi Noman Alam Portfolio`,
          `Name: ${fullName}`,
          `Reply-To: ${email}`,
          `Subject: ${subject}`,
          ``,
          message,
        ].join("\n"),
      }),
    });

    if (!resendResponse.ok) {
      console.error("[contact-api] Email provider error", {
        status: resendResponse.status,
      });
      return {
        status: 502,
        body: {
          ok: false,
          configured: true,
          error:
            "The email delivery service could not send your message right now. Please try again or email directly.",
        },
      };
    }

    const result = (await resendResponse.json()) as { id?: string };

    console.info("[contact-api] Message delivered", {
      id: result.id ?? "confirmed",
      timestamp: new Date().toISOString(),
    });

    return {
      status: 200,
      body: {
        ok: true,
        id: result.id ?? "confirmed",
        message: "Your message has been delivered successfully.",
      },
    };
  } catch {
    console.error("[contact-api] Network failure calling email provider.");
    return {
      status: 502,
      body: {
        ok: false,
        configured: true,
        error:
          "Network error reaching the email provider. Please retry or use direct email.",
      },
    };
  }
}
