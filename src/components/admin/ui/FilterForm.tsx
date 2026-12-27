import Form from "next/form";
import type { ReactNode } from "react";
import { TextField } from "@/components/form/TextField";
import type { ListFilters } from "@/lib/admin/listFilters";
import { Button } from "./Button";
import { FilterSubmit } from "./FilterSubmit";

interface FilterFormProps {
  path: string;
  filters: ListFilters;
  /** What the search looks through. */
  searchLabel: string;
  placeholder: string;
  /** Further fields, and whether any of them is set. */
  children?: ReactNode;
  extraActive?: boolean;
}

/** Puts the filters in the address, so a filtered list can be shared and the back button works. */
export function FilterForm({ path, filters, searchLabel, placeholder, children, extraActive }: FilterFormProps) {
  const { status, q, from, to } = filters;
  return (
    <Form action={path} scroll={false} className="admin-filters" role="search">
      {/* Keyed, because the fields only read their starting values once. */}
      <div key={JSON.stringify(filters)} className="admin-filters-fields">
        {status && <input type="hidden" name="status" value={status} />}
        <div className="admin-filters-search">
          <TextField label={searchLabel} name="q" type="search" autoComplete="off" maxLength={200} placeholder={placeholder} defaultValue={q} />
        </div>
        {children}
        <div className="admin-filters-dates">
          <TextField label="From" name="from" type="date" defaultValue={from} />
          <TextField label="To" name="to" type="date" defaultValue={to} />
        </div>
      </div>
      <div className="admin-actions">
        <FilterSubmit />
        {(q || from || to || status || extraActive) && <Button href={path} scroll={false} variant="secondary" icon="reset" label="Clear" />}
      </div>
    </Form>
  );
}
