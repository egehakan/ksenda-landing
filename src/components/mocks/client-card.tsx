type Client = {
  initials: string;
  name: string;
  role: string;
  status: "contacted" | "replied" | "in_progress" | "won";
  statusLabel: string;
  last: string;
  next: string;
  note?: string;
};

const CLIENTS: Client[] = [
  {
    initials: "SC",
    name: "Sarah Chen",
    role: "VP Marketing · Acme",
    status: "replied",
    statusLabel: "Replied",
    last: "3 days ago",
    next: "Hold — awaiting response",
    note: "Asked for case study + pricing.",
  },
  {
    initials: "MK",
    name: "Marcus Kelly",
    role: "Head of Growth · Lattice",
    status: "contacted",
    statusLabel: "Contacted",
    last: "5 days ago",
    next: "Day 7 follow-up · in 2 days",
  },
  {
    initials: "AR",
    name: "Ana Reyes",
    role: "Founder · Helio",
    status: "won",
    statusLabel: "Won",
    last: "14 days ago",
    next: "Sequence closed",
    note: "Annual contract signed.",
  },
];

const STATUS_STYLE: Record<Client["status"], string> = {
  contacted:
    "border-[var(--color-line-strong)] text-[var(--color-fg-muted)] bg-[var(--color-panel)]",
  replied:
    "border-[var(--color-brand-hi)]/55 text-[var(--color-brand-hi)] bg-[var(--color-accent-soft)]",
  in_progress:
    "border-[var(--color-line-strong)] text-[var(--color-fg-muted)] bg-[var(--color-panel)]",
  won: "border-[oklch(0.72_0.14_155_/_0.6)] text-[oklch(0.82_0.14_155)] bg-[oklch(0.72_0.14_155_/_0.10)]",
};

export function ClientCard() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-3xl"
        style={{
          background:
            "radial-gradient(closest-side at 70% 50%, oklch(0.55 0.25 295 / 0.10), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_30px_60px_-30px_oklch(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line-soft)] px-5 py-3">
          <span className="mono text-[11px] uppercase tracking-[0.10em] text-[var(--color-fg-muted)]">
            Clients &middot; 3 of 47
          </span>
          <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            This week
          </span>
        </div>

        <ul className="divide-y divide-[var(--color-line-soft)]">
          {CLIENTS.map((c) => (
            <li
              key={c.name}
              className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3 px-5 py-4 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-y-0"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-canvas)] text-[12.5px] font-medium text-[var(--color-fg)]">
                {c.initials}
              </div>

              <div className="flex min-w-0 flex-col gap-0.5">
                <div className="text-[13.5px] font-medium text-[var(--color-fg)]">
                  {c.name}
                </div>
                <div className="truncate text-[12px] text-[var(--color-fg-subtle)]">
                  {c.role}
                </div>
                {c.note && (
                  <div className="mt-1 text-[12px] leading-[1.5] text-[var(--color-fg-muted)]">
                    {c.note}
                  </div>
                )}
              </div>

              <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end sm:gap-1.5">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-[3px] mono text-[10px] uppercase tracking-[0.08em] ${STATUS_STYLE[c.status]}`}
                >
                  <span className="size-1.5 rounded-full bg-current" />
                  {c.statusLabel}
                </span>
                <div className="mono text-right text-[10.5px] text-[var(--color-fg-subtle)] sm:text-right">
                  {c.next}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-1 border-t border-[var(--color-line-soft)] bg-[var(--color-canvas)]/40 px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <span className="mono whitespace-nowrap text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            Auto follow-ups &middot; on
          </span>
          <span className="mono whitespace-nowrap text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            Today &middot; 4 sends queued
          </span>
        </div>
      </div>
    </div>
  );
}
