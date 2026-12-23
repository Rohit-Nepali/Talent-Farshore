"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Reveal, TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon } from "@/components/legacy/ui/icons";
import { onFarshoreEvent, PREFILL_ROLE_EVENT } from "@/components/legacy/lib/events";

const DEFAULT_TEAM_SIZE = "11–50 staff";
const DEFAULT_START = "As soon as possible (2–3 weeks)";
const DEFAULT_TIME = "Morning (9am–12pm AEST)";

export function BookCall() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState(DEFAULT_TEAM_SIZE);
  const [start, setStart] = useState(DEFAULT_START);
  const [time, setTime] = useState(DEFAULT_TIME);
  const [error, setError] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  // The role field is uncontrolled: it is only ever written from outside
  // (the ?role= deep link and cross-section prefill events), so the effect
  // syncs the DOM directly instead of mirroring the value in state.
  const roleRef = useRef<HTMLInputElement | null>(null);
  const pendingRoleRef = useRef<string | null>(null);

  useEffect(() => {
    const applyPrefill = (text: string) => {
      pendingRoleRef.current = text;
      if (roleRef.current) roleRef.current.value = text;
      setSummary(null);
      setError(false);
    };
    const roleParam = new URLSearchParams(window.location.search).get("role");
    if (roleParam) applyPrefill(roleParam);
    const unsubscribe = onFarshoreEvent<string>(PREFILL_ROLE_EVENT, applyPrefill);
    return unsubscribe;
  }, []);

  // A prefill that arrives while the confirmation is showing applies once
  // the form remounts.
  useEffect(() => {
    if (summary === null && pendingRoleRef.current && roleRef.current) {
      roleRef.current.value = pendingRoleRef.current;
      pendingRoleRef.current = null;
    }
  }, [summary]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const trimmedRole = roleRef.current?.value.trim() ?? "";
    if (!trimmedName || !trimmedEmail || !trimmedCompany || !trimmedRole) {
      setError(true);
      return;
    }
    setError(false);
    setSummary(
      `Thanks ${trimmedName} (${trimmedCompany}). We've noted your request for "${trimmedRole}" and your preference for ${time}. Our Sydney team will email ${trimmedEmail} within one business day.`,
    );
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setCompany("");
    setTeamSize(DEFAULT_TEAM_SIZE);
    pendingRoleRef.current = null;
    if (roleRef.current) roleRef.current.value = "";
    setStart(DEFAULT_START);
    setTime(DEFAULT_TIME);
    setSummary(null);
    setError(false);
  };

  return (
    <section
      id="book-call"
      className="bg-canvas border-t border-border py-24 lg:py-28"
      aria-label="Book a free 20-min call"
    >
      <div className="mx-auto max-w-content px-6 grid lg:grid-cols-[0.9fr_1.4fr] gap-12 lg:gap-20 items-start">
        <Reveal className="lg:sticky lg:top-32">
          <TextReveal className="text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]">
            <span className="text-reveal-line">
              <span className="text-reveal-inner">
                Book a free 20-min hiring call.
              </span>
            </span>
          </TextReveal>
          <p className="mt-5 text-[15px] leading-[1.65] text-text-body">
            Talk directly with our Sydney team about the role you&rsquo;re
            hiring for. You&rsquo;ll leave with:
          </p>
          <ul className="mt-6 border-t border-border text-[15px]">
            <li className="border-b border-border py-3.5">
              Realistic salary benchmarks
            </li>
            <li className="border-b border-border py-3.5">
              A hiring timeline you can plan around
            </li>
            <li className="border-b border-border py-3.5">
              Sample profiles matched to your stack
            </li>
          </ul>
          <div className="mt-8 text-[13px] text-text-body">
            <p className="font-medium text-text-strong">
              Farshore Talent Pty Ltd
            </p>
            <dl className="mt-3 grid grid-cols-[72px_1fr] gap-y-1.5">
              <dt className="text-text-muted">Office</dt>
              <dd>North Sydney NSW 2060</dd>
              <dt className="text-text-muted">Hours</dt>
              <dd>Mon–Fri, 9:00am–5:30pm AEST</dd>
            </dl>
          </div>
        </Reveal>

        <Reveal className="rounded-lg border border-border bg-white p-6 sm:p-10">
          {summary ? (
            <div id="booking-confirmation" className="py-4">
              <h3 className="text-[24px] font-semibold tracking-[-0.02em]">
                We&rsquo;ll reply within one business day
              </h3>
              <p
                id="confirmation-summary"
                className="mt-3 text-[15px] leading-[1.65] text-text-body"
              >
                {summary}
              </p>
              <button
                id="reset-booking"
                type="button"
                className="mt-6 h-10 rounded-md border border-border px-4 text-[14px] font-medium text-primary hover:border-primary"
                onClick={handleReset}
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form
              id="booking-form"
              className="grid gap-5"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <label
                  htmlFor="book-name"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Your name *
                  <input
                    id="book-name"
                    type="text"
                    required
                    placeholder="Daniel Chen"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="h-11 w-full min-w-0 rounded-md border border-border text-[15px] font-normal focus:border-primary focus:ring-primary"
                  />
                </label>
                <label
                  htmlFor="book-email"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Work email *
                  <input
                    id="book-email"
                    type="email"
                    required
                    placeholder="daniel@company.com.au"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-11 w-full min-w-0 rounded-md border border-border text-[15px] font-normal focus:border-primary focus:ring-primary"
                  />
                </label>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <label
                  htmlFor="book-company"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Company *
                  <input
                    id="book-company"
                    type="text"
                    required
                    placeholder="Acme SaaS Pty Ltd"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    className="h-11 w-full min-w-0 rounded-md border border-border text-[15px] font-normal focus:border-primary focus:ring-primary"
                  />
                </label>
                <label
                  htmlFor="book-team-size"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Engineering team size
                  <select
                    id="book-team-size"
                    value={teamSize}
                    onChange={(event) => setTeamSize(event.target.value)}
                    className="h-11 w-full min-w-0 max-w-full truncate rounded-md border border-border pr-10 text-[15px] font-normal focus:border-primary focus:ring-primary"
                  >
                    <option>1–10 staff</option>
                    <option>11–50 staff</option>
                    <option>51–200 staff</option>
                    <option>200+ staff</option>
                  </select>
                </label>
              </div>
              <label
                htmlFor="book-role"
                className="grid gap-2 text-[13px] font-medium"
              >
                Role, skills or specialist requested *
                <input
                  id="book-role"
                  ref={roleRef}
                  type="text"
                  required
                  placeholder="e.g. Senior React + Node.js engineer, or Anika Shrestha"
                  className="h-11 rounded-md border border-border text-[15px] font-normal focus:border-primary focus:ring-primary"
                />
              </label>
              <div className="grid sm:grid-cols-2 gap-5">
                <label
                  htmlFor="book-start"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Preferred start
                  <select
                    id="book-start"
                    value={start}
                    onChange={(event) => setStart(event.target.value)}
                    className="h-11 w-full min-w-0 max-w-full truncate rounded-md border border-border pr-10 text-[15px] font-normal focus:border-primary focus:ring-primary"
                  >
                    <option>As soon as possible (2–3 weeks)</option>
                    <option>Within 1–2 months</option>
                    <option>Just exploring options</option>
                  </select>
                </label>
                <label
                  htmlFor="book-time"
                  className="grid min-w-0 gap-2 text-[13px] font-medium"
                >
                  Preferred call time (AEST)
                  <select
                    id="book-time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className="h-11 w-full min-w-0 max-w-full truncate rounded-md border border-border pr-10 text-[15px] font-normal focus:border-primary focus:ring-primary"
                  >
                    <option>Morning (9am–12pm AEST)</option>
                    <option>Afternoon (12pm–4pm AEST)</option>
                    <option>Late afternoon (4pm–5:30pm AEST)</option>
                  </select>
                </label>
              </div>
              {error && (
                <p
                  id="booking-error"
                  role="alert"
                  className="text-[13px] font-medium text-error"
                >
                  Please complete your name, work email, company and role
                  needed.
                </p>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="btn inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-[15px] font-medium text-white hover:bg-primary-hover"
                >
                  Book my free call
                  <ArrowIcon />
                </button>
                <span className="text-[13px] text-text-muted">
                  We reply within one business day
                </span>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default BookCall;
