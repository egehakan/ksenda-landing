type Msg = {
  day: string;
  badge: string;
  body: string;
  tone: "sent" | "scheduled" | "pending";
};

const MESSAGES: Msg[] = [
  {
    day: "Day 0",
    badge: "Initial",
    body: "Hi Sarah, saw the Acme launch video on Tuesday, open to a 15-minute call?",
    tone: "sent",
  },
  {
    day: "Day 3",
    badge: "Follow-up 1",
    body: "Hey Sarah — circling back. Worth a quick look at how we&rsquo;d set this up for Acme?",
    tone: "sent",
  },
  {
    day: "Day 7",
    badge: "Follow-up 2",
    body: "One more nudge: 10 minutes on Thursday or Friday next week?",
    tone: "scheduled",
  },
  {
    day: "Day 14",
    badge: "Final",
    body: "Last note: I&rsquo;ll close the loop unless this lands better in a couple of weeks.",
    tone: "pending",
  },
];

const TONE: Record<Msg["tone"], { label: string; dot: string; text: string }> = {
  sent: {
    label: "SENT",
    dot: "bg-[var(--color-fg)]",
    text: "text-[var(--color-fg-muted)]",
  },
  scheduled: {
    label: "SCHEDULED",
    dot: "bg-[var(--color-brand-hi)] shadow-[0_0_0_4px_var(--color-accent-soft)]",
    text: "text-[var(--color-fg-muted)]",
  },
  pending: {
    label: "QUEUED",
    dot: "bg-[var(--color-fg-subtle)]",
    text: "text-[var(--color-fg-subtle)]",
  },
};

export function ThreadPreview() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-3xl"
        style={{
          background:
            "radial-gradient(closest-side at 30% 50%, oklch(0.55 0.25 295 / 0.10), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_30px_60px_-30px_oklch(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between border-b border-[var(--color-line-soft)] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="mono text-[11px] uppercase tracking-[0.10em] text-[var(--color-fg-muted)]">
              Thread
            </span>
            <span className="text-[12.5px] text-[var(--color-fg)]">
              Quick thought on your Q2 launch
            </span>
          </div>
          <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            4 messages
          </span>
        </div>

        <ol className="relative">
          <span
            className="pointer-events-none absolute left-[33px] top-6 bottom-6 w-px bg-[var(--color-line)]"
            aria-hidden
          />
          {MESSAGES.map((m) => {
            const tone = TONE[m.tone];
            return (
              <li
                key={m.day}
                className="relative grid grid-cols-[68px_1fr] items-start gap-x-4 px-5 py-4"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`size-2.5 shrink-0 rounded-full ${tone.dot}`}
                    aria-hidden
                  />
                  <span className="mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-fg-subtle)]">
                    {m.day}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[12.5px] font-medium text-[var(--color-fg)]">
                      {m.badge}
                    </span>
                    <span className="mono text-[10px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
                      {tone.label}
                    </span>
                  </div>
                  <p
                    className={`text-[13.5px] leading-[1.55] ${tone.text}`}
                    dangerouslySetInnerHTML={{ __html: m.body }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
