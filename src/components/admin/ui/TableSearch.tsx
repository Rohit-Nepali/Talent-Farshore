import { TextField } from "@/components/form/TextField";

interface TableSearchProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  shown: number;
  total: number;
  /** Set when there are more pages the search does not reach. */
  partial?: boolean;
}

export function TableSearch({ label, value, onChange, shown, total, partial }: TableSearchProps) {
  return (
    <div className="admin-search">
      <TextField label={label} type="search" value={value} onChange={(event) => onChange(event.target.value)} />
      <p className="muted" role="status">
        Showing {shown} of {total}{partial && " on this page. Search doesn’t cover other pages"}.
      </p>
    </div>
  );
}
