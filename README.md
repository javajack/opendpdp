# OpenDPDP

OpenDPDP is an open, implementation-oriented research and product specification for operating
India's Digital Personal Data Protection framework. It maps primary legal sources to controls,
workflows, evidence, architecture, APIs, connector behavior, sector playbooks and an India go-to-
market plan.

The documentation is not legal advice or a compliance certification. Customers remain accountable
for lawful processing, configuration, organisational measures and legal decisions.

**Live documentation:** <https://javajack.github.io/opendpdp/>

## Current legal signal

As of **29 July 2026**:

- foundational and Board machinery provisions commenced on 13 November 2025;
- Act section 6(9), section 27(1)(d) and Rule 4 are scheduled for 13 November 2026;
- the main DPDP operational cohort is scheduled for 13 May 2027.

See the [current status page](src/content/docs/executive/current-status-and-deadlines.mdx) and
[machine-readable ledger](src/data/legal-status.yaml).

## Run the documentation

Requirements: Node.js 22.12 or newer and npm 10 or newer.

Quick start:

```bash
./start.sh
```

By default, the site runs at `http://127.0.0.1:4321/`. Override the bind address or port with
`OPENDPDP_HOST=0.0.0.0` and `OPENDPDP_PORT=8080`.

Manual start:

```bash
npm install
npm run generate
npm run dev
```

Quality checks:

```bash
npm run validate
npm run check
npm run build
npm run format:check
npm audit --omit=dev
```

Pushes to `main` are validated and deployed to GitHub Pages by
`.github/workflows/pages.yml`. The Pages build uses `/opendpdp` as its base path while local
development remains available at `/`.

## Repository map

- `src/content/docs/` — research, specification and playbooks;
- `src/data/` — validated source, legal-status and control records;
- `public/schemas/` — OpenAPI and event/connector schemas;
- `scripts/` — index generation and research integrity validation;
- `deploy/` — evaluation and reference deployment assets;
- `examples/` — synthetic configurations and integrations;
- `docs/adr/` and `docs/rfcs/` — decisions and proposals.

## Product profiles

1. Data Fiduciary Privacy Operations;
2. Data Processor Compliance Plane;
3. optional and legally separate statutory Consent Manager readiness/operations.

The third profile must not be marketed as a registered Consent Manager unless the operating entity
has actually obtained Board registration.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md),
[GOVERNANCE.md](GOVERNANCE.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Contributions use the
Developer Certificate of Origin.

## Licence

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). OpenDPDP trademarks are addressed
separately in [TRADEMARKS.md](TRADEMARKS.md).
