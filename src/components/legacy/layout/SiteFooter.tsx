"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import { serviceMenu } from "@/components/legacy/lib/data";
import { dispatchOpenJoin, dispatchSelectService } from "@/components/legacy/lib/events";
import { ArrowIcon } from "@/components/legacy/ui/icons";
import { Stagger, TextReveal } from "@/components/legacy/ui/Reveal";

export function SiteFooter() {
  const handleJoinClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    dispatchOpenJoin();
  };

  return (
    <footer className="bg-navy text-white" aria-label="Footer">
      <div className="mx-auto max-w-content px-6 pt-24 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 border-b border-white/10 pb-16">
          <TextReveal
            as="h2"
            className="max-w-[620px] text-[36px] lg:text-[52px] font-semibold leading-[1.04] tracking-[-0.03em]"
          >
            <span className="text-reveal-inner">
              Ready to add your next engineer?
            </span>
          </TextReveal>
          <a
            href="#book-call"
            className="btn inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-primary px-6 text-[15px] font-medium text-white hover:bg-primary-hover"
          >
            Book a free 20-min call
            <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
          </a>
        </div>
        <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 text-[14px]">
          <div className="col-span-2 md:col-span-1">
            <p className="font-medium">Farshore Talent</p>
            <p className="mt-3 max-w-[240px] leading-[1.6] text-blue-200/65">
              Vetted tech talent from Nepal, employed and paid by us, working
              for Australian teams.
            </p>
          </div>
          <div>
            <p className="text-blue-200/50">Services</p>
            <ul className="mt-4 space-y-2.5 text-blue-100/85">
              {serviceMenu.map((item) => (
                <li key={item.index}>
                  <a
                    href="#services"
                    data-svc={item.index}
                    className="hover:text-white"
                    onClick={() => dispatchSelectService(item.index)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-blue-200/50">Company</p>
            <ul className="mt-4 space-y-2.5 text-blue-100/85">
              <li>
                <a href="#talent" className="hover:text-white">
                  Find talent
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white">
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#join"
                  className="hover:text-white"
                  onClick={handleJoinClick}
                >
                  For specialists
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-blue-200/50">Sydney office</p>
            <p className="mt-4 leading-[1.6] text-blue-100/85">
              North Sydney NSW 2060
              <br />
              Mon–Fri, 9:00am–5:30pm AEST
            </p>
          </div>
        </Stagger>
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] text-blue-200/50 sm:flex-row sm:justify-between">
          <p>© 2026 Farshore Talent Pty Ltd</p>
          <p>Registered in Sydney, Australia</p>
        </div>
      </div>
    </footer>
  );
}
