import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const APP_URL = "https://app.ksenda.com";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-line-soft)]">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.4]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-[720px] max-w-[1100px]"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.55 0.25 295 / 0.22), oklch(0.55 0.25 295 / 0) 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-[1180px] flex-col items-center px-6 py-28 text-center sm:px-8 sm:py-36">
        <div className="mark-breathe">
          <Image
            src="/ksenda-mark-dark.png"
            alt=""
            width={140}
            height={110}
            className="h-auto w-[88px] sm:w-[110px]"
          />
        </div>

        <p className="eyebrow mt-8">Ready when you are</p>

        <h2 className="mt-5 max-w-[20ch] text-[clamp(2.5rem,6vw,4.75rem)] font-[450] leading-[1.02] tracking-[-0.034em] text-[var(--color-fg)]">
          Write fewer emails.
          <br />
          <span className="text-[var(--color-brand-hi)]">Book more meetings.</span>
        </h2>

        <p className="mt-7 max-w-[56ch] text-[16.5px] leading-[1.65] text-[var(--color-fg-muted)]">
          Five minutes to set up. The AI starts drafting on your first
          search. Review the ones that matter, automate the rest.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href={`${APP_URL}/register`}>
              Create your account
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`${APP_URL}/login`}>Sign in</a>
          </Button>
        </div>

        <p className="mt-7 mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--color-fg-subtle)]">
          No credit card &middot; No per-seat fee &middot; Your inbox, your domain
        </p>
      </div>
    </section>
  );
}
