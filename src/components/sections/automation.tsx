"use client";

import { useState } from "react";
import { CalendarRange, Clock3, Gauge } from "lucide-react";

type Toggle = {
  label: string;
  blurb: string;
  on: boolean;
};

const TOGGLES: Toggle[] = [
  {
    label: "Run today&rsquo;s prospect search",
    blurb: "Pulls people matching today&rsquo;s saved search, drafts emails for each.",
    on: true,
  },
  {
    label: "Approve drafts automatically",
    blurb: "Skip the review queue. Initial drafts go straight to send.",
    on: false,
  },
  {
    label: "Send approved emails",
    blurb: "Sends anything ready, inside your time window, until you hit the daily cap.",
    on: false,
  },
  {
    label: "Draft follow-ups when due",
    blurb: "Day 3, 7, 14 emails write themselves as they come up.",
    on: true,
  },
  {
    label: "Approve follow-ups automatically",
    blurb: "Skip review on follow-ups. Initial drafts can still wait for you.",
    on: false,
  },
];

const RAILS = [
  {
    icon: Gauge,
    label: "Daily caps",
    value: "25 in · 25 out",
    note: "Imports per day, sends per day. Editable. Hits the cap, stops.",
  },
  {
    icon: Clock3,
    label: "Time window",
    value: "09:00 — 17:00",
    note: "Plus your timezone. Drafts queue silently outside the window.",
  },
  {
    icon: CalendarRange,
    label: "30-day plan",
    value: "Recipe per day",
    note: "Build a month of searches. Skip a day, override the cap, or pause.",
  },
];

function ToggleSwitch({
  on,
  onClick,
  label,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={`relative inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-panel)] ${
        on
          ? "border-[var(--color-accent-hover)] bg-[var(--color-accent)]/90"
          : "border-[var(--color-line)] bg-[var(--color-panel)] hover:border-[var(--color-line-strong)] hover:bg-[var(--color-raised)]"
      }`}
    >
      <span
        className={`absolute top-[2px] size-[18px] rounded-full bg-[var(--color-fg)] transition-[left,transform] duration-200 ease-out ${
          on ? "left-[22px]" : "left-[2px]"
        }`}
        style={{ boxShadow: "0 2px 4px oklch(0 0 0 / 0.4)" }}
      />
    </button>
  );
}

export function Automation() {
  const [states, setStates] = useState<boolean[]>(() =>
    TOGGLES.map((t) => t.on),
  );

  const flip = (i: number) =>
    setStates((prev) => prev.map((on, idx) => (idx === i ? !on : on)));

  const onCount = states.filter(Boolean).length;

  return (
    <section
      id="automation"
      className="relative border-b border-[var(--color-line-soft)]"
    >
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Automation, on a dial</span>
          <h2 className="h-section mt-5 max-w-[20ch] text-[var(--color-fg)]">
            Hands-on by default. Hands-off when you say.
          </h2>
          <p className="mt-6 max-w-[64ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
            Five gates. Each one is off until you turn it on. Turn one on
            when you trust it; turn it back off the second you don&rsquo;t.
            The product won&rsquo;t pretend the AI is a human reviewer; it
            tells you exactly which gates are open and logs every run.
          </p>
          <p className="mt-4 mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-fg-subtle)]">
            Try it &mdash; click any toggle
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-[860px]">
          <div
            className="pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-3xl"
            style={{
              background:
                "radial-gradient(closest-side at 50% 0%, oklch(0.55 0.25 295 / 0.10), transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)]/70 p-6 sm:p-8 shadow-[0_30px_60px_-30px_oklch(0_0_0_/_0.6)]">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--color-line-soft)] pb-4">
              <span className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
                Settings &middot; Automation
              </span>
              <span
                className="mono text-[11px] uppercase tracking-[0.10em]"
                style={{
                  color:
                    onCount === 0
                      ? "var(--color-fg-subtle)"
                      : "var(--color-brand-hi)",
                }}
              >
                {onCount} of {TOGGLES.length} gates open
              </span>
            </div>
            <ul className="grid grid-cols-1 divide-y divide-[var(--color-line-soft)] md:grid-cols-2 md:divide-y-0 md:gap-x-10 md:gap-y-1">
              {TOGGLES.map((t, i) => (
                <li
                  key={t.label}
                  className={`grid grid-cols-[1fr_auto] items-start gap-x-5 py-4 ${
                    i >= 2 ? "md:border-t md:border-[var(--color-line-soft)]" : ""
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    <div
                      className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--color-fg)]"
                      dangerouslySetInnerHTML={{ __html: t.label }}
                    />
                    <p
                      className="max-w-[40ch] text-[13px] leading-[1.55] text-[var(--color-fg-muted)]"
                      dangerouslySetInnerHTML={{ __html: t.blurb }}
                    />
                  </div>
                  <ToggleSwitch
                    on={states[i]}
                    onClick={() => flip(i)}
                    label={t.label.replace(/&[a-z]+;/g, "'")}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-line-soft)] bg-[var(--color-line-soft)] sm:grid-cols-3">
          {RAILS.map(({ icon: Icon, label, value, note }) => (
            <div
              key={label}
              className="flex flex-col gap-3 bg-[var(--color-canvas)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="size-4 text-[var(--color-brand-hi)]" aria-hidden />
                <span className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-fg-muted)]">
                  {label}
                </span>
              </div>
              <div className="text-[22px] tracking-[-0.022em] text-[var(--color-fg)]">
                {value}
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--color-fg-muted)]">
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
