import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import prefixInternalLinks from './scripts/prefix-internal-links.mjs';

const isGitHubPages = process.env.OPENDPDP_DEPLOY_TARGET === 'github-pages';
const base = isGitHubPages ? '/opendpdp' : '/';

const section = (label, directory, collapsed = true) => ({
  label,
  collapsed,
  items: [{ autogenerate: { directory } }],
});

export default defineConfig({
  site: isGitHubPages ? 'https://javajack.github.io' : 'https://opendpdp.org',
  base,
  markdown: {
    processor: unified({
      remarkPlugins: [[prefixInternalLinks, { base }]],
    }),
  },
  vite: {
    build: {
      // Mermaid is loaded locally and code-split; its largest parser chunk is currently ~647 KiB.
      chunkSizeWarningLimit: 700,
    },
  },
  integrations: [
    mermaid({
      autoTheme: true,
      enableLog: false,
      mermaidConfig: {
        securityLevel: 'strict',
        flowchart: { htmlLabels: false, curve: 'linear' },
      },
    }),
    starlight({
      title: 'OpenDPDP',
      description:
        'Implementation research and an open product specification for India’s Digital Personal Data Protection framework.',
      disable404Route: true,
      customCss: ['./tokens.css', './src/styles/custom.css'],
      favicon: '/favicon.svg',
      lastUpdated: true,
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        { slug: 'index', label: 'Start here' },
        section('Executive brief', 'executive', false),
        section('Law and controls', 'legal', false),
        section('Sector playbooks', 'sectors'),
        section('Product', 'product', false),
        section('User experience', 'user-experience'),
        section('Architecture', 'architecture'),
        section('Integrations', 'integrations'),
        section('Security', 'security'),
        section('Operations', 'operations'),
        section('Open source', 'open-source'),
        section('Go to market', 'go-to-market'),
        section('Implementation', 'implementation'),
        section('Reference', 'reference'),
        section('Research log', 'research-log'),
      ],
    }),
  ],
});
