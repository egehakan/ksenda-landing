# Ksenda — Product context

## Register
brand — this is the marketing landing page. Conversion is the goal.

## What the landing page exists to do

In one sentence: get a visitor from "what is this?" to **Create account** by making them understand (a) what the product does for them and (b) why they'll come out ahead.

It is not the place to litigate BYOK ideology, multi-tenancy architecture, or vendor stack choices. Those are footnotes. The headline question is *"will this get me more replies with less typing?"*

## What Ksenda actually does (in benefit language, for the page)

The product is a **cold-email system that finds prospects, writes each email with AI, sends them from your inbox, and follows up automatically — while you stay in the loop only where it matters.**

In sequence:

1. **Find prospects** — search by role, company size, industry, location, or paste a list of decision-makers.
2. **AI writes each email** — personalized to the person, the company, your offer. Editable in seconds. Drafts thread through a queue so you can edit subject, body, recipient.
3. **You review, or skip review** — approve every draft yourself, or flip a switch to send approved drafts automatically. Your call, per gate.
4. **Day 3, Day 7, Day 14 follow-ups** — generate and send automatically when due, threaded into the original email (so it reads as a reply, not a brand-new outbound).
5. **See who replied. Track every conversation.** — clients move through `contacted → replied → in progress → won/lost`. Follow-ups pause the second status moves off "contacted."
6. **Safety rails** — daily caps (25 imports, 25 sends), a time window for sends, a 30-day campaign plan.

## Vendor naming rules for the landing page

Visitors don't care about the API stack. Translate everything:
- Apollo → "find prospects" / "lead search" / "decision-maker discovery"
- Google Gemini → "AI" / "our AI writes each email"
- SMTP / Gmail / Outlook → "your inbox" / "your own email"

Exception: FAQ may surface real technical detail (e.g., Microsoft 365 SMTP retirement → custom relay options) because that audience self-selects.

## Why a visitor should profit (the benefit ladder)

In order of bluntness:
1. **More replies, more meetings.** Personalization beats templates. AI does the writing per-lead.
2. **Less typing.** You stop writing each email by hand. You stop scheduling follow-ups in your calendar.
3. **Higher reply rates.** Threaded follow-ups read as replies, not as spam follow-ups.
4. **No "did I follow up with them?" anxiety.** The sequence runs on Day 3, 7, 14 without you.
5. **You see who's interested.** Client lifecycle replaces a spreadsheet.
6. **You don't pay per seat.** Ksenda doesn't charge per send or per seat — you pay only the underlying API costs (lead search, AI tokens, your email provider). For most users this is dramatically cheaper than category-standard tools.
7. **Your inbox, your domain, your reputation.** Sending goes through your own email, not a shared pool. (Footnote benefit — important to a niche skeptical buyer; don't make it the headline.)

## Brand voice

Confident, plain-spoken, slightly dry. Linear / Plain / Cron register, not HubSpot / Mailchimp register.

- Sentence-case headlines, no exclamation marks.
- No "Supercharge", "Unlock 10x", "AI-powered ✨".
- Outcome-led headlines. Tool talk is forbidden in headlines (no "Apollo + Gemini" or "BYOK" in any H1/H2).
- Mono is structural (eyebrows, state labels in mocks).

## Users

1. **Founders running their own outbound** — 20–200 cold emails a week. Tired of writing each by hand. Want it to *feel* personal even when scaled.
2. **SDR leads at small teams** — running outbound on their own domain. Want follow-ups to thread, conversations to track, and the option to dial up automation as trust grows.

Shared promise to both: **the AI will not embarrass you, because review is the default and every automation is opt-in.**

## Strategic principles for the v3 landing

1. **Lead with the outcome, not the architecture.** Hero headline talks about replies/meetings/personalization. The "your keys / multi-tenant" pitch is a *single line* in pricing/FAQ, not a section of its own.

2. **Show the product through inline mocks.** No real screenshots until founder sanctions them. But a static HTML mock of a personalized email, a threaded conversation, and a client card is way better than another paragraph of prose.

3. **Vary the layout grammar across sections.** Previous drafts repeated a left-rail title + right column content pattern across 4+ sections. The page must vary: asymmetric hero, 4-step horizontal grid, alternating image/text feature rows, full-width comparison, centered statements, full-bleed CTA. ~6+ distinct patterns.

4. **CTA pressure.** Hero CTA, mid-page CTA after feature blocks, CTA at the end. The page should make conversion the easy default at multiple scroll positions.

5. **Drop vendor names from headlines and body copy.** Save them for FAQ.

6. **No category-reflex aesthetics.** Same rules as before: no smiling SDR stock, no gradient text, no glass cards, no hero metric template, no three-card "How it works" with cute icons.

## Anti-references (unchanged)

- Apollo.io / lemlist / Instantly / Smartlead landing aesthetic.
- HubSpot / Mailchimp.
- Generic shadcn template (slate-950 + indigo-500).
- AI-tool slop (gradient text, sparkle emoji, glassmorphism).

## Reference posture

Linear, Plain (plain.com), Cron / Notion Calendar's old landing, Stripe docs. Confident, dense, restrained color, every section earns its place — but each section earns it differently from the others.

## Visual identity (unchanged from the design system)

- Dark canvas, warm-violet-tinted neutrals.
- Brand purple as the only accent (`oklch(0.55 0.25 295)` saturated, `oklch(0.66 0.18 305)` UI accent).
- Geist Sans + Geist Mono.
- Logo on dark = `ksenda-mark-dark.png` / `ksenda-dark.png` (the white-K variants).
- Hairline borders, no thick borders.
- Motion: 150–220ms ease-out-quart, no bounce.

## Things the landing must communicate (v3, in priority order)

1. **The outcome** — more replies, more meetings, less typing.
2. **The mechanism** — find prospects → AI writes → you review or skip → send from your inbox → auto follow-up → track who's interested.
3. **Your control** — dial between hands-on and hands-off per step.
4. **The follow-up sequence** — Day 3, 7, 14 threaded.
5. **The client tracking** — lifecycle replaces a spreadsheet.
6. **The price stance** — no per-seat fee, you pay the underlying APIs.
7. **A footnote** — your inbox, your domain, your reputation.

## Out of scope for the landing

- Detailed docs.
- Real product screenshots (until sanctioned).
- Detailed pricing tiers (one line is fine).
- Vendor-name detail outside the FAQ.
