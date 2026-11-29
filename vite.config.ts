import { defineConfig } from 'vite'

export default defineConfig({
  base: (process.env.VITE_BASE_PATH ?? '').replace(/\/+$/, '') + '/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'katex', test: /node_modules[/\\]katex[/\\]/ },
            { name: 'three-core', test: /node_modules[/\\]three[/\\]build[/\\]three\.core\.js$/ },
          ],
        },
      },
    },
  },
})
