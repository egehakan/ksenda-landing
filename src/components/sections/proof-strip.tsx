const LOGOS = [
  { name: "AWS", file: "amazonwebservices.svg", iconH: 18 },
  { name: "Vercel", file: "vercel.svg", iconH: 16 },
  { name: "Linear", file: "linear.svg", iconH: 20 },
  { name: "Stripe", file: "stripe.svg", iconH: 20 },
  { name: "Notion", file: "notion.svg", iconH: 18 },
  { name: "GitHub", file: "github.svg", iconH: 20 },
];

export function ProofStrip() {
  return (
    <section
      aria-label="Built for teams like the ones below"
      className="relative border-b border-[var(--color-line-soft)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col items-center gap-10">
          <p className="mono text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-fg-subtle)]">
            Built for teams the shape of
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
            {LOGOS.map((l) => (
              <li
                key={l.name}
                className="group flex items-center gap-2.5 opacity-70 transition-opacity duration-150 ease-out hover:opacity-100"
              >
                <img
                  src={`/logos/${l.file}`}
                  alt=""
                  style={{ height: l.iconH, width: "auto" }}
                  className="invert"
                  aria-hidden
                />
                <span className="text-[17px] font-medium tracking-[-0.018em] text-[var(--color-fg)]">
                  {l.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
