import type { Role } from "@/lib/admin/types";
import { CheckboxGroup } from "../ui/CheckboxGroup";

interface RolePickerProps { roles: Role[]; selected: string[]; onChange: (selected: string[]) => void }

export function RolePicker({ roles, selected, onChange }: RolePickerProps) {
  return (
    <CheckboxGroup
      legend="Roles (at least one)"
      options={roles.map((role) => ({ value: role.key, label: role.name, hint: role.description ?? undefined }))}
      selected={selected}
      onChange={onChange}
    />
  );
}
