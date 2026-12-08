"use client";

import { useState, type FormEvent } from "react";
import { getDictionary, type Locale } from "@/i18n";
import { siteConfig } from "@/config/site";

type ContactFormProps = {
  locale: Locale;
};

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "message" | "consent", string>
>;

export function ContactForm({ locale }: ContactFormProps) {
  const dictionary = getDictionary(locale);
  const form = dictionary.contact.form;

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [deliveryFallback, setDeliveryFallback] = useState<{
    email: string;
    whatsapp: string;
  } | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setDeliveryFallback(null);

    const formElement = event.currentTarget;
    const data = new FormData(formElement);

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
      locale,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        ok: boolean;
        errors?: FieldErrors;
        fallback?: { email: string; whatsapp: string };
      };

      if (result.ok) {
        setStatus("success");
        formElement.reset();
        return;
      }

      if (result.errors) setErrors(result.errors);
      if (result.fallback) setDeliveryFallback(result.fallback);
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal-200 bg-teal-50 p-8 text-center dark:border-teal-800/60 dark:bg-teal-900/25"
      >
        <h3 className="font-serif text-xl text-navy-900 dark:text-teal-100">
          {form.successTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
          {form.successBody}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-teal-700 underline underline-offset-4 dark:text-teal-200"
        >
          {dictionary.common.retry}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {status === "error" ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200"
        >
          <p className="font-medium">{form.errorTitle}</p>
          <p className="mt-1">{form.errorBody}</p>
          {deliveryFallback ? (
            <p className="mt-3">
              <a
                href={`mailto:${deliveryFallback.email}`}
                className="font-medium underline underline-offset-4"
              >
                {deliveryFallback.email}
              </a>{" "}
              ·{" "}
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline underline-offset-4"
              >
                {deliveryFallback.whatsapp}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          name="name"
          label={form.name}
          placeholder={form.namePlaceholder}
          autoComplete="name"
          error={errors.name}
          errorText={form.required}
        />
        <Field
          id="email"
          name="email"
          type="email"
          label={form.email}
          placeholder={form.emailPlaceholder}
          autoComplete="email"
          error={errors.email}
          errorText={form.invalidEmail}
        />
        <Field
          id="phone"
          name="phone"
          type="tel"
          label={`${form.phone} ${form.optional}`}
          placeholder={form.phonePlaceholder}
          autoComplete="tel"
          error={errors.phone}
          errorText={form.invalidPhone}
        />
        <Field
          id="subject"
          name="subject"
          label={`${form.subject} ${form.optional}`}
          placeholder={form.subjectPlaceholder}
        />
      </div>

      <Field
        id="message"
        name="message"
        label={form.message}
        placeholder={form.messagePlaceholder}
        multiline
        error={errors.message}
        errorText={form.tooShort}
      />

      {/* Honeypot: hidden from humans, tempting for bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 size-4 shrink-0 rounded border-ink-300 accent-navy-800"
          required
        />
        <span>
          {form.consent}{" "}
          <a
            href={`/${locale}/privacy`}
            className="font-medium text-teal-700 underline underline-offset-4 dark:text-teal-300"
          >
            {form.privacyLink}
          </a>
          .
        </span>
      </label>
      {errors.consent ? (
        <p className="text-sm text-red-600 dark:text-red-400">{form.consentRequired}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? form.submitting : form.submit}
      </button>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  multiline?: boolean;
  error?: string;
  errorText?: string;
};

function Field({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  multiline = false,
  error,
  errorText,
}: FieldProps) {
  const shared =
    "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-teal-400 dark:border-ink-800 dark:bg-ink-900/70 dark:text-ink-100";

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-ink-800 dark:text-ink-100"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          className={`${shared} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          className={shared}
        />
      )}
      {error ? (
        <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errorText}</p>
      ) : null}
    </div>
  );
}
