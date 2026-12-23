"use client";

/**
 * Specialist profile modal (source #profile-modal in index.html +
 * js/profile-modal.js). The portrait overlaps the card's left edge on
 * large screens (`lg:pl-20` on the panel offsets the photo overhang).
 * Closing is handled by the shared Modal shell: the close button opts
 * in with `data-modal-close` and has no click handler of its own.
 * "Request <name>" hands the profile back to the caller, which prefills
 * the booking role and scrolls to #book-call.
 */

import Image from "next/image";
import { Modal } from "@/components/legacy/ui/Modal";
import { CheckIcon, CloseIcon } from "@/components/legacy/ui/icons";
import type { Profile } from "@/components/legacy/lib/data";

interface ProfileModalProps {
  profile: Profile | null;
  onClose: () => void;
  onRequest: (profile: Profile) => void;
}

export function ProfileModal({ profile, onClose, onRequest }: ProfileModalProps) {
  return (
    <Modal
      id="profile-modal"
      open={profile !== null}
      onClose={onClose}
      labelledBy="modal-name"
      panelClassName="relative my-auto w-full max-w-[960px] lg:pl-20"
    >
      {profile && (
        <article className="relative flex flex-col items-start gap-8 rounded-lg bg-white p-6 sm:p-10 lg:flex-row lg:items-center lg:gap-12 lg:py-12 lg:pl-0 lg:pr-12">
          <button
            id="close-profile"
            type="button"
            aria-label="Close profile"
            data-modal-close
            className="profile-close"
          >
            <CloseIcon />
          </button>
          <div className="profile-photo w-full max-w-[260px] shrink-0 lg:-ml-20 lg:w-[300px] lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-canvas shadow-[0_20px_40px_-20px_rgba(11,25,43,.45)]">
              <Image
                id="modal-photo"
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="(max-width: 1023px) 260px, 300px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <h3
              id="modal-name"
              className="text-[32px] font-semibold tracking-[-0.025em]"
            >
              {profile.name}
            </h3>
            <p id="modal-role" className="mt-1 text-[16px] text-text-body">
              {profile.role}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#E8F4EE] px-2.5 py-1 text-[12px] font-medium text-success">
              <CheckIcon className="h-4 w-4" />
              Vetted by Farshore
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5 text-[14px]">
              <div>
                <dt className="text-text-muted">Experience</dt>
                <dd id="modal-years" className="mt-1 font-medium">
                  {`${profile.years} years`}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Previously at</dt>
                <dd id="modal-prev" className="mt-1 font-medium">
                  {profile.prev}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Location</dt>
                <dd className="mt-1 font-medium">Kathmandu, Nepal</dd>
              </div>
              <div>
                <dt className="text-text-muted">Working hours</dt>
                <dd id="modal-hours" className="mt-1 font-medium">
                  {profile.hours}
                </dd>
              </div>
            </dl>
            <p
              id="modal-bio"
              className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-text-body"
            >
              {profile.bio}
            </p>
            <div id="modal-skills" className="mt-5 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-border px-2.5 py-1 text-[12px] text-text-body"
                >
                  {skill}
                </span>
              ))}
            </div>
            <button
              id="modal-request"
              type="button"
              className="btn mt-8 inline-flex h-11 items-center rounded-md bg-primary px-5 text-[14px] font-medium text-white hover:bg-primary-hover"
              onClick={() => profile && onRequest(profile)}
            >
              {`Request ${profile.name.split(" ")[0]}`}
            </button>
          </div>
        </article>
      )}
    </Modal>
  );
}
