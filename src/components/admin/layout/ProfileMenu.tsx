import Link from "next/link";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { PROFILE_PAGE } from "@/content/admin";
import { avatarUrl } from "@/lib/admin/format";
import type { AdminSession } from "@/lib/admin/types";
import { Avatar } from "../ui/Avatar";
import { HeaderMenu } from "./HeaderMenu";
import { LogoutButton } from "./LogoutButton";

export function ProfileMenu({ user }: { user: AdminSession["user"] }) {
  const name = user.name ?? user.email;
  const roles = user.roles.map((role) => role.name).join(", ") || "No roles assigned";
  return (
    <HeaderMenu
      button={
        <>
          <Avatar name={name} src={avatarUrl(user.id, user.avatarVersion)} />
          <span className="admin-sr">Account: </span>
          <span className="admin-profile-email">{name}</span>
          <AdminIcon name="chevronDown" />
        </>
      }
    >
      <p>
        <strong>{name}</strong>
        {user.name && <span className="muted">{user.email}</span>}
        <span className="muted">{roles}</span>
      </p>
      <Link className="admin-menu-item" href={PROFILE_PAGE.href}>
        <AdminIcon name="user" />
        {PROFILE_PAGE.label}
      </Link>
      <LogoutButton className="admin-menu-item">
        <AdminIcon name="logout" />
        Log out
      </LogoutButton>
    </HeaderMenu>
  );
}
