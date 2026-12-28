import type { ReactNode } from "react";
import type { AdminDataState } from "@/hooks/useAdminData";
import { AdminError } from "./AdminError";

interface AdminDataProps<T> {
  state: AdminDataState<T>;
  skeleton: ReactNode;
  children: (data: T) => ReactNode;
}

/** The skeleton, the error or the data. After a failed reload, the old data with a warning above it. */
export function AdminData<T>({ state: { data, error, reload }, skeleton, children }: AdminDataProps<T>) {
  if (data === null) return error ? <AdminError message={error} retry={reload} /> : skeleton;
  return (
    <>
      {error && <AdminError title="This list may be out of date" message={error} retry={reload} />}
      {children(data)}
    </>
  );
}
