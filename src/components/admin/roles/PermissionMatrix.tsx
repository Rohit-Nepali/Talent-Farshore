import { AdminIcon } from "@/components/icons/AdminIcon";
import { ROLE_AREAS } from "@/content/admin";
import { humanize } from "@/lib/admin/format";

interface PermissionMatrixProps {
  /** Every permission key the backend has, such as "bookings.read". */
  catalog: string[];
  selected: string[];
  onChange?: (selected: string[]) => void;
}

/** A row per module and a column per action. A dash marks an action the module doesn't have. Read-only without `onChange`. */
export function PermissionMatrix({ catalog, selected, onChange }: PermissionMatrixProps) {
  const pairs = catalog.map((key) => key.split("."));
  const modules = [...new Set(pairs.map(([module]) => module))];
  // Reading comes first; the rest are alphabetical.
  const actions = [...new Set(pairs.map(([, action]) => action))].sort((a, b) => Number(b === "read") - Number(a === "read") || a.localeCompare(b));
  const toggle = (key: string) =>
    onChange?.(selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key]);

  const cell = (key: string) => {
    if (!catalog.includes(key)) return <><span aria-hidden="true">–</span><span className="admin-sr">Not available</span></>;
    const label = humanize(key);
    if (onChange) return <input type="checkbox" aria-label={label} checked={selected.includes(key)} onChange={() => toggle(key)} />;
    return selected.includes(key)
      ? <span className="admin-granted"><AdminIcon name="check" /><span className="admin-sr">Allowed</span></span>
      : <span className="admin-sr">Not allowed</span>;
  };
  return (
    <div className="admin-matrix">
      <table>
        <caption><span><AdminIcon name="roles" />Permissions</span></caption>
        <thead>
          <tr><th scope="col">Module</th>{actions.map((action) => <th key={action} scope="col">{humanize(action)}</th>)}</tr>
        </thead>
        <tbody>
          {modules.map((module) => (
            <tr key={module}>
              <th scope="row"><span><AdminIcon name={ROLE_AREAS.find((area) => area.module === module)?.icon ?? "sliders"} />{humanize(module)}</span></th>
              {actions.map((action) => <td key={action}>{cell(`${module}.${action}`)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
