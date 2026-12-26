import { getSession } from "@/lib/admin/api";
import { NotificationMenu } from "./NotificationMenu";
import { ProfileMenu } from "./ProfileMenu";

export async function AdminAccount() {
  const { user } = await getSession();
  return (
    <div className="admin-account">
      <NotificationMenu />
      <ProfileMenu email={user.email} roles={user.roles.map((role) => role.name).join(", ") || "No roles assigned"} />
    </div>
  );
}
