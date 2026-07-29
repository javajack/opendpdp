import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const deploymentBase = process.env.OPENDPDP_DEPLOY_TARGET === 'github-pages' ? '/opendpdp' : '';
if (!existsSync(dist)) {
  console.error('dist/ does not exist; run npm run build first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
const htmlFiles = walk(dist).filter((path) => extname(path) === '.html');
const errors = [];

const resolveTarget = (source, href) => {
  let clean = decodeURI(href.split('#')[0].split('?')[0]);
  if (!clean) return source;
  if (deploymentBase && (clean === deploymentBase || clean.startsWith(`${deploymentBase}/`))) {
    clean = clean.slice(deploymentBase.length) || '/';
  }
  const absolute = clean.startsWith('/')
    ? resolve(dist, `.${clean}`)
    : resolve(dirname(source), clean);
  if (extname(absolute)) return absolute;
  return resolve(absolute, 'index.html');
};

for (const source of htmlFiles) {
  const html = readFileSync(source, 'utf8');
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (
      href.startsWith('http:') ||
      href.startsWith('https:') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('data:') ||
      href.startsWith('javascript:')
    ) {
      continue;
    }
    const target = resolveTarget(source, href);
    if (!existsSync(target)) {
      errors.push(`${relative(dist, source)} -> ${href}`);
      continue;
    }
    const hash = href.includes('#') ? decodeURIComponent(href.slice(href.indexOf('#') + 1)) : '';
    if (hash && extname(target) === '.html') {
      const targetHtml = readFileSync(target, 'utf8');
      const escaped = hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (!new RegExp(`\\sid=["']${escaped}["']`).test(targetHtml)) {
        errors.push(`${relative(dist, source)} -> ${href} (missing anchor)`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Built-link check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validated internal links and assets across ${htmlFiles.length} HTML files.`);
