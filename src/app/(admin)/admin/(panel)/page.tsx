import { Suspense } from "react";
import { Dashboard } from "@/components/admin/dashboard/Dashboard";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="What’s waiting for a reply, and what changed recently." />
      <Suspense fallback={<TableSkeleton />}><Dashboard /></Suspense>
    </>
  );
}
