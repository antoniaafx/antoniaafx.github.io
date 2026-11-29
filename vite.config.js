import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

import { isProjectVisible } from './src/data/projectVisibility.js'

function sitemap() {
  // Only case studies selected for indexing belong in this list.
  const caseStudies = ['molos-waste', 'keg-and-barrel', 'estonia-1944']
  const paths = ['/', ...caseStudies.filter(isProjectVisible).map((id) => `/projects/${id}`)]
  const urls = paths.map((path) => `  <url>
    <loc>https://antoniaafx.github.io${path}</loc>
    <changefreq>monthly</changefreq>
    <priority>${path === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')
  const source = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  return {
    name: 'portfolio-sitemap',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_request, response) => {
        response.setHeader('Content-Type', 'application/xml; charset=utf-8')
        response.end(source)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    sitemap(),
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
