import { humanize } from "@/lib/admin/format";
import { CheckboxGroup } from "../ui/CheckboxGroup";

interface PermissionPickerProps { catalog: string[]; selected: string[]; onChange?: (selected: string[]) => void }

/** "bookings.read" is listed under Bookings as Read. */
export function PermissionPicker({ catalog, selected, onChange }: PermissionPickerProps) {
  const resources = [...new Set(catalog.map((key) => key.split(".")[0]))];
  return (
    <div className="admin-permissions">
      {resources.map((resource) => (
        <CheckboxGroup
          key={resource}
          legend={humanize(resource)}
          options={catalog
            .filter((key) => key.startsWith(`${resource}.`))
            .map((key) => ({ value: key, label: humanize(key.slice(resource.length + 1)), hint: key }))}
          selected={selected}
          onChange={onChange}
        />
      ))}
    </div>
  );
}
