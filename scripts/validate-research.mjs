import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, relative, resolve } from 'node:path';
import matter from 'gray-matter';
import YAML from 'yaml';

const root = resolve(import.meta.dirname, '..');
const docsRoot = resolve(root, 'src/content/docs');
const errors = [];
const fail = (message) => errors.push(message);
const parseYaml = (name) => {
  try {
    return YAML.parse(readFileSync(resolve(root, 'src/data', name), 'utf8'), {
      maxAliasCount: 20,
    });
  } catch (error) {
    fail(`${name}: cannot parse YAML: ${error.message}`);
    return [];
  }
};

const sources = parseYaml('source-register.yaml');
const statuses = parseYaml('legal-status.yaml');
const controls = parseYaml('controls.yaml');
const sourceUrls = new Set(sources.map((source) => source.url));

const uniqueIds = (rows, field, label) => {
  const seen = new Set();
  for (const [index, row] of rows.entries()) {
    const id = row?.[field];
    if (!id) fail(`${label}[${index}]: missing ${field}`);
    else if (seen.has(id)) fail(`${label}: duplicate ${field} ${id}`);
    else seen.add(id);
  }
  return seen;
};

const sourceIds = uniqueIds(sources, 'source_id', 'source-register');
const statusIds = uniqueIds(statuses, 'id', 'legal-status');
const controlIds = uniqueIds(controls, 'id', 'controls');

const requiredSourceFields = [
  'source_id',
  'title',
  'authority',
  'citation',
  'publication_date',
  'effective_date',
  'status',
  'url',
  'accessed_on',
  'notes',
];
const requiredStatusFields = [
  'id',
  'instrument',
  'authority',
  'citation',
  'provision',
  'publication_date',
  'effective_date',
  'status',
  'affected_entities',
  'obligation',
  'product_control_ids',
  'evidence_artifacts',
  'source_url',
  'accessed_on',
  'confidence',
  'notes',
];
const requiredControlFields = [
  'id',
  'name',
  'classification',
  'requirement_ids',
  'owner_role',
  'capability',
  'customer_configuration',
  'evidence',
];

for (const [label, rows, fields] of [
  ['source-register', sources, requiredSourceFields],
  ['legal-status', statuses, requiredStatusFields],
  ['controls', controls, requiredControlFields],
]) {
  for (const [index, row] of rows.entries()) {
    for (const field of fields) {
      if (row?.[field] === undefined || row?.[field] === null || row?.[field] === '') {
        fail(`${label}[${index}] ${row?.id ?? row?.source_id ?? 'unknown'}: missing ${field}`);
      }
    }
  }
}

for (const status of statuses) {
  if (!['high', 'medium', 'low'].includes(status.confidence)) {
    fail(`${status.id}: invalid confidence ${status.confidence}`);
  }
  for (const controlId of status.product_control_ids ?? []) {
    if (!controlIds.has(controlId)) fail(`${status.id}: unknown control ${controlId}`);
  }
  if (!sourceUrls.has(status.source_url)) {
    fail(`${status.id}: source_url is not present in source-register.yaml`);
  }
}

for (const control of controls) {
  for (const requirementId of control.requirement_ids ?? []) {
    if (!statusIds.has(requirementId)) fail(`${control.id}: unknown requirement ${requirementId}`);
  }
}

const requiredPages = [
  'index.mdx',
  'executive/overview.mdx',
  'executive/current-status-and-deadlines.mdx',
  'executive/product-boundaries.mdx',
  'legal/current-status.mdx',
  'legal/source-method.mdx',
  'legal/applicability-and-roles.mdx',
  'legal/consent-notice-and-legitimate-uses.mdx',
  'legal/data-fiduciary-obligations.mdx',
  'legal/data-principal-rights-and-duties.mdx',
  'legal/children-parents-and-guardians.mdx',
  'legal/security-safeguards-and-breaches.mdx',
  'legal/retention-erasure-and-legal-holds.mdx',
  'legal/significant-data-fiduciaries.mdx',
  'legal/statutory-consent-managers.mdx',
  'legal/cross-border-and-localisation.mdx',
  'legal/exemptions-enforcement-penalties-appeals.mdx',
  'legal/dpdp-control-matrix.mdx',
  'legal/adjacent-india-requirements.mdx',
  'sectors/banking-fintech-payments.mdx',
  'sectors/securities.mdx',
  'sectors/insurance.mdx',
  'sectors/healthcare-pharma-life-sciences.mdx',
  'sectors/manufacturing-industrial-iot.mdx',
  'sectors/saas-ites-ecommerce.mdx',
  'sectors/smes.mdx',
  'sectors/employment-hr.mdx',
  'sectors/education-and-edtech.mdx',
  'product/vision-principles-and-non-goals.mdx',
  'product/personas-and-jobs.mdx',
  'product/module-specifications.mdx',
  'product/mvp-and-roadmap.mdx',
  'user-experience/enterprise-onboarding.mdx',
  'user-experience/data-principal-portal.mdx',
  'user-experience/daily-weekly-annual-operations.mdx',
  'user-experience/content-and-accessibility.mdx',
  'architecture/system-context-and-components.mdx',
  'architecture/data-model.mdx',
  'architecture/state-machines.mdx',
  'architecture/api-and-event-contracts.mdx',
  'architecture/deployment-models.mdx',
  'integrations/strategy.mdx',
  'integrations/connector-catalogue.mdx',
  'integrations/failure-reconciliation-and-migration.mdx',
  'security/threat-model.mdx',
  'security/security-architecture.mdx',
  'security/secure-development-and-supply-chain.mdx',
  'operations/runbooks-and-slos.mdx',
  'operations/breach-runbook.mdx',
  'operations/backup-restore-exit-and-deletion.mdx',
  'open-source/licensing-governance-and-community.mdx',
  'go-to-market/india-segmentation-and-packaging.mdx',
  'go-to-market/pilots-pricing-partners-and-objections.mdx',
  'implementation/backlog-and-acceptance-criteria.mdx',
  'implementation/testing-and-release-plan.mdx',
  'reference/glossary.mdx',
  'reference/source-register.mdx',
  'reference/open-questions-and-change-log.mdx',
];

for (const page of requiredPages) {
  if (!existsSync(resolve(docsRoot, page))) fail(`missing required page: ${page}`);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
const docs = existsSync(docsRoot)
  ? walk(docsRoot).filter((path) => ['.md', '.mdx'].includes(extname(path)))
  : [];
const requiredFrontmatter = [
  'title',
  'description',
  'status',
  'content_type',
  'as_of',
  'last_verified',
  'owners',
  'reviewers',
  'source_ids',
  'control_ids',
  'tags',
];
const validStatus = new Set(['draft', 'reviewed', 'verified']);
const validTypes = new Set([
  'law',
  'sector',
  'product',
  'architecture',
  'runbook',
  'gtm',
  'reference',
]);

for (const path of docs) {
  const file = relative(docsRoot, path);
  let parsed;
  try {
    parsed = matter(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(`${file}: invalid frontmatter: ${error.message}`);
    continue;
  }
  for (const field of requiredFrontmatter) {
    if (parsed.data[field] === undefined) fail(`${file}: missing frontmatter ${field}`);
  }
  if (!validStatus.has(parsed.data.status)) fail(`${file}: invalid status ${parsed.data.status}`);
  if (!validTypes.has(parsed.data.content_type)) {
    fail(`${file}: invalid content_type ${parsed.data.content_type}`);
  }
  for (const id of parsed.data.source_ids ?? []) {
    if (!sourceIds.has(id)) fail(`${file}: unknown source_id ${id}`);
  }
  for (const id of parsed.data.control_ids ?? []) {
    if (!controlIds.has(id)) fail(`${file}: unknown control_id ${id}`);
  }
  if (parsed.content.trim().length < 180) fail(`${file}: content is too short to be useful`);
  if (/^# /m.test(parsed.content)) {
    fail(`${file}: Markdown H1 duplicates Starlight's page title`);
  }
  if (/\b(lorem ipsum|coming soon|todo: fill)\b/i.test(parsed.content)) {
    fail(`${file}: contains filler text`);
  }
}

for (const source of sources) {
  if (!String(source.url).startsWith('https://')) {
    fail(`${source.source_id}: source URL must use HTTPS`);
  }
}

let openapi;
try {
  openapi = YAML.parse(readFileSync(resolve(root, 'public/schemas/openapi.yaml'), 'utf8'), {
    maxAliasCount: 20,
  });
} catch (error) {
  fail(`public/schemas/openapi.yaml: cannot parse: ${error.message}`);
}

const requiredApiPaths = [
  '/notices',
  '/purposes',
  '/consents',
  '/consents/{id}/withdraw',
  '/data-principals/{ref}/preferences',
  '/rights-requests',
  '/grievances',
  '/retention-policies',
  '/legal-holds',
  '/deletion-jobs',
  '/incidents',
  '/vendors',
  '/processing-activities',
  '/evidence',
  '/connectors',
];
for (const path of requiredApiPaths) {
  if (!openapi?.paths?.[path]) fail(`public/schemas/openapi.yaml: missing /v1${path}`);
}
if (!openapi?.servers?.some((server) => String(server.url).endsWith('/v1'))) {
  fail('public/schemas/openapi.yaml: no server URL ends with /v1');
}
if (!openapi?.components?.securitySchemes?.oauth2) {
  fail('public/schemas/openapi.yaml: missing OAuth2 security scheme');
}
if (!openapi?.components?.schemas?.Problem) {
  fail('public/schemas/openapi.yaml: missing shared Problem error schema');
}

for (const schemaPath of [
  'public/schemas/event-envelope.schema.json',
  'public/schemas/connector-manifest.schema.json',
]) {
  try {
    const schema = JSON.parse(readFileSync(resolve(root, schemaPath), 'utf8'));
    if (!schema.$schema || !schema.$id || schema.type !== 'object') {
      fail(`${schemaPath}: expected $schema, $id and object type`);
    }
  } catch (error) {
    fail(`${schemaPath}: cannot parse JSON: ${error.message}`);
  }
}

if (errors.length) {
  console.error(`Research validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Validated ${docs.length} pages, ${sources.length} sources, ${statuses.length} legal-status entries and ${controls.length} controls.`,
);
