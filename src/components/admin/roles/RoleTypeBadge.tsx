import { StatusBadge } from "../ui/StatusBadge";

export function RoleTypeBadge({ isSystem }: { isSystem: boolean }) {
  return <StatusBadge tone={isSystem ? "system" : "done"} icon={isSystem ? "lock" : "sliders"}>{isSystem ? "Built-in" : "Custom"}</StatusBadge>;
}
