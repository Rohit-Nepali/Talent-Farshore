"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { reference } from "@/lib/admin/format";
import type { Application, ApplicationStatus } from "@/lib/admin/types";
import { DataRow } from "../ui/DataRow";
import { DataTable } from "../ui/DataTable";
import { DateCell } from "../ui/DateCell";
import { EmptyState } from "../ui/EmptyState";
import { SubmissionBadge } from "../ui/SubmissionBadge";
import { ApplicationDialog } from "./ApplicationDialog";

interface ApplicationsTableProps {
  applications: Application[];
  /** The status being filtered by, if any. */
  status: ApplicationStatus | undefined;
  canHandle: boolean;
  reload: () => Promise<void>;
}

export function ApplicationsTable({ applications, status, canHandle, reload }: ApplicationsTableProps) {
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
        <DataTable label="Applications" columns={["Applicant", "Reference", "Role", "Received", "Status"]}>
          {applications.map((application) => (
            <DataRow key={application.id}>
              <td>
                <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenApplication(application); }}>
                  {application.name}
                </button>
                <small>{application.email}</small>
              </td>
              <td><code>{reference(application.id)}</code></td>
              <td>{application.role}</td>
              <DateCell iso={application.createdAt} />
              <td><SubmissionBadge status={application.status} /></td>
            </DataRow>
          ))}
        </DataTable>
      )}
      {openApplication && (
        <ApplicationDialog
          application={applications.find(({ id }) => id === openApplication.id) ?? openApplication}
          canHandle={canHandle}
          reload={reload}
          onDone={finish}
          onClose={() => setOpenApplication(null)}
        />
      )}
    </>
  );
}
