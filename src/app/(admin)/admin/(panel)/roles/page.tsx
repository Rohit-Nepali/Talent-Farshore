import type { Metadata } from "next";
import { Suspense } from "react";
import { Roles } from "@/components/admin/roles/Roles";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";

export const metadata: Metadata = { title: "Roles & permissions" };

export default function RolesPage() {
  return (
    <>
      <PageHeader title="Roles & permissions" description="Each role is a set of permissions. A user can hold several." />
      <Suspense fallback={<TableSkeleton />}><Roles /></Suspense>
    </>
  );
}
