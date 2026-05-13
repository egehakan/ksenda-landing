import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { HeroDraft } from "@/components/mocks/hero-draft";

const APP_URL = "https://app.ksenda.com";

export function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden border-b border-[var(--color-line-soft)] lg:min-h-[calc(100svh-4rem)] lg:justify-center">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.55]" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 left-[-10%] h-[720px] w-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.55 0.25 295 / 0.16), oklch(0.55 0.25 295 / 0) 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-12 px-6 pb-24 pt-20 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14 lg:py-12">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-[var(--color-brand-hi)]" />
            <span className="eyebrow">Cold outbound, end to end</span>
          </div>

          <h1 className="h-display mt-7 max-w-[18ch] text-[var(--color-fg)]">
            Personalized cold email.
            <br />
            <span className="text-[var(--color-brand-hi)]">Automatic follow-up.</span>
          </h1>

          <p className="mt-7 max-w-[46ch] text-[16.5px] leading-[1.6] text-[var(--color-fg-muted)]">
            Search prospects. AI drafts each email. Send from your inbox.
            Follow up on Day 3, 7, and 14, automatically.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href={`${APP_URL}/register`}>
                Start sending
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#how">See how it works</a>
            </Button>
          </div>
        </div>

        <div className="relative w-full lg:translate-y-0">
          <HeroDraft />
        </div>
      </div>
    </section>
  );
}
