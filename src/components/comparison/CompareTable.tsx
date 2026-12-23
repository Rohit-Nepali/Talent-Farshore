import { ButtonLink } from "@/components/ui/ButtonLink";
import { COMPARE_COLUMNS, COMPARE_ROWS } from "@/content/comparison";
import { LINKS } from "@/content/links";
import { CompareRow } from "./CompareRow";

export function CompareTable() {
  return (
    <table className="compare">
      <thead>
        <tr>
          <td />
          <th scope="col">
            <i aria-hidden="true">●</i> Farshore Talent
          </th>
          {COMPARE_COLUMNS.map((column) => (
            <th key={column} scope="col">{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {COMPARE_ROWS.map((row) => (
          <CompareRow key={row.label} {...row} />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td />
          <td>
            <ButtonLink href={LINKS.book}>Book a free 20-min call →</ButtonLink>
          </td>
          <td />
          <td />
        </tr>
      </tfoot>
    </table>
  );
}
