"use client";

import { useState } from "react";
import { CloseIcon } from "@/components/legacy/ui/icons";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div
      id="announcement-bar"
      className={`h-10 max-h-10 bg-white border-b border-border flex items-center justify-center relative px-12 [transition:max-height_.3s_ease,opacity_.25s_ease] [&.is-dismissed]:max-h-0 [&.is-dismissed]:opacity-0 [&.is-dismissed]:overflow-hidden [&.is-dismissed]:border-b-0${dismissed ? " is-dismissed" : ""}`}
    >
      <p className="text-[13px] text-text-body truncate">
        <span className="font-semibold text-primary">Now open:</span>{" "}
        <span className="hidden sm:inline">
          React, Node.js, Python and ML engineer shortlists for Australian
          teams.
        </span>{" "}
        <a
          href="#talent"
          className="ml-1 font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover hover:decoration-primary-hover"
        >
          See open roles
        </a>
      </p>
      <button
        id="close-announcement"
        type="button"
        aria-label="Close announcement"
        className="absolute right-4 lg:right-10 p-1 text-text-muted hover:text-text-strong"
        onClick={() => setDismissed(true)}
      >
        <CloseIcon className="h-[14px] w-[14px]" />
      </button>
    </div>
  );
}
