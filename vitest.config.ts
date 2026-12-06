import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';

// Tests cover src/core/ only, which needs no browser and no Vue: plain Node is enough.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  test: {
    include: ['tests/**/*.test.ts'],
    passWithNoTests: true
  }
});
