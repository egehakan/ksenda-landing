import { Search, Sparkles } from "lucide-react";

function StepFindMock() {
  return (
    <div className="mt-6 flex flex-col gap-2.5">
      <div className="flex items-center gap-2 rounded-md border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-2">
        <Search className="size-3.5 text-[var(--color-fg-subtle)]" aria-hidden />
        <span className="mono text-[12px] text-[var(--color-fg-muted)]">
          Head of Marketing &middot; 11&ndash;50
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["Series A", "B2B SaaS", "United States", "+ 2"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-[var(--color-line-soft)] bg-[var(--color-panel)] px-2.5 py-[2px] mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-fg-muted)]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function StepAiMock() {
  return (
    <div className="mt-6 flex flex-col gap-2 rounded-md border border-[var(--color-line)] bg-[var(--color-canvas)] p-3">
      <div className="flex items-center gap-2">
        <Sparkles className="size-3.5 text-[var(--color-brand-hi)]" aria-hidden />
        <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
          Drafting · 12 of 25
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-1.5 w-[88%] rounded-full bg-[var(--color-line)]" />
        <div className="h-1.5 w-[72%] rounded-full bg-[var(--color-line)]" />
        <div className="h-1.5 w-[40%] rounded-full bg-[var(--color-accent-soft)]" />
      </div>
    </div>
  );
}

function StepReviewMock() {
  return (
    <div className="mt-6 flex flex-col gap-2">
      {[
        { label: "Approve initial drafts", on: false },
        { label: "Auto-send approved", on: true },
        { label: "Auto follow-ups", on: true },
      ].map((row) => (
        <div
          key={row.label}
          className="flex items-center justify-between rounded-md border border-[var(--color-line-soft)] bg-[var(--color-canvas)] px-3 py-2"
        >
          <span className="text-[12.5px] text-[var(--color-fg-muted)]">{row.label}</span>
          <span
            className={`relative inline-flex h-[18px] w-[32px] items-center rounded-full border ${
              row.on
                ? "border-[var(--color-accent-hover)] bg-[var(--color-accent)]/85"
                : "border-[var(--color-line)] bg-[var(--color-panel)]"
            }`}
            aria-hidden
          >
            <span
              className={`absolute top-[1.5px] size-[13px] rounded-full bg-[var(--color-fg)] transition-[left] duration-200 ease-out ${
                row.on ? "left-[16px]" : "left-[1.5px]"
              }`}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

function StepFollowUpMock() {
  const NODES = [
    { day: "D0", done: true },
    { day: "D3", done: true },
    { day: "D7", scheduled: true },
    { day: "D14", queued: true },
  ];
  return (
    <div className="mt-6">
      <ol className="relative">
        <span
          className="pointer-events-none absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-line)]"
          aria-hidden
        />
        {NODES.map((n, i) => (
          <li key={n.day} className={`relative flex items-center gap-3 ${i === 0 ? "" : "mt-2.5"}`}>
            <span
              className={`relative z-10 size-3.5 shrink-0 rounded-full border ${
                n.done
                  ? "border-[var(--color-fg)] bg-[var(--color-fg)]"
                  : n.scheduled
                  ? "border-[var(--color-brand-hi)] bg-[var(--color-brand-hi)] shadow-[0_0_0_3px_var(--color-accent-soft)]"
                  : "border-[var(--color-line-strong)] bg-[var(--color-panel)]"
              }`}
              aria-hidden
            />
            <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)] w-7">
              {n.day}
            </span>
            <span className="text-[12.5px] text-[var(--color-fg-muted)]">
              {n.done ? "Sent" : n.scheduled ? "Drafted, ready" : "Queued"}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const STEPS: { num: string; title: string; body: string; Mock: React.ComponentType }[] = [
  {
    num: "01",
    title: "Find the right people.",
    body: "Search by role, company size, industry, and location. Or paste in decision-makers you already have. Per-tenant exclusion lists keep you from emailing the same person twice.",
    Mock: StepFindMock,
  },
  {
    num: "02",
    title: "AI writes each email.",
    body: "Drafts are personalized to the person, the company, and your offer. Use one prompt or many. Every draft is editable in seconds, not minutes.",
    Mock: StepAiMock,
  },
  {
    num: "03",
    title: "Review what matters. Skip the rest.",
    body: "Approve every email by hand, or flip the auto-approve and auto-send toggles per-step as you start to trust the prompts. Daily caps and a time window keep things sane.",
    Mock: StepReviewMock,
  },
  {
    num: "04",
    title: "Follow up. Track replies.",
    body: "Day 3, Day 7, Day 14 follow-ups generate automatically and thread into the original message. Clients move from contacted to replied to won, and the sequence pauses the second they answer.",
    Mock: StepFollowUpMock,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="h-section mt-4 max-w-[22ch] text-[var(--color-fg)]">
              Four steps from a blank inbox to a reply queue.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[15px] leading-[1.6] text-[var(--color-fg-muted)]">
            You start hands-on. You decide how much to automate. Nothing
            runs that you didn&rsquo;t turn on.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-line-soft)] bg-[var(--color-line-soft)] md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map(({ num, title, body, Mock }) => (
            <li
              key={num}
              className="flex flex-col gap-4 bg-[var(--color-canvas)] p-7 sm:p-8"
            >
              <div className="flex items-baseline justify-between">
                <span className="mono text-[12px] tracking-[0.12em] text-[var(--color-fg-subtle)]">
                  {num}
                </span>
                <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
                  Step
                </span>
              </div>
              <h3 className="text-[clamp(1.25rem,1.6vw,1.5rem)] font-medium tracking-[-0.02em] text-[var(--color-fg)]">
                {title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[var(--color-fg-muted)]">
                {body}
              </p>
              <Mock />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
