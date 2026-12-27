import type { Metadata } from "next";
import { Suspense } from "react";
import { Users } from "@/components/admin/users/Users";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";
import type { ListParams } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  return (
    <>
      <PageHeader title="Users" description="People who can sign in to this panel, and the roles they hold." />
      <Suspense fallback={<TableSkeleton stats={4} tools="toolbar" />}><Users searchParams={searchParams} /></Suspense>
    </>
  );
}
