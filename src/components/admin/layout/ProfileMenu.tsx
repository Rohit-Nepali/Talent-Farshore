import { AdminIcon } from "@/components/icons/AdminIcon";
import { HeaderMenu } from "./HeaderMenu";
import { LogoutButton } from "./LogoutButton";

export function ProfileMenu({ email, roles }: { email: string; roles: string }) {
  return (
    <HeaderMenu
      button={
        <>
          <span className="admin-avatar" aria-hidden="true">{email.charAt(0).toUpperCase()}</span>
          <span className="admin-sr">Account: </span>
          <span className="admin-profile-email">{email}</span>
          <AdminIcon name="chevronDown" />
        </>
      }
    >
      <p><strong>{email}</strong><span className="muted">{roles}</span></p>
      <LogoutButton className="admin-menu-item">
        <AdminIcon name="logout" />
        Log out
      </LogoutButton>
    </HeaderMenu>
  );
}
