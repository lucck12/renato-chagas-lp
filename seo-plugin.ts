import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * Lê src/content/seo.json (editado na aba "SEO" do painel) e preenche as meta tags
 * do index.html no momento do build. Também gera robots.txt e sitemap.xml.
 */
const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/content', f), 'utf8'))
const esc = (s: string) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function seoPlugin(): Plugin {
  return {
    name: 'renato-seo',
    transformIndexHtml(html) {
      const seo = read('seo.json')
      const geral = read('geral.json')
      const planos = read('planos.json')
      const url = String(seo.siteUrl || '').replace(/\/$/, '')
      const og = /^https?:/.test(seo.ogImage) ? seo.ogImage : `${url}${seo.ogImage || ''}`
      const phone = String(geral.whatsapp).replace(/\D/g, '')
      const ld: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: `${geral.nome} | Consultoria de Musculação`,
        description: seo.description,
        url: `${url}/`,
        image: og,
        telephone: `+${phone}`,
        sameAs: [geral.instagramUrl],
        founder: {
          '@type': 'Person',
          name: geral.nome,
          jobTitle: geral.profissao,
          hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: geral.formacao },
        },
        makesOffer: planos.itens.map((p: { nome: string; preco: number }) => ({
          '@type': 'Offer',
          name: `Plano ${p.nome}`,
          price: String(p.preco),
          priceCurrency: 'BRL',
        })),
      }
      if (seo.cidade || seo.estado) {
        ld.areaServed = [seo.cidade, seo.estado].filter(Boolean).join(', ')
        ld.address = { '@type': 'PostalAddress', addressLocality: seo.cidade || undefined, addressRegion: seo.estado || undefined, addressCountry: 'BR' }
      }
      const tags = `
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <meta name="keywords" content="${esc(seo.keywords)}" />
    <meta name="robots" content="${seo.indexar ? 'index, follow' : 'noindex, nofollow'}" />
    <link rel="canonical" href="${esc(url)}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${esc(geral.nome)}" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${esc(url)}/" />
    <meta property="og:image" content="${esc(og)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
      return html.replace('<!--SEO-->', tags)
    },
    generateBundle() {
      const seo = read('seo.json')
      const url = String(seo.siteUrl || '').replace(/\/$/, '')
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: seo.indexar
          ? `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${url}/sitemap.xml\n`
          : `User-agent: *\nDisallow: /\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`,
      })
    },
  }
}
