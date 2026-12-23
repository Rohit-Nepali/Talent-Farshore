"use client";

/**
 * "For specialists" modal (source #join-modal in index.html): open roles
 * in Nepal plus an application form. Opens on the FARSHORE_OPEN_JOIN
 * event, which the nav, mobile menu and footer dispatch from their
 * "#join" links — the same decoupling as the source's delegated anchor
 * handling in js/site.js.
 */

import { useEffect, useState } from "react";
import { Modal } from "@/components/legacy/ui/Modal";
import { CloseIcon } from "@/components/legacy/ui/icons";
import { OPEN_JOIN_EVENT } from "@/components/legacy/lib/events";
import { joinRoles } from "@/components/legacy/lib/data";

export function JoinModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const openModal = () => setOpen(true);
    window.addEventListener(OPEN_JOIN_EVENT, openModal);
    return () => window.removeEventListener(OPEN_JOIN_EVENT, openModal);
  }, []);

  const handleClose = () => {
    setOpen(false);
    setSubmitted(false);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      labelledBy="join-title"
      panelClassName="w-full max-w-[600px] rounded-lg bg-white p-7 sm:p-10"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-primary">
            For specialists in Nepal
          </p>
          <h3
            id="join-title"
            className="mt-2 text-[26px] font-semibold tracking-[-0.02em]"
          >
            Join Farshore Talent&rsquo;s engineering network
          </h3>
        </div>
        <button
          type="button"
          aria-label="Close"
          data-modal-close
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border hover:border-primary"
        >
          <CloseIcon />
        </button>
      </div>
      <p className="mt-4 text-[15px] leading-[1.65] text-text-body">
        Work full-time with Australian SaaS and product teams from Kathmandu,
        with stable local employment, paid leave and AUD-benchmarked pay.
      </p>
      <ul className="mt-6 border-t border-border text-[14px]">
        {joinRoles.map((role) => (
          <li
            key={role}
            className="flex items-center justify-between border-b border-border py-3"
          >
            <span className="font-medium">{role}</span>
            <span className="text-text-muted">Full-time</span>
          </li>
        ))}
      </ul>
      <form
        className="mt-6 grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Full name"
            aria-label="Full name"
            className="h-11 rounded-md border border-border text-[15px]"
          />
          <input
            type="email"
            required
            placeholder="Email address"
            aria-label="Email address"
            className="h-11 rounded-md border border-border text-[15px]"
          />
        </div>
        <input
          type="url"
          required
          placeholder="GitHub or LinkedIn URL"
          aria-label="GitHub or LinkedIn URL"
          className="h-11 rounded-md border border-border text-[15px]"
        />
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="btn h-11 rounded-md bg-primary px-5 text-[14px] font-medium text-white hover:bg-primary-hover"
          >
            Submit profile
          </button>
          {submitted && (
            <span className="text-[13px] font-medium text-success">
              Application received. Our Kathmandu team will be in touch.
            </span>
          )}
        </div>
      </form>
    </Modal>
  );
}
