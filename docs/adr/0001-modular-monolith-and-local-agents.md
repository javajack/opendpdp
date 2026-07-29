# ADR-0001: Modular monolith and customer-side agents

- Status: accepted
- Date: 2026-07-29
- Owners: architecture and security

## Context

Privacy workflows need strong consistency across cases, tasks, clocks and evidence while customer
PII should remain in customer systems and deployments must span SaaS through on-premises.

## Decision

Begin with a tenant-safe modular monolith, PostgreSQL, transactional outbox and workers. Perform
source-system operations through signed, capability-scoped customer-side connector agents over
mTLS/polling. Do not centralise raw PII or use distributed services/blockchain by default.

## Alternatives

Microservices create premature consistency/operational cost. Direct control-plane database access
increases network/PII risk. A documentation-only integration model cannot prove propagation.

## Consequences

Module ownership and no cross-module writes are enforced. Agent packaging, update, capability and
evidence become critical security surfaces. Extract public ingest/orchestration only after measured
scale or sovereign deployment need.

## Validation

Cross-tenant tests; receipt/case/outbox atomicity; offline agent/replay; no-sample metadata scan;
ambiguous deletion; VPC/on-prem reference.
