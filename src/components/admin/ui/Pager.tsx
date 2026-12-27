import { count } from "@/lib/admin/format";
import { hrefWith } from "@/lib/admin/listFilters";
import { Button } from "./Button";

interface PagerProps {
  path: string;
  /** Filters to keep while paging, and the current cursor. */
  params: { cursor?: string } & Record<string, string | undefined>;
  nextCursor: string | null;
  shown: number;
}

/** The API pages forward by cursor, so this offers the next page and a way back to the start. */
export function Pager({ path, params, nextCursor, shown }: PagerProps) {
  return (
    <nav className="admin-pager" aria-label="Pages">
      <p className="muted" role="status">Showing {count(shown)} on this page</p>
      <div className="admin-actions">
        {params.cursor && <Button href={hrefWith(path, { ...params, cursor: undefined })} variant="secondary" icon="arrowLeft" label="Back to newest" />}
        {nextCursor && <Button href={hrefWith(path, { ...params, cursor: nextCursor })} variant="secondary" icon="arrowRight" iconPosition="right" label="Older results" />}
      </div>
    </nav>
  );
}
