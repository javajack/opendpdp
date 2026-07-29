/**
 * Synthetic example only. Production code must use a reviewed HTTP client,
 * secrets manager, bounded retries and persistent idempotency storage.
 */
import { createHmac } from 'node:crypto';

type WithdrawalEvent = {
  id: string;
  type: 'in.opendpdp.consent.withdrawn.v1';
  time: string;
  tenant_ref: string;
  data: {
    principal_ref: string;
    purpose_version_id: string;
  };
};

export function signWebhook(secret: string, timestamp: string, rawBody: string): string {
  const digest = createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');
  return `v1=${digest}`;
}

export function toSuppressionCommand(event: WithdrawalEvent) {
  return {
    external_operation_id: event.id,
    subject_reference: event.data.principal_ref,
    purpose_version_id: event.data.purpose_version_id,
    action: 'suppress',
    reason: 'consent_withdrawn',
  } as const;
}
