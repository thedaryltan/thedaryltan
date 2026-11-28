// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thedaryltan.com',
  // Plain folders (about/index.html) work on any Apache/LiteSpeed host.
  build: {
    format: 'directory',
    // Keep all CSS in files so the Content-Security-Policy can forbid inline styles.
    inlineStylesheets: 'never',
  },
});
