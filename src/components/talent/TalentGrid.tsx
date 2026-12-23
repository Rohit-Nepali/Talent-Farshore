"use client";

import { useRef, useState, type Ref } from "react";
import { flushSync } from "react-dom";
import { SPECIALISTS, type Specialist } from "@/content/talent";
import { ProfileDialog } from "./ProfileDialog";
import { TalentCard } from "./TalentCard";

interface TalentGridProps {
  ref: Ref<HTMLDivElement>;
  shown: Specialist[];
  /** Skip the cards' scroll entrance, once a filter has been used. */
  entered: boolean;
  /** Skills to highlight on the cards. */
  matchedSkills?: string[];
}

/** Every card stays mounted, so filtering can animate them; also owns the profile dialog. */
export function TalentGrid({ ref, shown, entered, matchedSkills = [] }: TalentGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Specialist | null>(null);

  const open = (specialist: Specialist) => {
    // Content must be in place before showModal, so the opening frame is complete.
    // The fade/rise itself is CSS-only (talent.css .profile-dialog).
    flushSync(() => setSelected(specialist));
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div ref={ref} className="talent-grid">
        {SPECIALISTS.map((specialist, index) => (
          <TalentCard
            key={specialist.id}
            specialist={specialist}
            index={index}
            hidden={!shown.includes(specialist)}
            entered={entered}
            matchedSkills={matchedSkills}
            onOpen={() => open(specialist)}
          />
        ))}
      </div>
      <ProfileDialog ref={dialogRef} specialist={selected} />
    </>
  );
}
