import { ThreadPreview } from "@/components/mocks/thread-preview";

const POINTS = [
  { num: "Day 3", body: "First follow-up. Short, lower pressure, references the original." },
  { num: "Day 7", body: "Second touch. Different angle on the same offer." },
  { num: "Day 14", body: "Final note. Closes the loop cleanly." },
];

export function FeatureFollowUps() {
  return (
    <section className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="order-2 lg:order-1 lg:pr-4">
            <ThreadPreview />
          </div>
          <div className="order-1 lg:order-2">
            <span className="eyebrow">Follow-ups that thread</span>
            <h2 className="h-section mt-4 max-w-[20ch] text-[var(--color-fg)]">
              Three follow-ups. One conversation.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
              The sequence runs on Day 3, 7, and 14, automatically, in the
              same thread as the original. Recipients see a reply, not a
              fourth cold email. The moment they answer, the rest of the
              sequence pauses on its own.
            </p>

            <ul className="mt-7 divide-y divide-[var(--color-line-soft)] border-y border-[var(--color-line-soft)]">
              {POINTS.map((p) => (
                <li key={p.num} className="grid grid-cols-[110px_1fr] items-baseline gap-x-5 py-4">
                  <span className="mono text-[12px] uppercase tracking-[0.10em] text-[var(--color-brand-hi)]">
                    {p.num}
                  </span>
                  <span className="text-[14.5px] leading-[1.6] text-[var(--color-fg-muted)]">
                    {p.body}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-[58ch] text-[13.5px] leading-[1.6] text-[var(--color-fg-subtle)]">
              Day offsets are configurable per template. Each step has its
              own prompt so the second follow-up doesn&rsquo;t read like the
              first one again.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
