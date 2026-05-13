import { EmailPreview } from "@/components/mocks/email-preview";

const POINTS = [
  "Pulls a real, specific detail about the person or company into every email.",
  "One prompt for your offer; the AI handles the per-lead variation.",
  "Edit subject, body, or recipient in the review queue before approving.",
  "Tone stays consistent so a hundred sends still sound like one human.",
];

export function FeaturePersonalized() {
  return (
    <section id="features" className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <span className="eyebrow">Real replies, not template bait</span>
            <h2 className="h-section mt-4 max-w-[18ch] text-[var(--color-fg)]">
              Every email reads like you wrote it.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
              The AI grounds each draft in something specific the recipient
              actually did or shipped. That&rsquo;s the difference between
              landing in their reply queue and landing in their spam folder.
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
            <EmailPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
