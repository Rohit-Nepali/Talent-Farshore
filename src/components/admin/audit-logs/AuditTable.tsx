"use client";

import { useState } from "react";
import { useTableSearch } from "@/hooks/useTableSearch";
import { dateTime, humanize, matches } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { NoResults } from "../ui/NoResults";
import { TableSearch } from "../ui/TableSearch";
import { ActorName } from "./ActorName";
import { AuditDetails } from "./AuditDetails";

export function AuditTable({ logs, partial }: { logs: AuditLog[]; partial: boolean }) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
  const [action, setAction] = useState("");
  const actions = [...new Set(logs.map((log) => log.action))].sort();
  const shown = logs.filter(
    (log) =>
      (action === "" || log.action === action) &&
      matches(query, log.actorEmail, humanize(log.action), humanize(log.targetType), log.targetId, JSON.stringify(log.meta)),
  );
  if (logs.length === 0) {
    return <EmptyState icon="audit" title="No activity yet" text="Sign-ins and changes will show here." />;
  }
  return (
    <>
      <div className="admin-toolbar">
        <TableSearch
          label="Search actor, resource or details"
          placeholder="For example, booking"
          value={query}
          inputRef={inputRef}
          onChange={setQuery}
          onClear={clear}
          shown={shown.length}
          total={logs.length}
          partial={partial}
        />
        <label className="field">
          <span>Action</span>
          <select value={action} onChange={(event) => setAction(event.target.value)}>
            <option value="">All actions</option>
            {actions.map((key) => <option key={key} value={key}>{humanize(key)}</option>)}
          </select>
        </label>
      </div>
      {shown.length === 0 ? (
        <NoResults noun="activity" query={query} partial={partial} onClear={() => { setAction(""); clear(); }} />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Time (Sydney)</th><th>Actor</th><th>Action</th><th>Resource</th><th>Details</th></tr>
          </thead>
          <tbody>
            {shown.map((log) => (
              <tr key={log.id}>
                <td data-label="Time (Sydney)"><time dateTime={log.createdAt}>{dateTime(log.createdAt)}</time></td>
                <td data-label="Actor"><ActorName log={log} /></td>
                <td data-label="Action">{humanize(log.action)}</td>
                <td data-label="Resource">{humanize(log.targetType)}</td>
                <td data-label="Details"><AuditDetails log={log} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
