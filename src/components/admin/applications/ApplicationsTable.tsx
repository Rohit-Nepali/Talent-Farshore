"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { dateTime, reference } from "@/lib/admin/format";
import type { Application, ApplicationStatus } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { openRow } from "../ui/openRow";
import { SubmissionBadge } from "../ui/SubmissionBadge";
import { ApplicationDialog } from "./ApplicationDialog";

interface ApplicationsTableProps {
  applications: Application[];
  /** The status being filtered by, if any. */
  status: ApplicationStatus | undefined;
  canHandle: boolean;
}

export function ApplicationsTable({ applications, status, canHandle }: ApplicationsTableProps) {
  const [openApplication, setOpenApplication] = useState<Application | null>(null);
  const [notice, setNotice] = useState("");
  const finish = (message: string) => {
    setNotice(message);
    setOpenApplication(null);
  };
  return (
    <>
      <p className="admin-notice" role="status">{notice}</p>
      {applications.length === 0 ? (
        <EmptyState
          icon="applications"
          title={status ? `No ${STATUS_LABELS[status].toLowerCase()} applications` : "No applications yet"}
          text={status ? "Choose another status to see the rest." : "Specialist applications from the website will show here."}
        />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Applicant</th><th>Reference</th><th>Role</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.id} className="is-clickable" onClick={openRow}>
                <td>
                  <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenApplication(application); }}>
                    {application.name}
                  </button>
                  <small>{application.email}</small>
                </td>
                <td data-label="Reference"><code>{reference(application.id)}</code></td>
                <td data-label="Role">{application.role}</td>
                <td data-label="Received">{dateTime(application.createdAt)}</td>
                <td data-label="Status"><SubmissionBadge status={application.status} /></td>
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
