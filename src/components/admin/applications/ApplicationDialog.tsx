"use client";

import { STATUS_LABELS } from "@/content/admin";
import { useAdminAction } from "@/hooks/useAdminAction";
import { dateTime } from "@/lib/admin/format";
import { adminRequest } from "@/lib/admin/request";
import type { Application } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";

interface ApplicationDialogProps {
  application: Application;
  canHandle: boolean;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function ApplicationDialog({ application, canHandle, onDone, onClose }: ApplicationDialogProps) {
  const { pending, error, run } = useAdminAction();
  const { id, name, status } = application;
  const markHandled = () =>
    run(
      () => adminRequest("PATCH", `/applications/${id}`, { status: "HANDLED" }),
      () => onDone(`${name}’s application is marked as handled.`),
    );
  return (
    <AdminDialog title={name} onClose={onClose}>
      <dl className="admin-details">
        <div><dt>Status</dt><dd>{STATUS_LABELS[status]}</dd></div>
        <div><dt>Role</dt><dd>{application.role}</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${application.email}`}>{application.email}</a></dd></div>
        <div><dt>Profile</dt><dd><a href={application.profileUrl} target="_blank" rel="noopener noreferrer">{application.profileUrl}</a></dd></div>
        <div><dt>Received</dt><dd>{dateTime(application.createdAt)}</dd></div>
        {application.handledAt && <div><dt>Handled</dt><dd>{dateTime(application.handledAt)}</dd></div>}
      </dl>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {canHandle && status === "NEW" && (
        <div className="admin-dialog-foot">
          <button type="button" className="btn" disabled={pending} onClick={markHandled}>Mark as handled</button>
        </div>
      )}
    </AdminDialog>
  );
}
