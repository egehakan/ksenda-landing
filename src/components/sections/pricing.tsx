import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const APP_URL = "https://app.ksenda.com";

export function Pricing() {
  return (
    <section id="pricing" className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-28 sm:px-8 sm:py-32">
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <span className="eyebrow">Pricing</span>
          <p className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-[450] leading-[1.02] tracking-[-0.034em] text-[var(--color-fg)]">
            No per-seat fee.
            <br />
            <span className="text-[var(--color-fg-subtle)]">
              You pay your API costs only.
            </span>
          </p>
          <p className="mt-9 max-w-[58ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
            Lead-search usage, AI tokens, and your email provider invoice
            you directly. Ksenda takes nothing per send and nothing per
            seat. For most users, the all-in cost is a fraction of
            category-standard tools.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <a href={`${APP_URL}/register`}>
                Start sending
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#faq">See the FAQ</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
