"use client";

/* eslint-disable @next/next/no-img-element -- local SVG logos served as-is */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { serviceMenu } from "@/components/legacy/lib/data";
import { dispatchOpenJoin, dispatchSelectService } from "@/components/legacy/lib/events";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/legacy/ui/icons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpenState] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileOpenRef = useRef(false);
  const heroBottomRef = useRef(0);
  const lastYRef = useRef(0);
  const navTickingRef = useRef(false);

  /* Keep the ref in sync synchronously so the scroll handler below (and the
     document-level listeners) always read the current open state, as the
     source read `is-menu-open` off the class list. */
  const setMobileOpen = useCallback((open: boolean) => {
    mobileOpenRef.current = open;
    setMobileOpenState(open);
  }, []);

  useEffect(() => {
    const measureNav = () => {
      const hero = document.getElementById("hero");
      heroBottomRef.current = hero ? hero.offsetTop + hero.offsetHeight : 0;
    };
    const updateNav = () => {
      navTickingRef.current = false;
      const y = Math.max(0, window.scrollY);
      setScrolled(y > heroBottomRef.current - 72);
      if (y < 240) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }
      const dy = y - lastYRef.current;
      if (Math.abs(dy) < 6) return;
      if (dy > 0) {
        const active = document.activeElement;
        const focusInside = active
          ? (headerRef.current?.contains(active) ?? false)
          : false;
        if (!focusInside && !mobileOpenRef.current) {
          setHidden(true);
          setServicesOpen(false);
        }
      } else {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    let rafId = 0;
    const onScroll = () => {
      if (!navTickingRef.current) {
        navTickingRef.current = true;
        rafId = requestAnimationFrame(updateNav);
      }
    };
    const onNavResize = () => {
      measureNav();
      onScroll();
    };

    measureNav();
    lastYRef.current = window.scrollY;
    updateNav();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onNavResize);
    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) onNavResize();
      });
    }
    /* Dismissing the announcement bar shifts the hero up 40px; remeasure
       when its height transition ends, as in the source. */
    const announcementBar = document.getElementById("announcement-bar");
    announcementBar?.addEventListener("transitionend", onNavResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onNavResize);
      announcementBar?.removeEventListener("transitionend", onNavResize);
    };
  }, []);

  /* Services dropdown: any document click closes it (the toggle button
     stops propagation, so its own click does not immediately re-close). */
  useEffect(() => {
    const onDocumentClick = () => setServicesOpen(false);
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  /* Mobile menu: outside click (outside the whole header), Escape, and
     resizing up to desktop all close it. */
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        mobileOpenRef.current &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [setMobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpenRef.current) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [setMobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setMobileOpen]);

  const handleServicesBtnClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setServicesOpen((open) => !open);
  };

  const handleMenuBtnClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const next = !mobileOpenRef.current;
    setMobileOpen(next);
    if (next) setHidden(false);
  };

  const handleJoinClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    dispatchOpenJoin();
  };

  const handleMobileJoinClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    dispatchOpenJoin();
  };

  return (
    <header
      id="main-nav"
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className={`sticky top-0 z-40 h-[72px] border-b${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}${mobileOpen ? " is-menu-open" : ""}`}
    >
      {/* Three groups: logo | primary links | actions. Spaced between below 1280px, links centred from 1280px. */}
      <div
        className="intro-in mx-auto flex h-full max-w-frame items-center justify-between gap-6 px-5 lg:px-10 xl:grid xl:grid-cols-[1fr_auto_1fr]"
        style={{ "--i": 4 } as CSSProperties}
      >
        <a
          href="#top"
          aria-label="Farshore Talent home"
          className="shrink-0 xl:justify-self-start"
        >
          <img
            className="logo-light"
            src="/assets/logo-white.svg"
            width={140}
            height={34}
            alt=""
            aria-hidden="true"
          />
          <img
            className="logo-dark"
            src="/assets/logo.svg"
            width={140}
            height={34}
            alt=""
            aria-hidden="true"
          />
        </a>
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[14px]"
          aria-label="Primary"
        >
          <div className="relative">
            <button
              id="services-btn"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              className="nav-link inline-flex items-center gap-1"
              onClick={handleServicesBtnClick}
            >
              Services
              <ChevronDownIcon />
            </button>
            {servicesOpen && (
              <div
                id="services-menu"
                className="absolute left-0 top-full mt-4 w-[280px] rounded-lg bg-white border border-border shadow-[0_16px_40px_-16px_rgba(11,25,43,.25)] py-2 z-50"
              >
                {serviceMenu.map((item) => (
                  <a
                    key={item.index}
                    href="#services"
                    data-svc={item.index}
                    className="block px-4 py-2.5 hover:bg-canvas"
                    onClick={() => {
                      setServicesOpen(false);
                      dispatchSelectService(item.index);
                    }}
                  >
                    <span className="block text-[14px] font-medium text-text-strong">
                      {item.label}
                    </span>
                    <span className="block text-[12px] text-text-muted">
                      {item.description}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="#talent" className="nav-link">
            Find talent
          </a>
          <a href="#how-it-works" className="nav-link">
            How it works
          </a>
          <a href="#compare" className="nav-link">
            Why Farshore
          </a>
          <a href="#faq" className="nav-link">
            FAQ
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-3 xl:justify-self-end">
          <a
            href="#join"
            className="nav-secondary btn hidden md:inline-flex h-10 items-center whitespace-nowrap rounded-md border px-3 xl:px-4 text-[14px]"
            onClick={handleJoinClick}
          >
            For specialists
          </a>
          <a
            href="#book-call"
            className="btn inline-flex h-10 items-center whitespace-nowrap rounded-md bg-primary px-3 xl:px-4 text-[14px] font-medium text-white hover:bg-primary-hover"
          >
            Book a free 20-min call
          </a>
          <button
            id="menu-btn"
            ref={menuBtnRef}
            type="button"
            className="nav-link -mr-2 inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={handleMenuBtnClick}
          >
            <MenuIcon className="menu-icon-open h-[22px] w-[22px]" />
            <CloseIcon className="menu-icon-close h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu (below lg): same destinations as the desktop links */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-border bg-white shadow-[0_16px_40px_-16px_rgba(11,25,43,.25)] lg:hidden"
        >
          <nav className="mx-auto max-w-frame px-5 pb-6 pt-2" aria-label="Mobile">
            <p className="px-1 pt-3 text-[12px] font-medium text-text-muted">
              Services
            </p>
            <ul className="mt-1 border-b border-border pb-3">
              {serviceMenu.map((item) => (
                <li key={item.index}>
                  <a
                    href="#services"
                    data-svc={item.index}
                    className="block rounded-md px-1 py-2.5 text-[16px] font-medium text-text-strong hover:bg-canvas"
                    onClick={() => {
                      setMobileOpen(false);
                      dispatchSelectService(item.index);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="border-b border-border py-3">
              <li>
                <a
                  href="#talent"
                  className="block rounded-md px-1 py-2.5 text-[16px] font-medium text-text-strong hover:bg-canvas"
                  onClick={() => setMobileOpen(false)}
                >
                  Find talent
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="block rounded-md px-1 py-2.5 text-[16px] font-medium text-text-strong hover:bg-canvas"
                  onClick={() => setMobileOpen(false)}
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#compare"
                  className="block rounded-md px-1 py-2.5 text-[16px] font-medium text-text-strong hover:bg-canvas"
                  onClick={() => setMobileOpen(false)}
                >
                  Why Farshore
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="block rounded-md px-1 py-2.5 text-[16px] font-medium text-text-strong hover:bg-canvas"
                  onClick={() => setMobileOpen(false)}
                >
                  FAQ
                </a>
              </li>
            </ul>
            <div className="grid gap-3 pt-5 sm:grid-cols-2">
              <a
                href="#join"
                className="btn inline-flex h-11 items-center justify-center rounded-md border border-border px-4 text-[15px] font-medium text-primary hover:border-primary"
                onClick={handleMobileJoinClick}
              >
                For specialists
              </a>
              <a
                href="#book-call"
                className="btn inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 text-[15px] font-medium text-white hover:bg-primary-hover"
                onClick={() => setMobileOpen(false)}
              >
                Book a free 20-min call
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
