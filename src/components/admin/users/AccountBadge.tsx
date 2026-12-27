import { StatusBadge } from "../ui/StatusBadge";

export function AccountBadge({ disabled }: { disabled: boolean }) {
  return <StatusBadge tone={disabled ? "off" : "done"} icon={disabled ? "ban" : "circleCheck"}>{disabled ? "Disabled" : "Active"}</StatusBadge>;
}
