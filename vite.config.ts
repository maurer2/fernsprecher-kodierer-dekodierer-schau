import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const config = defineConfig({
  plugins: [
    tanstackStart(),
    viteReact({ compiler: { reportDiagnostics: true } }),
    vanillaExtractPlugin(),
  ],
});

export default config;
