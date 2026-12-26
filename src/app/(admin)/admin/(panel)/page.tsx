import { Suspense } from "react";
import { Dashboard } from "@/components/admin/dashboard/Dashboard";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";
import type { ListParams } from "@/lib/admin/types";

export default function DashboardPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  return (
    <>
      <PageHeader title="Dashboard" description="What’s waiting for a reply, and what changed recently." />
      <Suspense fallback={<TableSkeleton />}><Dashboard searchParams={searchParams} /></Suspense>
    </>
  );
}
