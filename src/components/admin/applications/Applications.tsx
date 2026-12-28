import { APPLICATION_STATUSES } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { listFilters } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { ApplicationsView } from "./ApplicationsView";

/** Checks access here; the browser reads the applications. */
export async function Applications({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "applications.read")) return <AccessDenied />;
  return <ApplicationsView filters={listFilters(await searchParams, APPLICATION_STATUSES)} canHandle={can(session, "applications.update")} />;
}
