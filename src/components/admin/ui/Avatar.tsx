import { AdminIcon } from "@/components/icons/AdminIcon";

/** The first letter of an email, or a grey figure when there is no account to name. */
export function Avatar({ email }: { email: string | null }) {
  return (
    <span className={`admin-avatar ${email ? "" : "is-unknown"}`} aria-hidden="true">
      {email ? email.charAt(0).toUpperCase() : <AdminIcon name="user" />}
    </span>
  );
}
