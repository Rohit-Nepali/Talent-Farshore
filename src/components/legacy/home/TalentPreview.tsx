"use client";

/**
 * Homepage talent preview (source #talent in index.html, behaviour in
 * the TALENT PREVIEW block of the inline script + js/profile-modal.js):
 * up to four specialist cards per discipline behind a filter group.
 * Filtering fades the outgoing set out (220ms), swaps in the new set,
 * then runs the staggered entrance (`is-entering` / previewIn in
 * globals.css, per-card `--i` delay); with reduced motion the swap is
 * immediate. Cards open the shared profile modal; "Request" prefills
 * the booking role and scrolls to #book-call. The full directory
 * lives on the talent page.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { profiles, previewCategories, type Profile } from "@/components/legacy/lib/data";
import { dispatchPrefillRole } from "@/components/legacy/lib/events";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal, TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon } from "@/components/legacy/ui/icons";
import { ProfileModal } from "@/components/legacy/modals/ProfileModal";

type PreviewCategory = Profile["category"] | "all";
type GridPhase = "idle" | "leaving" | "entering";

const PREVIEW_MAX = 4;

function PreviewCard({
  profile,
  index,
  onOpen,
  onRequest,
}: {
  profile: Profile;
  index: number;
  onOpen: (profile: Profile) => void;
  onRequest: (profile: Profile) => void;
}) {
  return (
    <article
      className="talent-card preview-card group flex w-[78%] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-white [transition:transform_.5s_cubic-bezier(.16,1,.3,1),box-shadow_.5s_cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(11,25,43,.35)] motion-reduce:[transition:none] motion-reduce:hover:translate-y-0 sm:w-auto"
      data-id={profile.id}
      tabIndex={0}
      style={{ "--i": index } as CSSProperties}
      onClick={() => onOpen(profile)}
      onKeyDown={(event) => {
        if (
          (event.key === "Enter" || event.key === " ") &&
          event.target === event.currentTarget
        ) {
          event.preventDefault();
          onOpen(profile);
        }
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-canvas">
        <Image
          src={profile.photo}
          alt={profile.name}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03] motion-reduce:[transition:none]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-semibold text-text-strong shadow-[0_1px_2px_rgba(11,25,43,.12)]">
          {`${profile.years} yrs`}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[16px] font-semibold leading-tight">{profile.name}</h3>
        <p className="mt-1 text-[13px] leading-[1.4] text-text-body">{profile.role}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Key skills">
          {profile.skills.slice(0, 3).map((skill) => (
            <li
              key={skill}
              className="rounded bg-blue-50 px-2 py-1 text-[12px] text-text-body"
            >
              {skill}
            </li>
          ))}
        </ul>
        <p className="mb-5 mt-3 text-[12px] tabular-nums text-text-body">{profile.hours}</p>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
          <button
            type="button"
            className="text-[13px] font-medium text-primary hover:text-primary-hover"
            aria-label={`View profile of ${profile.name}`}
            onClick={(event) => {
              event.stopPropagation();
              onOpen(profile);
            }}
          >
            View profile
          </button>
          <button
            type="button"
            className="request-btn inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:text-primary-hover"
            aria-label={`Request ${profile.name}`}
            onClick={(event) => {
              event.stopPropagation();
              onRequest(profile);
            }}
          >
            Request <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function TalentPreview() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState<PreviewCategory>("all");
  const [shownCategory, setShownCategory] = useState<PreviewCategory>("all");
  const [selected, setSelected] = useState<Profile | null>(null);
  const [gridPhase, setGridPhase] = useState<GridPhase>("idle");
  const runRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Cancel any pending leave/enter swap on unmount.
  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Each new set starts at the first card (source: previewGrid.scrollLeft = 0).
  useEffect(() => {
    if (gridRef.current) gridRef.current.scrollLeft = 0;
  }, [shownCategory]);

  const shownList = profiles
    .filter((p) => shownCategory === "all" || p.category === shownCategory)
    .slice(0, PREVIEW_MAX);

  const clearPendingTimeout = () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleFilter = (next: PreviewCategory) => {
    if (next === category) return;
    setCategory(next);
    if (reduced) {
      runRef.current += 1;
      clearPendingTimeout();
      setShownCategory(next);
      setGridPhase("idle");
      return;
    }
    clearPendingTimeout();
    const run = ++runRef.current;
    setGridPhase("leaving");
    timeoutRef.current = setTimeout(() => {
      if (run !== runRef.current) return;
      setShownCategory(next);
      setGridPhase("entering");
      timeoutRef.current = setTimeout(() => {
        if (run !== runRef.current) return;
        setGridPhase("idle");
        timeoutRef.current = null;
      }, 1000); // previewIn (700ms) + last card's 3 × 70ms stagger, plus slack
    }, 220);
  };

  const openProfile = (profile: Profile) => setSelected(profile);

  const requestProfile = (profile: Profile) => {
    setSelected(null);
    dispatchPrefillRole(`${profile.name} — ${profile.role}`);
    document
      .getElementById("book-call")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <section
        id="talent"
        className="bg-blue-50 py-24 lg:py-28 border-y border-border"
        aria-labelledby="talent-heading"
      >
        <div className="mx-auto max-w-content px-6">
          <Reveal
            as="div"
            className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[.08em] text-primary">
                Vetted specialists
              </p>
              <TextReveal
                as="h2"
                id="talent-heading"
                className="mt-3 max-w-[520px] text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]"
              >
                <span className="text-reveal-inner">
                  Meet engineers ready to join your team.
                </span>
              </TextReveal>
            </div>
            <div
              id="preview-filters"
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter specialists by discipline"
            >
              {previewCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  data-cat={cat.id}
                  aria-pressed={category === cat.id}
                  onClick={() => handleFilter(cat.id)}
                  className="rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-200 border-border bg-white text-text-body hover:border-primary hover:text-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>

          <p id="preview-status" className="sr-only" aria-live="polite">
            {`Showing ${shownList.length} ${shownList.length === 1 ? "specialist" : "specialists"}`}
          </p>

          <div
            ref={gridRef}
            id="preview-grid"
            className={`-mx-6 mt-12 flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4${gridPhase === "leaving" ? " is-leaving" : gridPhase === "entering" ? " is-entering" : ""}`}
          >
            {shownList.map((profile, i) => (
              <PreviewCard
                key={profile.id}
                profile={profile}
                index={i}
                onOpen={openProfile}
                onRequest={requestProfile}
              />
            ))}
          </div>

          <Reveal
            as="div"
            className="mt-8 flex flex-col gap-4 rounded-xl border border-border bg-white px-6 py-5 md:flex-row md:items-center md:justify-between"
          >
            <p className="text-[15px] leading-[1.5] text-text-body">
              <span className="font-semibold text-text-strong">
                Don&rsquo;t see your stack?
              </span>{" "}
              Tell us the role and we&rsquo;ll send matching profiles.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href="#talent"
                className="btn inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-[14px] font-medium text-primary hover:border-primary"
              >
                Browse all specialists
              </a>
              <a
                href="#book-call"
                onClick={() =>
                  dispatchPrefillRole("Shortlist for a different stack")
                }
                className="btn inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-medium text-white hover:bg-primary-hover"
              >
                Request a shortlist
                <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <ProfileModal
        profile={selected}
        onClose={() => setSelected(null)}
        onRequest={requestProfile}
      />
    </>
  );
}
