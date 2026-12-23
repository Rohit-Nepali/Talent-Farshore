import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/legacy/ui/icons";

/** Entrance order within the page intro (see "Page intro" in globals.css). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="hero"
      className="relative -mt-[72px] flex min-h-[640px] items-center bg-navy pt-[136px] pb-20 text-white lg:min-h-[760px] lg:pb-24"
      aria-label="Hero"
    >
      <div className="mx-auto w-full max-w-content px-6">
        <h1
          id="hero-title"
          className="intro-in text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-[60px] xl:text-[72px]"
          style={order(0)}
        >
          <span className="block">Build your tech team.</span>
          <span className="block text-blue-300">
            Without the Australian price tag.
          </span>
        </h1>

        <p
          className="intro-in mt-8 max-w-[520px] text-[18px] leading-[1.6] text-blue-200/85"
          style={order(1)}
        >
          Farshore Talent recruits vetted engineers in Nepal for Australian
          teams, and runs their payroll and employment, so you can focus on
          growing your company.
        </p>

        <div
          className="intro-in mt-10 flex flex-wrap items-center gap-3"
          style={order(2)}
        >
          <a
            href="#book-call"
            className="btn inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-[15px] font-medium text-white hover:bg-primary-hover"
          >
            Book a free 20-min call
            <ArrowIcon />
          </a>
          <a
            href="#talent"
            className="btn inline-flex h-12 items-center rounded-md border border-white/25 px-6 text-[15px] font-medium text-white hover:border-white/70"
          >
            Browse specialists
          </a>
        </div>
      </div>
    </section>
  );
}
