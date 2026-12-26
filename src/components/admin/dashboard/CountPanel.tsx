import Link from "next/link";

interface CountPanelProps { title: string; href: string; pending: number; rows: { label: string; value: number }[] }

/** What needs attention first, then the totals behind it. */
export function CountPanel({ title, href, pending, rows }: CountPanelProps) {
  const total = rows.reduce((sum, row) => sum + row.value, pending);
  return (
    <div className="admin-count">
      <h2>{title}</h2>
      <Link href={`${href}?status=NEW`} className="admin-count-main">
        <strong>{pending}</strong>
        <span>pending</span>
      </Link>
      <dl>
        {rows.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        <div><dt>Total</dt><dd>{total}</dd></div>
      </dl>
    </div>
  );
}
