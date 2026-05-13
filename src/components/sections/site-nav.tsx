import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";

const APP_URL = "https://app.ksenda.com";

const NAV_LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#automation", label: "Automation" },
  { href: "#compare", label: "Compare" },
  { href: "#faq", label: "FAQ" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line-soft)] bg-[var(--color-canvas)]/85 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Ksenda — home"
        >
          <BrandMark size={26} priority />
          <span className="text-[17px] tracking-[-0.012em] font-medium text-[var(--color-fg)]">
            Ksenda
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href={`${APP_URL}/login`}>Sign in</a>
          </Button>
          <Button asChild size="sm">
            <a href={`${APP_URL}/register`}>Start sending</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
