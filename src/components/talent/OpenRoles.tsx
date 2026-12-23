import { OPEN_ROLES } from "@/content/talent";
import { RoleCard } from "./RoleCard";

export function OpenRoles() {
  return (
    <div className="roles">
      <b>Open engineering roles</b>
      {OPEN_ROLES.map((role) => (
        <RoleCard key={role.name} {...role} />
      ))}
    </div>
  );
}
