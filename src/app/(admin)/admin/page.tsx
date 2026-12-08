import Link from "next/link";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  isValidSession,
  sessionSecret,
} from "@/lib/admin-session";
import {
  countSubmissions,
  listSubmissions,
  type SubmissionStatus,
} from "@/lib/db/submissions";
import { AdminDeleteForm } from "@/components/admin-delete-form";

/**
 * Requests received through the contact form.
 *
 * This page reads the database of the practice: it is the record of every
 * message sent from the website.
 */

export const instant = false;

export const metadata = {
  robots: { index: false, follow: false },
};

const FILTERS: { key: SubmissionStatus | "all"; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "new", label: "Nouvelles" },
  { key: "read", label: "Traitées" },
  { key: "archived", label: "Archivées" },
];

const STATUS_LABEL: Record<SubmissionStatus, string> = {
  new: "Nouvelle",
  read: "Traitée",
  archived: "Archivée",
};

const STATUS_STYLE: Record<SubmissionStatus, string> = {
  new: "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-900/30 dark:text-teal-200 dark:border-teal-800/60",
  read: "bg-ink-100 text-ink-700 border-ink-200 dark:bg-ink-900 dark:text-ink-300 dark:border-ink-800",
  archived: "bg-ink-100 text-ink-500 border-ink-200 dark:bg-ink-900 dark:text-ink-400 dark:border-ink-800",
};

/** The practice works in Tunisian time, whatever the time zone of the server. */
const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Tunis",
});

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  // The page waits for the request: the session and the current time are read
  // at request time, and the requests are never read from a prerendered copy
  // of the database.
  await connection();

  const store = await cookies();
  const secret = sessionSecret();

  if (!secret || !isValidSession(store.get(ADMIN_COOKIE)?.value, secret)) {
    redirect("/admin/login");
  }

  const { status } = await searchParams;
  const filter = FILTERS.some((entry) => entry.key === status)
    ? (status as SubmissionStatus | "all")
    : "all";

  const submissions = listSubmissions(
    filter === "all" ? undefined : { status: filter },
  );
  const total = countSubmissions();
  const newCount = countSubmissions("new");

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-6 dark:border-ink-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
            Espace praticien
          </p>
          <h1 className="font-serif mt-2 text-3xl text-navy-900 dark:text-ink-50">
            Demandes de contact
          </h1>
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
            {total} demande{total > 1 ? "s" : ""} au total
            {newCount > 0 ? ` · ${newCount} nouvelle${newCount > 1 ? "s" : ""}` : ""}
          </p>
        </div>
        <form method="post" action="/api/admin/logout">
          <button
            type="submit"
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-navy-800 hover:text-navy-800 dark:border-ink-800 dark:text-ink-200 dark:hover:border-ink-50"
          >
            Se déconnecter
          </button>
        </form>
      </header>

      <nav className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((entry) => (
          <Link
            key={entry.key}
            href={entry.key === "all" ? "/admin" : `/admin?status=${entry.key}`}
            className={
              filter === entry.key
                ? "rounded-full bg-navy-800 px-4 py-1.5 text-sm font-medium text-white"
                : "rounded-full border border-ink-200 px-4 py-1.5 text-sm text-ink-600 transition hover:border-navy-800 hover:text-navy-800 dark:border-ink-800 dark:text-ink-300"
            }
          >
            {entry.label}
          </Link>
        ))}
      </nav>

      {submissions.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-ink-200 p-10 text-center text-sm text-ink-500 dark:border-ink-800 dark:text-ink-400">
          Aucune demande pour le moment.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {submissions.map((submission) => (
            <li
              key={submission.id}
              className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm dark:border-ink-800 dark:bg-ink-900/60"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-serif text-xl text-navy-900 dark:text-ink-50">
                    {submission.name}
                  </p>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                    <a
                      href={`mailto:${submission.email}`}
                      className="underline underline-offset-4 hover:text-navy-800 dark:hover:text-ink-50"
                    >
                      {submission.email}
                    </a>
                    {submission.phone ? (
                      <>
                        {" · "}
                        <a
                          href={`tel:${submission.phone.replace(/[^\d+]/g, "")}`}
                          className="underline underline-offset-4 hover:text-navy-800 dark:hover:text-ink-50"
                        >
                          {submission.phone}
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-ink-200 px-3 py-1 text-xs uppercase tracking-wide text-ink-500 dark:border-ink-800 dark:text-ink-400">
                    {submission.locale}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLE[submission.status]}`}
                  >
                    {STATUS_LABEL[submission.status]}
                  </span>
                </div>
              </div>

              {submission.subject ? (
                <p className="mt-4 text-sm font-semibold text-ink-800 dark:text-ink-100">
                  {submission.subject}
                </p>
              ) : null}

              <p className="mt-3 whitespace-pre-wrap leading-relaxed text-ink-700 dark:text-ink-200">
                {submission.message}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-4 dark:border-ink-800">
                <p className="text-xs text-ink-500 dark:text-ink-400">
                  Reçue le {dateFormatter.format(new Date(submission.createdAt))}
                  {submission.notified ? " · notification envoyée" : ""}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {submission.status !== "read" ? (
                    <form
                      method="post"
                      action={`/api/admin/submissions/${submission.id}/status`}
                    >
                      <input type="hidden" name="status" value="read" />
                      <button
                        type="submit"
                        className="rounded-full border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-navy-800 hover:text-navy-800 dark:border-ink-800 dark:text-ink-200"
                      >
                        Marquer comme traitée
                      </button>
                    </form>
                  ) : null}

                  {submission.status !== "archived" ? (
                    <form
                      method="post"
                      action={`/api/admin/submissions/${submission.id}/status`}
                    >
                      <input type="hidden" name="status" value="archived" />
                      <button
                        type="submit"
                        className="rounded-full border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-navy-800 hover:text-navy-800 dark:border-ink-800 dark:text-ink-200"
                      >
                        Archiver
                      </button>
                    </form>
                  ) : null}

                  <AdminDeleteForm
                    action={`/api/admin/submissions/${submission.id}`}
                  >
                    <button
                      type="submit"
                      className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:border-red-700 dark:border-red-900/60 dark:text-red-300"
                    >
                      Supprimer
                    </button>
                  </AdminDeleteForm>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
