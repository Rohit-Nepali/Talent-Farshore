"use client";

import { useAdminAction } from "@/hooks/useAdminAction";
import { dateTime, reference } from "@/lib/admin/format";
import { adminRequest } from "@/lib/admin/request";
import type { Application } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { Button } from "../ui/Button";
import { DetailRow } from "../ui/DetailRow";
import { SubmissionBadge } from "../ui/SubmissionBadge";

interface ApplicationDialogProps {
  application: Application;
  canHandle: boolean;
  reload: () => Promise<void>;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function ApplicationDialog({ application, canHandle, reload, onDone, onClose }: ApplicationDialogProps) {
  const { pending, error, run } = useAdminAction(reload);
  const { id, name, status } = application;
  const markHandled = () =>
    run(
      () => adminRequest("PATCH", `/applications/${id}`, { status: "HANDLED" }),
      () => onDone(`${name}’s application is marked as handled.`),
    );
  return (
    <AdminDialog title={name} onClose={onClose}>
      <dl className="admin-details">
        <DetailRow icon="inbox" label="Status"><SubmissionBadge status={status} /></DetailRow>
        <DetailRow icon="hash" label="Reference"><code>{reference(id)}</code></DetailRow>
        <DetailRow icon="briefcase" label="Role">{application.role}</DetailRow>
        <DetailRow icon="mail" label="Email"><a href={`mailto:${application.email}`}>{application.email}</a></DetailRow>
        <DetailRow icon="externalLink" label="Profile"><a href={application.profileUrl} target="_blank" rel="noopener noreferrer">{application.profileUrl}</a></DetailRow>
        <DetailRow icon="clock" label="Received">{dateTime(application.createdAt)}</DetailRow>
        {application.handledAt && <DetailRow icon="circleCheck" label="Handled">{dateTime(application.handledAt)}</DetailRow>}
      </dl>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {canHandle && status === "NEW" && (
        <div className="admin-dialog-foot">
          <Button icon="check" label="Mark as handled" loading={pending} onClick={markHandled} />
        </div>
      )}
    </AdminDialog>
  );
}
