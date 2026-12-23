/**
 * Homepage composition (replication of ../index.html), top to bottom.
 * Each section is a self-contained component in src/components; shared
 * state travels over the typed window events in src/lib/events.ts
 * (service deep links, booking prefill, specialists modal), exactly as
 * the source's delegated handlers decoupled them.
 */

import { AnnouncementBar } from "@/components/legacy/layout/AnnouncementBar";
import { SiteHeader } from "@/components/legacy/layout/SiteHeader";
import { SiteFooter } from "@/components/legacy/layout/SiteFooter";
import { Hero } from "@/components/legacy/home/Hero";
import { ClientsMarquee } from "@/components/legacy/home/ClientsMarquee";
import { Problems } from "@/components/legacy/home/Problems";
import { Services } from "@/components/legacy/home/Services";
import { TalentPreview } from "@/components/legacy/home/TalentPreview";
import { Comparison } from "@/components/legacy/home/Comparison";
import { HowItWorks } from "@/components/legacy/home/HowItWorks";
import { SharedHours } from "@/components/legacy/home/SharedHours";
import { Faq } from "@/components/legacy/home/Faq";
import { BookCall } from "@/components/legacy/home/BookCall";

export default function LegacyHome() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main id="top">
        <Hero />
        <ClientsMarquee />
        <Problems />
        <Services />
        <TalentPreview />
        <Comparison />
        <HowItWorks />
        <SharedHours />
        <Faq />
        <BookCall />
      </main>
      <SiteFooter />
    </>
  );
}
