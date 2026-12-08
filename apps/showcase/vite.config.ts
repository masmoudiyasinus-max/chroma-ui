import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const coreRoot = resolve(__dirname, '../../packages/core/src');

export default defineConfig(({ command }) => ({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@material/material-color-utilities')) return 'vendor-color';
          if (id.includes('radix-ui') || id.includes('@radix-ui')) return 'vendor-radix';
          if (id.includes('lucide-react')) return 'vendor-icons';
          if (id.includes('node_modules/react')) return 'vendor-react';
        },
      },
    },
  },
  resolve:
    command === 'serve'
      ? {
          alias: [
            {
              find: '@chroma-ui/react/styles.css',
              replacement: resolve(coreRoot, 'styles/styles.css'),
            },
            {
              find: '@chroma-ui/react',
              replacement: resolve(coreRoot, 'index.ts'),
            },
          ],
        }
      : undefined,
}));
