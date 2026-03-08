import { defineConfig } from 'vite'
import { crx } from "@crxjs/vite-plugin";
import manifest from "./src/manifest";
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), crx({ manifest })],
})
