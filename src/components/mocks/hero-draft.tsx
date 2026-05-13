import { Check } from "lucide-react";

export function HeroDraft() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-x-10 -inset-y-14 rounded-[44px]"
        style={{
          background:
            "radial-gradient(closest-side at 55% 35%, oklch(0.55 0.25 295 / 0.22), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_50px_90px_-40px_oklch(0_0_0_/_0.75)]">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--color-line-soft)] px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <span className="size-2.5 rounded-full bg-[oklch(0.68_0.18_25)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.78_0.15_85)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.72_0.14_155)]" />
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-brand-hi)]/55 bg-[var(--color-accent-soft)] px-2.5 py-[3px] mono text-[10px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
            Draft &middot; Personalized
          </span>
          <span className="mono hidden shrink-0 whitespace-nowrap text-[10.5px] text-[var(--color-fg-subtle)] sm:inline">
            1 / 47 today
          </span>
        </div>

        <div className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 px-6 pt-5 pb-4 text-[13px]">
          <span className="mono text-[var(--color-fg-subtle)]">From</span>
          <span className="truncate text-[var(--color-fg-muted)]">
            hakan@ksenda.com
          </span>
          <span className="mono text-[var(--color-fg-subtle)]">To</span>
          <span className="truncate text-[var(--color-fg)]">
            sarah.chen@acme.com
            <span className="hidden text-[var(--color-fg-subtle)] sm:inline"> &middot; VP Marketing</span>
          </span>
          <span className="mono text-[var(--color-fg-subtle)]">Subject</span>
          <span className="text-[var(--color-fg)]">
            Quick thought on your Q2 launch
          </span>
        </div>

        <div className="space-y-3.5 border-t border-[var(--color-line-soft)] px-6 py-5 text-[14px] leading-[1.7] text-[var(--color-fg-muted)]">
          <p>Hi Sarah,</p>

          <p>
            Saw the{" "}
            <mark className="rounded-md bg-[var(--color-accent-soft)] px-1.5 py-0.5 font-medium text-[var(--color-fg)]">
              Acme launch video on Tuesday,
            </mark>
            shipping at that velocity with a 12-person team is
            unusual. The async-by-default note in your press deck was the
            part that stuck.
          </p>

          <p>
            I run Ksenda. We&rsquo;re building it for outbound teams in
            roughly the shape Acme is at right now &mdash; founders and SDR
            leads writing personalized cold emails one at a time, then
            losing the thread when follow-ups stack up. Three things that
            map to what you described:
          </p>

          <ul className="space-y-1.5 pl-4">
            <li className="relative">
              <span className="absolute -left-4 top-[10px] size-1 rounded-full bg-[var(--color-brand-hi)]" />
              Per-prospect drafts, not templates, so 100 sends still sound like one human.
            </li>
            <li className="relative">
              <span className="absolute -left-4 top-[10px] size-1 rounded-full bg-[var(--color-brand-hi)]" />
              Day 3, 7, 14 follow-ups thread into the original email, so replies stay in one place.
            </li>
            <li className="relative">
              <span className="absolute -left-4 top-[10px] size-1 rounded-full bg-[var(--color-brand-hi)]" />
              A review queue you can actually keep up with, not &ldquo;send 500 and pray.&rdquo;
            </li>
          </ul>

          <p>
            Worth 15 minutes next week to compare notes? Tuesday or Wednesday
            afternoons US Pacific are open on my end &mdash; I&rsquo;ll work
            around what&rsquo;s best for you.
          </p>

          <p className="text-[var(--color-fg-subtle)]">
            Best,
            <br />
            Hakan
            <br />
            <span className="text-[var(--color-fg-subtle)]">Founder &middot; Ksenda</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[var(--color-line-soft)] bg-[var(--color-canvas)]/40 px-6 py-3">
          <span className="inline-flex items-center gap-2 mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
            Personalized line
          </span>
          <span className="hidden h-3 w-px bg-[var(--color-line)] sm:block" />
          <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            Day 3 &middot; 7 &middot; 14 follow-ups queued
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-line-soft)] bg-[var(--color-canvas)]/60 px-5 py-3">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--color-accent-fg)] shadow-[0_8px_20px_-12px_oklch(0.55_0.25_295_/_0.7)]"
          >
            <Check className="size-3.5" />
            Approve &amp; send
          </button>
          <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            Pending your review
          </span>
        </div>
      </div>

      <div className="relative z-[1] ml-auto mt-3 inline-flex max-w-full items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-line-soft)] bg-[var(--color-canvas)]/90 px-3.5 py-2 shadow-[0_20px_40px_-20px_oklch(0_0_0_/_0.6)] backdrop-blur-sm sm:gap-3 sm:px-4">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-brand-hi)] opacity-40" />
          <span className="relative inline-flex size-2 rounded-full bg-[var(--color-brand-hi)]" />
        </span>
        <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-muted)] sm:text-[11px]">
          <span className="sm:hidden">46 more queued today</span>
          <span className="hidden sm:inline">46 more personalized drafts queued today</span>
        </span>
      </div>
    </div>
  );
}
