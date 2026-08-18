import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/haven/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        join: resolve(__dirname, 'join.html'),
        grow: resolve(__dirname, 'grow.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
