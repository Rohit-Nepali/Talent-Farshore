import { dateOnly, timeOnly } from "@/lib/admin/format";

/** A table cell with the Sydney date above the time, narrow enough to never wrap. */
export function DateCell({ iso }: { iso: string }) {
  return <td><time dateTime={iso}>{dateOnly(iso)}<small>{timeOnly(iso)}</small></time></td>;
}
