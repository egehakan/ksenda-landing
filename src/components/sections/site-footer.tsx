import { BrandMark } from "@/components/brand-mark";

const APP_URL = "https://app.ksenda.com";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-canvas)]">
      <div className="mx-auto max-w-[1180px] px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-2">
            <div className="flex items-center gap-2.5">
              <BrandMark size={26} />
              <span className="text-[17px] tracking-[-0.012em] font-medium text-[var(--color-fg)]">
                Ksenda
              </span>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-[1.6] text-[var(--color-fg-muted)]">
              Personalized cold email. Automatic follow-up. Replies that
              thread.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="eyebrow">Product</span>
            <a href="#how" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              How it works
            </a>
            <a href="#features" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              Features
            </a>
            <a href="#automation" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              Automation
            </a>
            <a href="#compare" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              Compare
            </a>
            <a href="#faq" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              FAQ
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="eyebrow">App</span>
            <a href={`${APP_URL}/login`} className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              Sign in
            </a>
            <a href={`${APP_URL}/register`} className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              Start sending
            </a>
            <a href="mailto:hello@ksenda.com" className="text-[13.5px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors">
              hello@ksenda.com
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-line-soft)] pt-6 sm:flex-row sm:items-center">
          <p className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            &copy; {new Date().getFullYear()} Ksenda. Outbound on your inbox.
          </p>
          <p className="mono text-[11.5px] uppercase tracking-[0.10em] text-[var(--color-fg-subtle)]">
            Personalized &middot; Automatic &middot; Threaded
          </p>
        </div>
      </div>
    </footer>
  );
}
