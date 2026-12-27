import type { Metadata } from "next";
import { Suspense } from "react";
import { Bookings } from "@/components/admin/bookings/Bookings";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { TableSkeleton } from "@/components/admin/ui/TableSkeleton";
import type { ListParams } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Bookings" };

export default function BookingsPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  return (
    <>
      <PageHeader title="Bookings" description="Free call requests from the website. Open one to see the details or act on it." />
      <Suspense fallback={<TableSkeleton stats={4} tools="filters" />}><Bookings searchParams={searchParams} /></Suspense>
    </>
  );
}
