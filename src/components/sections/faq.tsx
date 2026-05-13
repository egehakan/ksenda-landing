"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Item = { q: string; a: string };

const COL_A: Item[] = [
  {
    q: "How is this different from Smartlead, Instantly, or the Apollo outbound tool?",
    a: "Those tools sell sending infrastructure and per-seat pricing. Ksenda sells the opposite: a thin opinionated UI on top of APIs you can buy directly, with no shared sending pool and no per-seat fee. You write fewer emails, follow up automatically, and keep the reply thread in your own inbox.",
  },
  {
    q: "If everything can be automated, what stops the AI from sending something embarrassing?",
    a: "Review is the default. Every automation toggle is off when you sign up. You flip auto-approve only when you trust the prompts; you flip auto-send only when you trust the queue. Daily caps and a time window keep things sane. And every run is logged so you can see exactly what happened while you were away.",
  },
  {
    q: "How do the follow-ups actually thread?",
    a: "When the first email sends, Ksenda captures its Message-Id. Day 3, 7, 14 follow-ups are sent as real In-Reply-To replies on the same thread, with the original subject prefixed by &lsquo;Re:&rsquo;. To the recipient, it looks like the same conversation, not four separate cold emails.",
  },
  {
    q: "What if I&rsquo;m on Microsoft 365 business?",
    a: "Microsoft retired SMTP + Basic Auth for Exchange Online in early 2026. For now, M365 business users send through a custom relay (Postmark, SendGrid, Mailgun, SES, Resend SMTP). Personal Outlook (outlook.com, hotmail.com, live.com) still works with an app password. OAuth + Graph integration is on the roadmap.",
  },
];

const COL_B: Item[] = [
  {
    q: "What does it cost in practice?",
    a: "You pay your lead-search provider for searches, Google for your AI token usage, and your email provider for sends. None of those go through us. For a founder sending 100 personalized emails a month, the total all-in is usually well under what a single seat of a category tool would cost.",
  },
  {
    q: "Where does my data live?",
    a: "In your tenant. Leads, drafts, replies, audit log — all scoped to your account. You can wipe the whole tenant from a button in Settings, no support ticket needed. There&rsquo;s no shared enrichment table we trade on.",
  },
  {
    q: "What kinds of prospects can I search for?",
    a: "Filter by role, company size, industry, location, keywords, and your own exclusion lists. Search companies and pull the decision-maker, or search people directly by name across millions of profiles. AI-presence detection optionally flags companies whose websites read AI-generated, so you can skip low-signal prospects.",
  },
  {
    q: "Why bring your own keys?",
    a: "It&rsquo;s how we keep the per-seat fee at zero and your sending reputation off shared infrastructure. The setup is a one-time five minutes in Settings, and the bill from each underlying API is a fraction of what a category tool would charge to bundle them.",
  },
];

function Column({ items, side }: { items: Item[]; side: "a" | "b" }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full border-t border-[var(--color-line)]"
    >
      {items.map((it, i) => (
        <AccordionItem key={it.q} value={`${side}-${i}`}>
          <AccordionTrigger>
            <span dangerouslySetInnerHTML={{ __html: it.q }} />
          </AccordionTrigger>
          <AccordionContent>
            <p dangerouslySetInnerHTML={{ __html: it.a }} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative border-b border-[var(--color-line-soft)]">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <span className="eyebrow">Questions</span>
          <h2 className="h-section mt-5 max-w-[22ch] text-[var(--color-fg)]">
            The questions a careful buyer asks.
          </h2>
          <p className="mt-6 max-w-[58ch] text-[15.5px] leading-[1.65] text-[var(--color-fg-muted)]">
            Anything below not answered honestly enough? Write{" "}
            <a
              href="mailto:hello@ksenda.com"
              className="text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand-hi)]"
            >
              hello@ksenda.com
            </a>
            .
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-2 lg:grid-cols-2">
          <Column items={COL_A} side="a" />
          <Column items={COL_B} side="b" />
        </div>
      </div>
    </section>
  );
}
