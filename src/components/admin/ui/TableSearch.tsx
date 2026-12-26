import { useId, type RefObject } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";

interface TableSearchProps {
  label: string;
  placeholder: string;
  value: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  onClear: () => void;
  shown: number;
  total: number;
  /** Set when there are more pages the search does not reach. */
  partial?: boolean;
}

export function TableSearch({ label, placeholder, value, inputRef, onChange, onClear, shown, total, partial }: TableSearchProps) {
  const id = useId();
  return (
    <div className="admin-search">
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <div className="admin-search-box">
          <AdminIcon name="search" />
          <input ref={inputRef} id={id} type="search" autoComplete="off" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
          {value && (
            <button type="button" aria-label="Clear search" onClick={onClear}><AdminIcon name="close" /></button>
          )}
        </div>
      </div>
      <p className="muted" role="status">
        Showing {shown} of {total}{partial && " on this page. Search doesn’t cover other pages"}.
      </p>
    </div>
  );
}
