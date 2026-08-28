import { createContentLoader } from 'vitepress'
export default createContentLoader('posts/*.md', {
  transform: raw => raw.map(({ url, frontmatter: f }) => ({url, title: f.title, date: String(f.date).slice(0,10), category: f.category || '随笔', description: f.description || '', tags: f.tags || [], minutes: f.minutes || 3})).sort((a,b) => b.date.localeCompare(a.date))
})
