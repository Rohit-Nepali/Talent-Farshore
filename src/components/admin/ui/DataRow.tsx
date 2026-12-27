import type { ReactNode } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { openRow } from "./openRow";

/** A row that opens its record. Its first cell holds the .admin-link button that does the opening. */
export function DataRow({ children }: { children: ReactNode }) {
  return (
    <tr onClick={openRow}>
      {children}
      <td className="admin-table-go"><AdminIcon name="chevronRight" /></td>
    </tr>
  );
}
