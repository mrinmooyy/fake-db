import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      atoms: fileURLToPath(
        new URL('./src/components/atoms', import.meta.url),
      ),
      molecules: fileURLToPath(
        new URL('./src/components/molecules', import.meta.url),
      ),
      organisms: fileURLToPath(
        new URL('./src/components/organisms', import.meta.url),
      ),
    }
  }
})
