import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import pkg from './package.json';
import { DECLARATION_EXCLUDE } from '../../vite.utils';

// The deprecated /beta entry re-exports the main entry, which stays external
export default defineConfig({
  // Copies the empty, deprecated beta/styles.css into dist/beta
  publicDir: resolve(__dirname, 'src/beta/static'),
  plugins: [
    react({
      jsxRuntime: 'automatic',
    }),
    dts({
      exclude: DECLARATION_EXCLUDE,
      outDir: 'dist/beta/types',
      entryRoot: 'src/beta',
      include: ['src/beta'],
      // Stop aliasing @entur to ../../../packages
      pathsToAliases: false,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/beta/index.tsx'),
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
    outDir: 'dist/beta',
    emptyOutDir: true,
  },
});
