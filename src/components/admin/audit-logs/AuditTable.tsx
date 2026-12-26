"use client";

import { useState } from "react";
import { dateTime, humanize, matches } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { TableSearch } from "../ui/TableSearch";
import { ActorName } from "./ActorName";
import { AuditDetails } from "./AuditDetails";

export function AuditTable({ logs, partial }: { logs: AuditLog[]; partial: boolean }) {
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("");
  const actions = [...new Set(logs.map((log) => log.action))].sort();
  const shown = logs.filter(
    (log) =>
      (action === "" || log.action === action) &&
      matches(query, log.actorEmail, humanize(log.action), humanize(log.targetType), log.targetId, JSON.stringify(log.meta)),
  );
  return (
    <>
      <div className="admin-toolbar">
        <TableSearch label="Search actor, resource or details" value={query} onChange={setQuery} shown={shown.length} total={logs.length} partial={partial} />
        <label className="field">
          <span>Action</span>
          <select value={action} onChange={(event) => setAction(event.target.value)}>
            <option value="">All actions</option>
            {actions.map((key) => <option key={key} value={key}>{humanize(key)}</option>)}
          </select>
        </label>
      </div>
      {shown.length === 0 ? (
        <EmptyState title="No activity matches" text="Try another action or a shorter search." />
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
