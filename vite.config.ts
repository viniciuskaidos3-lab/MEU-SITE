import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

// Endereço público do site, usado na imagem de compartilhamento (WhatsApp, Instagram, LinkedIn).
// Defina SITE_URL na hospedagem quando tiver um domínio próprio; sem ele, usa o endereço que a
// própria hospedagem informa durante a publicação (Netlify: URL, Cloudflare Pages: CF_PAGES_URL).
const siteUrl = (process.env.SITE_URL || process.env.URL || process.env.CF_PAGES_URL || '').replace(/\/$/, '')

// O site é gerado como arquivos estáticos (dist/client): qualquer hospedagem de site estático serve.
const config = defineConfig({
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      pages: [{ path: '/' }],
    }),
    viteReact(),
  ],
})

export default config
