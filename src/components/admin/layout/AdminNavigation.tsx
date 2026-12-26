import { ADMIN_NAV } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { AdminNavLink } from "./AdminNavLink";

/** Only the sections this admin may open. The API checks every request as well. */
export async function AdminNavigation() {
  const session = await getSession();
  return (
    <nav className="admin-nav" aria-label="Admin">
      {ADMIN_NAV.filter(({ permission }) => !permission || can(session, permission)).map((item) => (
        <AdminNavLink key={item.href} {...item} />
      ))}
    </nav>
  );
}
