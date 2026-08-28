import { defineConfig, createContentLoader } from 'vitepress'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// 发布前设置 SITE_URL 为你的博客域名，例如 https://blog.example.com
const origin = (process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, '')
const escapeXml = (value: unknown) => String(value ?? '').replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]!))
export default defineConfig({
  lang: 'zh-CN',
  title: '郭嘉玮 Jiawei · 前端开发笔记',
  description: '郭嘉玮的个人博客，记录 Vue、React、Angular、跨端开发，以及医疗、安全与政务产品的前端实践。',
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#f4f6f0' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Jiawei RSS', href: '/feed.xml' }],
  ],
  themeConfig: {},
  vite: {
    plugins: [{
      name: 'blog-rss-dev',
      configureServer(server) {
        server.middlewares.use('/feed.xml', async (_req, res, next) => {
          try {
            res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
            res.end(await renderFeed())
          } catch (error) { next(error) }
        })
      },
    }],
  },
  transformHead({ pageData }) {
    const description = pageData.frontmatter.description || '郭嘉玮的个人博客，记录 Vue、React、Angular、跨端开发，以及医疗、安全与政务产品的前端实践。'
    const title = `${pageData.title} · Jiawei`
    const socialImage = pageData.relativePath === 'index.md' ? [
      ['meta', { property: 'og:image', content: origin + '/og.png' }],
      ['meta', { name: 'twitter:image', content: origin + '/og.png' }],
    ] : []
    return [
      ...socialImage,
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: pageData.relativePath.startsWith('posts/') ? 'article' : 'website' }],
      ['meta', { name: 'twitter:card', content: pageData.relativePath === 'index.md' ? 'summary_large_image' : 'summary' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]
  },
  async buildEnd(config) {
    await writeFile(resolve(config.outDir, 'feed.xml'), await renderFeed())
  },
})

async function renderFeed() {
    const posts = await createContentLoader('posts/*.md').load()
    const items = posts.sort((a,b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date))).map(({url, frontmatter:f}) => `<item><title>${escapeXml(f.title)}</title><link>${escapeXml(origin + url)}</link><guid>${escapeXml(origin + url)}</guid><description>${escapeXml(f.description)}</description><category>${escapeXml(f.category)}</category><pubDate>${new Date(f.date).toUTCString()}</pubDate></item>`).join('')
    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>郭嘉玮 Jiawei · 前端开发笔记</title><link>${escapeXml(origin)}</link><description>前端工程、跨端开发与行业项目实践</description><language>zh-cn</language>${items}</channel></rss>`
}
