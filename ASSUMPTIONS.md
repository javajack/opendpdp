# Assumptions

Cut-off: 29 July 2026, India Standard Time.

- Project name is OpenDPDP; repository is `/home/rakesh/work/opendpdp`.
- Primary market is India and the sector list follows the master brief.
- English is the source language; all Eighth Schedule languages are supported through an extensible
  reviewed workflow, not auto-approved translation.
- Deployment profiles are managed multi-tenant, dedicated, customer VPC, on-premises Kubernetes
  and air-gapped; Docker Compose is evaluation only.
- The first MVP sector is banking/fintech/payments, subject to design-partner counsel.
- A modular monolith with local connector agents is the starting architecture.
- Raw customer PII remains in customer systems by default.
- Apache-2.0 and DCO are recommended pending project-owner legal confirmation.
- No entity is assumed to be an SDF, registered Consent Manager, exempt startup or protected system
  without a primary notification/registration.
- No undocumented government, regulator or proprietary API is assumed.
- Staffing, price and roadmap ranges are estimates, not commitments.
