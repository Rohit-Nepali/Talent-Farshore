"use client";

import { useRef, useState } from "react";

/** The text in a table's search field. Clearing it puts focus back in the field. */
export function useTableSearch() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };
  return { query, setQuery, inputRef, clear };
}
