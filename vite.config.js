import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'experience/index.html', 'projects/index.html', 'publications/index.html', 'contact/index.html'],
    },
  },
})
