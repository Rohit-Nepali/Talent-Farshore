import { getSession } from "@/lib/admin/api";
import { StatusBadge } from "../ui/StatusBadge";
import { NameForm } from "./NameForm";
import { PasswordForm } from "./PasswordForm";
import { PictureForm } from "./PictureForm";

/** Every signed-in admin may open this: it only ever shows and changes their own account. */
export async function Profile() {
  const { user } = await getSession();
  return (
    <div className="admin-profile">
      <PictureForm user={user}>
        <div className="admin-identity">
          <h2>{user.name ?? user.email}</h2>
          {user.name && <p className="muted">{user.email}</p>}
          <div className="admin-tags">
            {user.roles.map((role) => <StatusBadge key={role.key} tone="system">{role.name}</StatusBadge>)}
            {user.roles.length === 0 && <span className="muted">No roles assigned</span>}
          </div>
        </div>
      </PictureForm>
      <NameForm user={user} />
      <PasswordForm email={user.email} />
    </div>
  );
}
