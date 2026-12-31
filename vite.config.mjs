import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'index.js',
      name: 'aug',
      formats: ['es', 'cjs', 'umd'],
      fileName: format => ({ es: 'aug.module.js', cjs: 'aug.js', umd: 'aug.umd.js' })[format]
    },
    target: 'es2015',
    rolldownOptions: {
      output: { exports: 'default' }
    }
  },
  test: {
    coverage: {
      provider: 'v8',
      include: ['index.js'],
      thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 }
    }
  }
});
