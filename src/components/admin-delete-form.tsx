"use client";

/**
 * Deletion of a request.
 *
 * The deletion is permanent, so the practitioner is asked to confirm before the
 * form is sent. The form works without JavaScript: the confirmation is only
 * an extra safeguard.
 */
export function AdminDeleteForm({
  action,
  children,
}: {
  action: string;
  children: React.ReactNode;
}) {
  return (
    <form
      method="post"
      action={action}
      onSubmit={(event) => {
        if (!window.confirm("Supprimer définitivement cette demande ?")) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </form>
  );
}
