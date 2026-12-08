import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { createSubmission, setSubmissionNotified } from "@/lib/db/submissions";
import { clientAddress, hashAddress, isRateLimited } from "@/lib/request";

/**
 * Contact endpoint.
 *
 * The form never sends medical information: it is a request channel only.
 *
 * Every accepted request is written to the database of the practice — that
 * is the record the practitioner reads. The e-mail notification is a
 * convenience on top of it: if no provider is configured, or if the provider
 * is down, the request is still stored and the visitor still gets an answer.
 */

const MAX_LENGTHS = {
  name: 120,
  email: 160,
  phone: 40,
  subject: 160,
  message: 4000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9 ()().\-]{6,}$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  consent?: unknown;
  /** Honeypot: a hidden field that must stay empty. */
  website?: unknown;
  /** Locale of the form, used to answer the visitor in his language. */
  locale?: unknown;
};

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Very small HTML escaper, used when building the e-mail body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Details the visitor can use when the site cannot record the request. */
function contactFallback() {
  return {
    email: siteConfig.contact.email,
    whatsapp: siteConfig.contact.whatsappDisplay,
  };
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400 },
    );
  }

  // Honeypot — silently accept so bots do not retry.
  if (asString(payload.website).length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = asString(payload.name);
  const email = asString(payload.email);
  const phone = asString(payload.phone);
  const subject = asString(payload.subject);
  const message = asString(payload.message);
  const locale = asString(payload.locale) || "fr";
  const consent = payload.consent === true || payload.consent === "true";

  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "required";
  if (name.length > MAX_LENGTHS.name) errors.name = "too_long";
  if (!EMAIL_RE.test(email)) errors.email = "invalid";
  if (email.length > MAX_LENGTHS.email) errors.email = "too_long";
  if (phone.length > 0 && !PHONE_RE.test(phone)) errors.phone = "invalid";
  if (phone.length > MAX_LENGTHS.phone) errors.phone = "too_long";
  if (subject.length > MAX_LENGTHS.subject) errors.subject = "too_long";
  if (message.length < 10) errors.message = "too_short";
  if (message.length > MAX_LENGTHS.message) errors.message = "too_long";
  if (!consent) errors.consent = "required";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Spam guard: an address that already sent several messages waits.
  const ipHash = hashAddress(clientAddress(request));
  if (isRateLimited(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", fallback: contactFallback() },
      { status: 429 },
    );
  }

  // The database is the source of truth: the request is recorded first.
  // The endpoint only answers to POST, so it always runs at request time.
  let submissionId: number;
  try {
    const submission = createSubmission({
      name,
      email,
      phone,
      subject,
      message,
      locale,
      ipHash,
    });
    submissionId = submission.id;
  } catch (error) {
    console.error("[contact] unable to store the request", error);
    return NextResponse.json(
      { ok: false, error: "storage_unavailable", fallback: contactFallback() },
      { status: 503 },
    );
  }

  // The notification is a convenience: a failure does not lose the request.
  const to = process.env.CONTACT_EMAIL_TO ?? siteConfig.contact.email;
  const from = process.env.CONTACT_EMAIL_FROM;

  if (from) {
    const html = [
      `<h2>Nouvelle demande de contact</h2>`,
      `<p><strong>Nom :</strong> ${escapeHtml(name)}</p>`,
      `<p><strong>E-mail :</strong> ${escapeHtml(email)}</p>`,
      `<p><strong>Téléphone :</strong> ${escapeHtml(phone || "—")}</p>`,
      `<p><strong>Objet :</strong> ${escapeHtml(subject || "—")}</p>`,
      `<hr />`,
      `<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
    ].join("\n");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY ?? ""}`,
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `[Site] ${subject || "Demande de contact"} — ${name}`,
          html,
        }),
      });

      setSubmissionNotified(submissionId, response.ok);

      if (!response.ok) {
        console.error(
          `[contact] the notification could not be sent (status ${response.status})`,
        );
      }
    } catch (error) {
      console.error("[contact] the notification could not be sent", error);
      setSubmissionNotified(submissionId, false);
    }
  }

  return NextResponse.json({ ok: true, id: submissionId }, { status: 201 });
}
