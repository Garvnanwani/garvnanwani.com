const fs = require('node:fs')
const globby = require('globby')

;(async () => {
  const pages = await globby([
    'pages/*.tsx',
    'data/**/*.mdx',
    '!data/*.mdx',
    '!pages/_*.tsx',
    '!pages/api',
    '!pages/404.tsx'
  ])

  const urls = pages
    .map((page) => {
      const path = page
        .replace('pages', '')
        .replace('data', '')
        .replace('.tsx', '')
        .replace('.mdx', '')
      const route = path === '/index' ? '' : path

      return `  <url>\n    <loc>https://garvnanwani.com${route}</loc>\n  </url>`
    })
    .join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  fs.writeFileSync('public/sitemap.xml', sitemap)
})()
