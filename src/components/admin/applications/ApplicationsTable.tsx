"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { useTableSearch } from "@/hooks/useTableSearch";
import { dateTime, matches } from "@/lib/admin/format";
import type { Application, ApplicationStatus } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { NoResults } from "../ui/NoResults";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { ApplicationDialog } from "./ApplicationDialog";

interface ApplicationsTableProps {
  applications: Application[];
  /** The status being filtered by, if any. */
  status: ApplicationStatus | undefined;
  partial: boolean;
  canHandle: boolean;
}

export function ApplicationsTable({ applications, status, partial, canHandle }: ApplicationsTableProps) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
  const [openApplication, setOpenApplication] = useState<Application | null>(null);
  const [notice, setNotice] = useState("");
  const shown = applications.filter(({ name, email, role }) => matches(query, name, email, role));
  const finish = (message: string) => {
    setNotice(message);
    setOpenApplication(null);
  };
  return (
    <>
      {applications.length > 0 && (
        <TableSearch
          label="Search name, email or role"
          placeholder="For example, developer"
          value={query}
          inputRef={inputRef}
          onChange={setQuery}
          onClear={clear}
          shown={shown.length}
          total={applications.length}
          partial={partial}
        />
      )}
      <p className="admin-notice" role="status">{notice}</p>
      {applications.length === 0 ? (
        <EmptyState
          icon="applications"
          title={status ? `No ${STATUS_LABELS[status].toLowerCase()} applications` : "No applications yet"}
          text={status ? "Choose another status to see the rest." : "Specialist applications from the website will show here."}
        />
      ) : shown.length === 0 ? (
        <NoResults noun="applications" query={query} partial={partial} onClear={clear} />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Role</th><th>Email</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((application) => (
              <tr key={application.id} className="is-clickable" onClick={openRow}>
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
