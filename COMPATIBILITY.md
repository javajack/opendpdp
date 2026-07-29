# Compatibility policy

The documentation build currently supports Node.js 22.12 or newer and pins Astro/Starlight versions
in `package.json`.

Future application releases will publish:

- supported Kubernetes, PostgreSQL, object storage, KMS/secrets and browser versions;
- tested upgrade paths from at least the two preceding minor versions;
- API/event/connector schema compatibility and deprecation windows;
- supported versus experimental deployment profiles;
- legal-configuration compatibility and activation requirements.

Breaking APIs use a new version. Event schemas include a major version. Database changes use
expand/migrate/contract. Deprecation is normally at least six months and two minor releases unless
urgent law or security requires faster action with a migration path.

Docker Compose is evaluation-only. Air-gapped and specific on-prem distributions are experimental
until listed in a release's support matrix.
