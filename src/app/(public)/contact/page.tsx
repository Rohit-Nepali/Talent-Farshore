import type { Metadata } from "next";
import { Contact } from "@/components/contact/Contact";
import { JoinPool } from "@/components/contact/JoinPool";
import { PageHero } from "@/components/ui/PageHero";
import { REPLY_TIME } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Farshore Talent who you need to hire or what you want to build. Specialists in Nepal can join our talent pool.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Tell us who you need <span className="text-accent">on your team</span>.</>}
        text={`Share the role, skills or project. Our Sydney team will reply within ${REPLY_TIME} with next steps.`}
        accent="var(--cyan)"
      />
      <Contact />
      <JoinPool />
    </>
  );
}
