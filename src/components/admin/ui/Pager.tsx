import { count } from "@/lib/admin/format";
import { hrefWith } from "@/lib/admin/listFilters";
import { pagePositions, type PagePosition } from "@/lib/admin/paging";
import { Button } from "./Button";

interface PagerProps {
  path: string;
  /** Filters to keep while paging, and the current position. */
  params: PagePosition & Record<string, string | undefined>;
  /** Null while the page is loading, so only the way back is offered. */
  nextCursor: string | null;
  shown: number | null;
}

export function Pager({ path, params, nextCursor, shown }: PagerProps) {
  const { number, first, previous, next } = pagePositions(params, nextCursor);
  const href = (position: PagePosition) => hrefWith(path, { ...params, ...position });
  return (
    <nav className="admin-pager" aria-label="Pages">
      <p className="muted" role="status">Page {count(number)}{shown !== null && `, showing ${count(shown)}`}</p>
      <div className="admin-actions">
        {first && <Button href={href(first)} variant="secondary" icon="reset" label="First page" />}
        {previous && <Button href={href(previous)} variant="secondary" icon="arrowLeft" label="Previous page" />}
        {next && <Button href={href(next)} variant="secondary" icon="arrowRight" iconPosition="right" label="Next page" />}
      </div>
    </nav>
  );
}
