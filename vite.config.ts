import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

// A relative base lets the built site run from any path: a project site such
// as https://<user>.github.io/<repo>/, a custom domain or a local preview.
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(version) },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    // Some tests bend the real meshes: the skin alone has a hundred thousand points, and a host's
    // machine takes several times as long as a developer's. Five seconds, the default, is too short there.
    testTimeout: 60_000,
    hookTimeout: 120_000,
  },
});
