import type { ReactNode } from "react";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { IntroWipe } from "./IntroWipe";
import { SiteHeader } from "./SiteHeader";

/** Intro, header and footer around every public page. The admin panel does not use it. */
export function PublicChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <IntroWipe />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
