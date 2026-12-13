import { defineConfig, fontProviders } from 'astro/config';

// Fonts are downloaded at build time and served from our own site,
// so visitors' browsers never contact Google.
const font = (name, cssVariable, weights, fallbacks) => ({
  provider: fontProviders.google(),
  name,
  cssVariable,
  weights,
  styles: ['normal'],
  subsets: ['latin'],
  fallbacks,
});

export default defineConfig({
  // GitHub user site, so it is served from the root (no `base` needed).
  site: 'https://barrientosgers.github.io',
  // One small page: putting the CSS in the HTML saves a request before first paint.
  build: { inlineStylesheets: 'always' },
  fonts: [
    font('Barlow Condensed', '--font-barlow', [800], ['sans-serif']),
    font('Inter', '--font-inter', [400, 600], ['sans-serif']),
    font('JetBrains Mono', '--font-jetbrains', [400, 700], ['monospace']),
  ],
});
