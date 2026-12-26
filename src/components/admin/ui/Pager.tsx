import { ButtonLink } from "@/components/ui/ButtonLink";

interface PagerProps {
  path: string;
  /** Filters to keep while paging. */
  params?: Record<string, string | undefined>;
  cursor: string | undefined;
  nextCursor: string | null;
}

/** The API pages forward by cursor, so this offers the next page and a way back to the start. */
export function Pager({ path, params = {}, cursor, nextCursor }: PagerProps) {
  if (!cursor && !nextCursor) return null;
  const hrefTo = (target?: string) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...params, cursor: target })) {
      if (value) query.set(key, value);
    }
    return query.size ? `${path}?${query}` : path;
  };
  return (
    <nav className="admin-actions admin-pager" aria-label="Pages">
      {cursor && <ButtonLink href={hrefTo()} variant="outline">Back to newest</ButtonLink>}
      {nextCursor && <ButtonLink href={hrefTo(nextCursor)} variant="outline">Older results</ButtonLink>}
    </nav>
  );
}
