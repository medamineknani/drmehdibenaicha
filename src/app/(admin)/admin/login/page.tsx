import Link from "next/link";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  isValidSession,
  sessionSecret,
} from "@/lib/admin-session";
import { adminPassword } from "@/lib/admin-session";

/**
 * Login of the practitioner area.
 *
 * The area stays closed when no password is configured: a deployment can
 * therefore never expose the contact requests by accident.
 */

export const instant = false;

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // The page waits for the request: the session and the current time are read
  // at request time, never during a prerendering.
  await connection();

  const store = await cookies();
  const password = adminPassword();
  const secret = sessionSecret();

  if (!password || !secret) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-16">
        <h1 className="font-serif text-3xl text-navy-900 dark:text-ink-50">
          Espace praticien désactivé
        </h1>
        <p className="mt-4 leading-relaxed text-ink-600 dark:text-ink-300">
          Aucun mot de passe n’est configuré sur ce serveur. Définissez la
          variable d’environnement <code>ADMIN_PASSWORD</code> pour ouvrir
          l’accès aux demandes de contact.
        </p>
        <Link
          href="/fr"
          className="mt-8 text-sm font-medium text-teal-700 underline underline-offset-4 dark:text-teal-300"
        >
          Retour au site
        </Link>
      </main>
    );
  }

  if (isValidSession(store.get(ADMIN_COOKIE)?.value, secret)) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
        Espace praticien
      </p>
      <h1 className="font-serif mt-3 text-3xl text-navy-900 dark:text-ink-50">
        Dr M. Ben Aicha
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
        Accès réservé aux demandes de contact reçues par le site.
      </p>

      <form method="post" action="/api/admin/login" className="mt-8 space-y-4">
        <label className="block text-sm font-medium text-ink-700 dark:text-ink-200">
          Mot de passe
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            autoFocus
            className="mt-2 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-200 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100"
          />
        </label>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200"
          >
            Mot de passe incorrect.
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-xl bg-navy-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Se connecter
        </button>
      </form>

      <Link
        href="/fr"
        className="mt-8 text-sm text-ink-500 underline underline-offset-4 hover:text-navy-800 dark:text-ink-400"
      >
        Retour au site
      </Link>
    </main>
  );
}
