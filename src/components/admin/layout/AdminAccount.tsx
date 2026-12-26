import { getSession } from "@/lib/admin/api";
import { ProfileMenu } from "./ProfileMenu";

export async function AdminAccount() {
  const { user } = await getSession();
  return <ProfileMenu email={user.email} roles={user.roles.map((role) => role.name).join(", ") || "No roles assigned"} />;
}
