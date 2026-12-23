import Image from "next/image";
import Link from "next/link";
import type { MouseEvent, Ref } from "react";
import { bookFor } from "@/content/links";
import { SPECIALIST_HOURS, SPECIALIST_LOCATION, type Specialist } from "@/content/talent";
import { experienceLabel, firstName, requestText } from "@/lib/talent";

interface ProfileDialogProps {
  ref: Ref<HTMLDialogElement>;
  specialist: Specialist | null;
}

const closeDialog = (event: MouseEvent<HTMLElement>) => event.currentTarget.closest("dialog")?.close();

export function ProfileDialog({ ref, specialist }: ProfileDialogProps) {
  return (
    <dialog
      ref={ref}
      className="profile-dialog"
      aria-labelledby="profile-name"
      // Only the backdrop and the transparent edge are the dialog itself.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      {specialist && (
        <article className="profile">
          <button type="button" className="profile-close" aria-label="Close profile" onClick={closeDialog}>×</button>
          <Image
            key={specialist.id}
            className="profile-photo"
            src={specialist.photo}
            alt={specialist.name}
            width={720}
            height={900}
            sizes="300px"
          />
          <div className="profile-text">
            <h2 id="profile-name">{specialist.name}</h2>
            <p>{specialist.role}</p>
            <dl>
              <div><dt>Experience</dt><dd>{experienceLabel(specialist)}</dd></div>
              <div><dt>Location</dt><dd>{SPECIALIST_LOCATION}</dd></div>
              <div><dt>Working hours</dt><dd>{SPECIALIST_HOURS}</dd></div>
            </dl>
            <p>{specialist.summary}</p>
            <ul className="skill-tags" aria-label="Skills">
              {(specialist.profileSkills ?? specialist.skills).map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            <Link className="btn" href={bookFor(requestText(specialist))} onClick={closeDialog}>
              Request {firstName(specialist)}
            </Link>
          </div>
        </article>
      )}
    </dialog>
  );
}
