# Contributing

OpenDPDP welcomes legal research, sector expertise, documentation, accessibility, security,
architecture, schemas and code.

## Before a change

- Use synthetic data only.
- For law, cite a direct official source, exact provision, publication/effective date, status and
  access date.
- Separate binding, future-effective, sector, contractual, recommended, design and open items.
- Do not claim compliance, Board approval, SDF designation or Consent Manager registration.
- Open an RFC for a new module, breaking API/schema, licence/governance or trust-boundary change.
- Privately report security issues under `SECURITY.md`.

## Development

```bash
npm install
npm run generate
npm run validate
npm run check
npm run build
npm run format:check
```

Every content page requires the validated frontmatter schema. Source IDs belong in
`src/data/source-register.yaml`; legal status in `src/data/legal-status.yaml`; controls in
`src/data/controls.yaml`. Run generation after data changes.

## DCO

Contributions use Developer Certificate of Origin 1.1. Sign every commit:

```bash
git commit -s
```

The sign-off certifies that you have the right to submit the contribution under the project
licence. Do not include customer/confidential material or text/code you cannot license.

## Review

At least one maintainer reviews every change. Legal/status changes require a legal research
reviewer; security/deployment changes require a security reviewer; user-facing critical journeys
require accessibility/content review. Authors cannot approve their own protected-domain change.

Be specific in PRs: problem, scope, sources/controls, threat/privacy effects, tests, migration and
screenshots for UI. Generated files must match source data.
