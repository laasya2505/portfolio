import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'experience.html', 'projects.html', 'publications.html', 'contact.html'],
    },
  },
})
