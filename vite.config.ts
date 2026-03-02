import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), dts({ tsconfigPath: './tsconfig.app.json' }), libInjectCss()],
  build: {
    lib: {
      entry: 'src/index.tsx',
      name: '@entangle-labs/access-control-system-react',
      formats: ['es'],
      fileName: (format) => `index.${format}.js`,
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'viem',
        'wagmi',
        '@tanstack/react-query',
        'react-fast-marquee',
      ],
    },
  },
})
