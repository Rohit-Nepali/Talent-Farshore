"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { dateTime, matches } from "@/lib/admin/format";
import type { Application } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { ApplicationDialog } from "./ApplicationDialog";

interface ApplicationsTableProps { applications: Application[]; partial: boolean; canHandle: boolean }

export function ApplicationsTable({ applications, partial, canHandle }: ApplicationsTableProps) {
  const [query, setQuery] = useState("");
  const [openApplication, setOpenApplication] = useState<Application | null>(null);
  const [notice, setNotice] = useState("");
  const shown = applications.filter(({ name, email, role }) => matches(query, name, email, role));
  const finish = (message: string) => {
    setNotice(message);
    setOpenApplication(null);
  };
  return (
    <>
      <TableSearch label="Search name, email or role" value={query} onChange={setQuery} shown={shown.length} total={applications.length} partial={partial} />
      <p className="admin-notice" role="status">{notice}</p>
      {shown.length === 0 ? (
        <EmptyState title="No applications match" text="Try another status or a shorter search." />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Role</th><th>Email</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((application) => (
              <tr key={application.id}>
                <td>
                  <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenApplication(application); }}>
                    {application.name}
                  </button>
                </td>
                <td data-label="Role">{application.role}</td>
                <td data-label="Email">{application.email}</td>
                <td data-label="Received">{dateTime(application.createdAt)}</td>
                <td data-label="Status">
                  <StatusBadge tone={application.status === "NEW" ? "new" : "done"}>{STATUS_LABELS[application.status]}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {openApplication && (
        <ApplicationDialog
          application={applications.find(({ id }) => id === openApplication.id) ?? openApplication}
          canHandle={canHandle}
          onDone={finish}
          onClose={() => setOpenApplication(null)}
        />
      )}
    </>
  );
}
