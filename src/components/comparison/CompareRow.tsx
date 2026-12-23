import { COMPARE_COLUMNS, type CompareCell } from "@/content/comparison";

const COLUMNS = ["Farshore Talent", ...COMPARE_COLUMNS];

export function CompareRow({ label, cells }: { label: string; cells: CompareCell[] }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      {cells.map(({ good, text }, index) => (
        <td key={text} className={good ? "is-yes" : "is-no"}>
          <span className="compare-column">{COLUMNS[index]}</span>
          {text}
        </td>
      ))}
    </tr>
  );
}
