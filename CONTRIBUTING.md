# Contributing to the Ksenda landing page

Thanks for taking a look. The landing page is published as
**source-available, not open source** — see [LICENSE](LICENSE)
for the exact terms. Brand assets, logo, and marketing copy
are not licensed for reuse even noncommercially.

If you want to suggest copy edits, layout changes, or fixes
for the Ksenda site itself, contributions are welcome.

## Before you open a PR

Open an issue first for anything beyond a typo or a clear
bug. Design changes especially benefit from a quick
conversation before someone writes the code.

## Inbound = outbound

By submitting a pull request you agree your contribution is
licensed under the same [PolyForm Noncommercial 1.0.0
license](LICENSE) as the rest of the project.

## Local setup

```bash
git clone https://github.com/egehakan/ksenda-landing.git
cd ksenda-landing
npm install
npm run dev
# http://localhost:3000
```

No environment variables required.

## Coding style

- TypeScript strict.
- `npm run lint` before pushing.
- Match the surrounding code. No drive-by refactors.
- One logical change per PR.

## Questions

Open an issue or email `hakan@ksenda.com`.
