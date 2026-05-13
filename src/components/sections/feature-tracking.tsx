import { ClientCard } from "@/components/mocks/client-card";

const POINTS = [
  "Each contact moves through contacted, replied, in progress, won, lost.",
  "Replying flips the status and pauses the rest of the follow-up sequence.",
  "Notes per client live next to the thread. No copy-pasting into a spreadsheet.",
  "Filter by status to plan the day; the won pile is the only one that matters.",
];

export function FeatureTracking() {
  return (
    <section className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <span className="eyebrow">See who replied. Track every deal.</span>
            <h2 className="h-section mt-4 max-w-[20ch] text-[var(--color-fg)]">
              A pipeline you don&rsquo;t have to keep in a spreadsheet.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
              Once an email goes out, the contact enters a client lifecycle
              right next to their thread. Status changes ripple to the
              follow-up sequence automatically, so a reply never gets a
              robotic Day-7 nudge in the face.
            </p>

            <ul className="mt-7 space-y-3.5">
              {POINTS.map((p, i) => (
                <li key={p} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4">
                  <span className="mono text-[11px] tracking-[0.10em] text-[var(--color-fg-subtle)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-[1.6] text-[var(--color-fg)]">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pl-4">
            <ClientCard />
          </div>
        </div>
      </div>
    </section>
  );
}
