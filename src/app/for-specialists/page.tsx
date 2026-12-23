import type { Metadata } from "next";
import { Apply } from "@/components/specialists/Apply";
import { OpenRoles } from "@/components/talent/OpenRoles";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "For specialists",
  description: "Work full-time with Australian teams from Nepal. See open roles and send us your profile.",
};

export default function ForSpecialistsPage() {
  return (
    <>
      <PageHero
        eyebrow="For specialists in Nepal"
        title={<>Join Farshore’s <span className="text-accent">engineering network</span>.</>}
        text="Work full-time with Australian teams from Kathmandu. Pick a role below or send us your profile."
        accent="var(--green)"
      />
      <section className="roles-section" aria-label="Open roles">
        <div className="wrap">
          <OpenRoles />
        </div>
      </section>
      <Apply />
    </>
  );
}
