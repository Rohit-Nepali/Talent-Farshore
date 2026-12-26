export function TableSkeleton() {
  return (
    <div className="admin-skeleton" role="status">
      <span className="admin-sr">Loading…</span>
      {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
    </div>
  );
}
