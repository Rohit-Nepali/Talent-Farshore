import { count } from "@/lib/admin/format";

interface ActivityBarsProps {
  series: { label: string; tone: "bookings" | "applications"; values: number[] }[];
  /** One per column. */
  labels: { short: string; full: string }[];
  ticks: number[];
}

/** Date labels that fit under the narrowest chart. */
const MAX_LABELS = 7;

/** The bars are for the eye; the table under them carries the same numbers for everyone else. */
export function ActivityBars({ series, labels, ticks }: ActivityBarsProps) {
  const top = ticks[ticks.length - 1];
  const labelEvery = Math.ceil(labels.length / MAX_LABELS);
  return (
    <>
      <div className="admin-chart" aria-hidden="true">
        {ticks.map((tick) => <div key={tick} className="admin-chart-tick" style={{ bottom: `${(tick / top) * 100}%` }}><span>{count(tick)}</span></div>)}
        <div className="admin-chart-columns">
          {labels.map(({ short, full }, index) => (
            <div key={full} className="admin-chart-column">
              {series.map(({ tone, values }) => <i key={tone} className={`is-${tone}`} style={{ height: `${(values[index] / top) * 100}%` }} />)}
              {index % labelEvery === 0 && <span className="admin-chart-label">{short}</span>}
              <div className="admin-chart-tip">
                <strong>{full}</strong>
                {series.map(({ label, tone, values }) => <span key={tone}><i className={`is-${tone}`} />{label} <b>{count(values[index])}</b></span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <details className="admin-chart-data">
        <summary>Show as a table</summary>
        <div>
          <table>
            <thead><tr><th scope="col">Date</th>{series.map(({ label }) => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>
              {labels.map(({ full }, index) => (
                <tr key={full}><th scope="row">{full}</th>{series.map(({ label, values }) => <td key={label}>{count(values[index])}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
