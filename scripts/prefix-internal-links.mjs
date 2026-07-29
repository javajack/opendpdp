const normalizeBase = (base) => {
  if (!base || base === '/') return '';
  return `/${base.replace(/^\/+|\/+$/g, '')}`;
};

/**
 * Prefix root-relative Markdown links for path-based deployments.
 *
 * Astro prefixes generated assets when `base` is set, but authored Markdown
 * links remain unchanged. This plugin keeps the source readable for local and
 * custom-domain use while producing `/opendpdp/...` links on GitHub Pages.
 */
export default function prefixInternalLinks({ base = '/' } = {}) {
  const normalizedBase = normalizeBase(base);

  return (tree) => {
    if (!normalizedBase) return;

    const visit = (node) => {
      if (
        (node.type === 'link' || node.type === 'definition') &&
        typeof node.url === 'string' &&
        node.url.startsWith('/') &&
        !node.url.startsWith('//') &&
        node.url !== normalizedBase &&
        !node.url.startsWith(`${normalizedBase}/`)
      ) {
        node.url = `${normalizedBase}${node.url}`;
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) visit(child);
      }
    };

    visit(tree);
  };
}
