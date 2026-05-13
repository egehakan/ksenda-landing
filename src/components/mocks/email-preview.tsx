import { Paperclip, Send } from "lucide-react";

export function EmailPreview() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-3xl"
        style={{
          background:
            "radial-gradient(closest-side at 70% 30%, oklch(0.55 0.25 295 / 0.12), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_30px_60px_-30px_oklch(0_0_0_/_0.6)]">
        <div className="flex items-center justify-between border-b border-[var(--color-line-soft)] px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[oklch(0.68_0.18_25)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.78_0.15_85)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.72_0.14_155)]" />
          </div>
          <span className="mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            New message
          </span>
        </div>

        <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 border-b border-[var(--color-line-soft)] px-5 py-4 text-[13px]">
          <span className="mono text-[var(--color-fg-subtle)]">To</span>
          <span className="text-[var(--color-fg)]">
            sarah.chen@acme.com
            <span className="text-[var(--color-fg-subtle)]"> · VP Marketing</span>
          </span>
          <span className="mono text-[var(--color-fg-subtle)]">Subject</span>
          <span className="text-[var(--color-fg)]">
            Quick thought on your Q2 launch
          </span>
        </div>

        <div className="space-y-4 px-5 py-5 text-[14px] leading-[1.7] text-[var(--color-fg-muted)]">
          <p>Hi Sarah,</p>
          <p>
            Saw the{" "}
            <mark className="rounded bg-[var(--color-accent-soft)] px-1 py-0.5 text-[var(--color-fg)]">
              Acme launch video from Tuesday
            </mark>{" "}
            , shipping at that velocity with a 12-person team is wild.
          </p>
          <p>
            We&rsquo;re building Ksenda for outbound teams in roughly the
            shape Acme is at right now. Open to a 15-minute call next week?
          </p>
          <p className="text-[var(--color-fg-subtle)]">— Hakan</p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-line-soft)] bg-[var(--color-canvas)]/40 px-5 py-3">
          <div className="flex items-center gap-2 text-[var(--color-fg-subtle)]">
            <Paperclip className="size-3.5" />
            <span className="mono text-[10.5px] uppercase tracking-[0.10em]">
              Personalized line detected
            </span>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-accent-fg)]"
            aria-hidden
            tabIndex={-1}
          >
            <Send className="size-3.5" />
            Approve &amp; send
          </button>
        </div>
      </div>
    </div>
  );
}
