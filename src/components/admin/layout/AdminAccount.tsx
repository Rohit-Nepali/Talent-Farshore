import { can, getSession } from "@/lib/admin/api";
import { NotificationMenu } from "./NotificationMenu";
import { ProfileMenu } from "./ProfileMenu";

export async function AdminAccount() {
  const session = await getSession();
  const { user } = session;
  return (
    <div className="admin-account">
      {(can(session, "bookings.read") || can(session, "applications.read")) && <NotificationMenu />}
      <ProfileMenu email={user.email} roles={user.roles.map((role) => role.name).join(", ") || "No roles assigned"} />
    </div>
  );
}
