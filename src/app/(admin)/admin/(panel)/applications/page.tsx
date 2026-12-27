import type { Metadata } from "next";
import { Suspense } from "react";
import { Applications } from "@/components/admin/applications/Applications";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";
import type { ListParams } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  return (
    <>
      <PageHeader title="Applications" description="Specialists who applied through the website." />
      <Suspense fallback={<TableSkeleton stats={3} tools="filters" />}><Applications searchParams={searchParams} /></Suspense>
    </>
  );
}
