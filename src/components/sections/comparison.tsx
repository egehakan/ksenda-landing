import { Check, X } from "lucide-react";

type Row = { with: string; without: string };

const ROWS: Row[] = [
  {
    with: "Each email written for one specific person.",
    without: "Same template mail-merged to 500 people.",
  },
  {
    with: "Day 3, 7, 14 follow-ups thread automatically.",
    without: "&ldquo;Did I follow up with them?&rdquo; on a sticky note.",
  },
  {
    with: "Send from your own inbox, on your own domain.",
    without: "Shared sending pools and warm-up rituals.",
  },
  {
    with: "Reply lands in the same thread you started.",
    without: "Replies scattered across four cold-email tools.",
  },
  {
    with: "Pay only the API costs you&rsquo;d pay anyway.",
    without: "$200+ per month per seat, with a usage meter.",
  },
  {
    with: "Dial automation up or down per step.",
    without: "All-or-nothing &lsquo;sequences&rsquo; that fire on their own.",
  },
];

export function Comparison() {
  return (
    <section id="compare" className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Why this exists</span>
          <h2 className="h-section mt-5 max-w-[24ch] text-[var(--color-fg)]">
            The same job, done two ways.
          </h2>
          <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
            Most cold-email tools are built around shared sending and
            per-seat pricing. Ksenda is built around your inbox and your
            keys. Here&rsquo;s how that shows up.
          </p>
        </div>

        {/* Mobile: each row is a self-contained card with both halves */}
        <div className="mt-12 flex flex-col gap-3 md:hidden">
          {ROWS.map((r) => (
            <div
              key={r.with}
              className="overflow-hidden rounded-xl border border-[var(--color-line-soft)]"
            >
              <div className="border-b border-[var(--color-line-soft)] bg-[var(--color-panel)]/40 px-5 py-4">
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-[var(--color-brand-hi)]/15 text-[var(--color-brand-hi)]">
                    <Check className="size-3" />
                  </span>
                  <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
                    With Ksenda
                  </span>
                </div>
                <p
                  className="text-[15px] leading-[1.55] text-[var(--color-fg)]"
                  dangerouslySetInnerHTML={{ __html: r.with }}
                />
              </div>
              <div className="bg-[var(--color-canvas)] px-5 py-4">
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="inline-flex size-5 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-fg-subtle)]">
                    <X className="size-3" />
                  </span>
                  <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
                    Without
                  </span>
                </div>
                <p
                  className="text-[14.5px] leading-[1.55] text-[var(--color-fg-subtle)]"
                  dangerouslySetInnerHTML={{ __html: r.without }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: side-by-side 2-column table */}
        <div className="mt-14 hidden overflow-hidden rounded-2xl border border-[var(--color-line-soft)] md:grid md:grid-cols-2">
          <div className="relative border-r border-[var(--color-line-soft)] bg-[var(--color-panel)]/50 px-6 py-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-[var(--color-brand-hi)]/15 text-[var(--color-brand-hi)]">
                <Check className="size-3" />
              </span>
              <span className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
                With Ksenda
              </span>
            </div>
          </div>
          <div className="relative bg-[var(--color-canvas)] px-6 py-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-5 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-fg-subtle)]">
                <X className="size-3" />
              </span>
              <span className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
                Without Ksenda
              </span>
            </div>
          </div>

          {ROWS.map((r) => (
            <div key={r.with} className="contents">
              <div className="border-r border-t border-[var(--color-line-soft)] bg-[var(--color-panel)]/35 px-6 py-5">
                <p
                  className="text-[15px] leading-[1.6] text-[var(--color-fg)]"
                  dangerouslySetInnerHTML={{ __html: r.with }}
                />
              </div>
              <div className="border-t border-[var(--color-line-soft)] bg-[var(--color-canvas)] px-6 py-5">
                <p
                  className="text-[15px] leading-[1.6] text-[var(--color-fg-subtle)]"
                  dangerouslySetInnerHTML={{ __html: r.without }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
