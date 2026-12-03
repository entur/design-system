import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import pkg from './package.json';
import { DECLARATION_EXCLUDE } from '../../vite.utils';

// The legacy entry re-exports the main entry, which stays external
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
    }),
    dts({
      exclude: DECLARATION_EXCLUDE,
      outDir: 'dist/legacy/types',
      entryRoot: 'src/legacy',
      include: ['src/legacy'],
      // Stop aliasing @entur to ../../../packages
      pathsToAliases: false,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/legacy/index.tsx'),
      formats: ['es', 'cjs'],
      fileName: format => (format === 'es' ? 'esm/index.mjs' : 'cjs/index.cjs'),
    },
    rollupOptions: {
      external: [
        pkg.name,
        ...Object.keys(pkg.dependencies || {}),
        ...Object.keys(pkg.peerDependencies || {}),
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
      ],
    },
    sourcemap: true,
    minify: false,
    outDir: 'dist/legacy',
    emptyOutDir: true,
  },
});
