import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { IntroWipe } from "@/components/layout/IntroWipe";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Farshore Talent — Tech Talent from Nepal for Australian Teams",
    template: "%s | Farshore Talent",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU" className={figtree.variable} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{".reveal,.talent-card{opacity:1;translate:none;transform:none}"}</style>
        </noscript>
        <IntroWipe />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
