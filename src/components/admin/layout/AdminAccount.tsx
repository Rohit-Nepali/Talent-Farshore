import { getSession } from "@/lib/admin/api";
import { LogoutButton } from "./LogoutButton";

export async function AdminAccount() {
  const { user } = await getSession();
  return (
    <details className="admin-account">
      <summary>{user.email}</summary>
      <div>
        <p className="muted">{user.roles.map((role) => role.name).join(", ") || "No roles assigned"}</p>
        <LogoutButton className="btn btn-outline">Log out</LogoutButton>
      </div>
    </details>
  );
}
