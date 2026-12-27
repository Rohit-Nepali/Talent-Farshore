interface TableSkeletonProps {
  /** Summary cards above the table. */
  stats?: number;
  /** What sits between the cards and the table. */
  tools?: "filters" | "audit-filters" | "toolbar";
}

export function TableSkeleton({ stats = 0, tools }: TableSkeletonProps) {
  return (
    <div className="admin-skeleton" role="status">
      <span className="admin-sr">Loading…</span>
      {stats > 0 && <div className="admin-stats">{Array.from({ length: stats }, (_, index) => <i key={index} />)}</div>}
      {tools && <i className={`is-${tools}`} />}
      {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
    </div>
  );
}
