import { defineConfig } from 'astro/config';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {loadEnv} from 'vite';
import sanity from '@sanity/astro';

const src = fileURLToPath(new URL('./src', import.meta.url));
const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  site: env.SITE_URL || process.env.SITE_URL || 'https://www.withvantage.studio',
  build: { assets: '_astro' },
  integrations: [sanity({
    projectId: env.PUBLIC_SANITY_PROJECT_ID || 'f79xyvxj',
    dataset: env.PUBLIC_SANITY_DATASET || 'production',
    apiVersion: env.PUBLIC_SANITY_API_VERSION || '2026-03-01',
    useCdn: false,
  })],
  vite: {
    resolve: {
      alias: {
        '@': src,
        '@components': join(src, 'components'),
        '@lib': join(src, 'lib'),
        '@scripts': join(src, 'scripts'),
        '@styles': join(src, 'styles'),
        '@types': join(src, 'types'),
        '@utils': join(src, 'utils'),
      },
    },
  },
});
