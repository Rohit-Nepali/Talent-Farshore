"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";

interface AdminDialogProps { title: string; onClose: () => void; children: ReactNode }

/** A modal that is open for as long as it is rendered. */
export function AdminDialog({ title, onClose, children }: AdminDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // A layout effect closes it before React removes it, which is what returns focus to the row.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="admin-dialog"
      aria-labelledby={titleId}
      // Strict Mode closes and reopens it, and that close event arrives once it is open again.
      onClose={(event) => !event.currentTarget.open && onClose()}
    >
      <div className="admin-dialog-head">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="admin-close" aria-label="Close" onClick={() => ref.current?.close()}><AdminIcon name="close" /></button>
      </div>
      {children}
    </dialog>
  );
}
