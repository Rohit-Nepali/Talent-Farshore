"use client";

/**
 * Shared modal shell, ported from showModal/hideModal in js/site.js:
 * body scroll lock, backdrop-click and Escape to close, a 220ms closing
 * fade (skipped for reduced motion), initial focus on the element marked
 * `data-modal-close`, and focus returned to the opener on close.
 * Content (including its close button) is supplied by the caller.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ModalProps {
  /** Optional id on the backdrop element (source CSS hooks off it). */
  id?: string;
  open: boolean;
  onClose: () => void;
  /** id of the heading that labels the dialog (aria-labelledby). */
  labelledBy: string;
  /** Classes for the centred panel (animation hooks live in globals.css). */
  panelClassName: string;
  backdropClassName?: string;
  children: ReactNode;
}

export function Modal({
  id,
  open,
  onClose,
  labelledBy,
  panelClassName,
  backdropClassName = "",
  children,
}: ModalProps) {
  const reduced = useReducedMotion();
  const [closing, setClosing] = useState(false);
  const opener = useRef<Element | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const requestClose = () => {
    if (closing) return;
    if (reduced) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 220);
  };

  useEffect(() => {
    if (!open) return;
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeTarget =
      panelRef.current?.querySelector<HTMLElement>("[data-modal-close]");
    (closeTarget ?? panelRef.current)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      const openerEl = opener.current;
      if (openerEl instanceof HTMLElement && openerEl.isConnected) {
        window.setTimeout(
          () => openerEl.focus({ preventScroll: true }),
          reduced ? 0 : 220,
        );
      }
    };
    // requestClose is re-created each render; the listener only needs open state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, reduced]);

  if (!open) return null;

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) requestClose();
  };

  const handlePanelClick = (event: React.MouseEvent<HTMLDivElement>) => {
    // Close buttons opt in with data-modal-close; routing through
    // requestClose keeps the exit animation consistent for every closer.
    if ((event.target as HTMLElement).closest("[data-modal-close]")) {
      requestClose();
    }
  };

  return (
    <div
      id={id}
      className={`modal fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/80 p-4 sm:p-8${closing ? " is-closing" : ""} ${backdropClassName}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={handleBackdropClick}
    >
      <div
        ref={panelRef}
        className={`modal-panel ${panelClassName}`}
        onClick={handlePanelClick}
      >
        {children}
      </div>
    </div>
  );
}
