import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const config = defineConfig({
  plugins: [
    tanstackStart(),
    viteReact({ compiler: { reportDiagnostics: true } }),
  ],
});

export default config;
