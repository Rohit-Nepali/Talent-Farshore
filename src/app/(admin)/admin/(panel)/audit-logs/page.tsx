import type { Metadata } from "next";
import { Suspense } from "react";
import { AuditLogs } from "@/components/admin/audit-logs/AuditLogs";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";
import type { ListParams } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Audit logs" };

export default function AuditLogsPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  return (
    <>
      <PageHeader title="Audit logs" description="Sign-ins and every change made in this panel, newest first." />
      <Suspense fallback={<TableSkeleton tools="audit-filters" />}><AuditLogs searchParams={searchParams} /></Suspense>
    </>
  );
}
