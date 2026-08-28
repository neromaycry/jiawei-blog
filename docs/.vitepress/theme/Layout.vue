<script setup>
import { computed, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { data as posts } from './posts.data'
const { frontmatter, page } = useData(), route = useRoute()
const query = ref(''), selected = ref('全部'), current = ref(1), searchOpen = ref(false)
const section = computed(() => frontmatter.value.page || 'article')
const categories = computed(() => [...new Set(posts.map(p => p.category))])
const filtered = computed(() => posts.filter(p => (selected.value === '全部' || p.category === selected.value) && `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(query.value.toLowerCase())))
const shown = computed(() => filtered.value.slice((current.value - 1)*5, current.value*5))
const years = computed(() => [...new Set(posts.map(p => p.date.slice(0,4)))])
watch([query, selected], () => current.value = 1)
watch(() => route.path, () => { query.value = ''; selected.value = '全部'; current.value = 1; searchOpen.value = false })
const nav = [['home','文章','/'],['categories','分类','/categories'],['archives','归档','/archives'],['projects','项目','/projects'],['books','书架','/books'],['about','关于','/about']]
</script>
<template>
<a class="skip" href="#main">跳转到内容</a>
<header><div class="header-inner"><a class="brand" href="/">Jiawei<span>.</span><small>个人博客</small></a><nav aria-label="主导航"><a v-for="[key,name,url] in nav" :key="key" :href="url" :class="{active:section===key}" :aria-current="section===key?'page':undefined">{{ name }}</a></nav><button class="search-toggle" aria-label="搜索文章" :aria-expanded="searchOpen" @click="searchOpen=!searchOpen"><i class="search-icon"></i> 搜索</button></div></header>
<div v-if="searchOpen" class="search-bar"><label for="search">搜索文章</label><input id="search" v-model="query" type="search" placeholder="输入标题、关键词或标签…" @keydown.esc="searchOpen=false"></div>
<div v-if="searchOpen && query" class="search-results"><a v-for="post in filtered" :key="post.url" :href="post.url">{{post.title}} <span>↗</span></a><p v-if="!filtered.length">没有找到相关文章，请尝试其他关键词。</p></div>
<main id="main" class="shell">
<section v-if="section==='home'" class="intro"><div class="eyebrow">● &nbsp; A LITTLE SPACE ON THE INTERNET</div><h1>记录，思考，<span>慢慢生长。</span></h1><p>你好，我是郭嘉玮（Jiawei），前端开发工程师。这里记录医疗、安全与政务产品中的前端实践。</p><div class="intro-bottom"><span>Vue / React / Angular · 从界面到工程实践</span><a href="/about">更多关于我 ↗</a></div><div class="intro-orbit" aria-hidden="true">✳</div></section>
<div class="columns"><div class="primary">
<template v-if="section==='home'||section==='categories'">
<div class="section-heading"><h2>{{ section==='categories'?'文章分类':'最近的文字' }}<span>{{ posts.length }} 篇文章</span></h2><span class="order">按时间倒序 ↓</span></div>
<div class="filters" aria-label="按分类筛选"><button v-for="cat in ['全部',...categories]" :key="cat" :class="{selected:selected===cat}" @click="selected=cat">{{cat}}</button></div>
<p v-if="query" class="result-note">“{{query}}” 的搜索结果 · {{filtered.length}} 篇</p>
<article v-for="post in shown" :key="post.url" class="post-card"><div class="post-meta"><time :datetime="post.date">{{post.date.replaceAll('-','.')}}</time><span>·</span><button @click="selected=post.category">{{post.category}}</button></div><h3><a :href="post.url">{{post.title}}</a></h3><p>{{post.description}}</p><div class="post-bottom"><div><span v-for="tag in post.tags" :key="tag" class="tag"># {{tag}}</span></div><a :href="post.url" class="read-more">{{post.minutes}} 分钟阅读 <span>↗</span></a></div></article>
<div v-if="!shown.length" class="empty">还没有找到相关文章。试试其他关键词？<button @click="query='';selected='全部'">清除筛选</button></div>
<div v-if="filtered.length>5" class="pagination"><span>共 {{filtered.length}} 篇，慢慢读</span><div><button v-for="n in Math.ceil(filtered.length/5)" :key="n" :class="{selected:current===n}" :aria-label="`第 ${n} 页`" @click="current=n">{{n}}</button><button :disabled="current===Math.ceil(filtered.length/5)" aria-label="下一页" @click="current++">→</button></div></div>
</template>
<template v-else-if="section==='archives'"><div class="page-title"><div class="eyebrow">THE ARCHIVE</div><h1>文字的时间线</h1><p>把走过的路，留在文字里。共 {{posts.length}} 篇记录。</p></div><section v-for="year in years" :key="year" class="archive"><h2>{{year}} <span>{{posts.filter(p=>p.date.startsWith(year)).length}} 篇</span></h2><a v-for="post in posts.filter(p=>p.date.startsWith(year))" :key="post.url" :href="post.url"><time>{{post.date.slice(5).replace('-','.')}}</time><span>{{post.title}}</span><span>↗</span></a></section></template>
<template v-else><article class="prose"><div class="eyebrow">{{section==='article'?'NOTES & THOUGHTS':section.toUpperCase()}}</div><h1>{{frontmatter.title||page.title}}</h1><div v-if="frontmatter.date" class="post-meta">{{frontmatter.date}} · {{frontmatter.category}} · {{frontmatter.minutes||3}} 分钟阅读</div><Content/><a v-if="section==='article'" class="back" href="/">← 返回文章列表</a></article></template>
</div><aside>
<section class="profile"><div class="avatar">J<span>✳</span></div><h2>郭嘉玮 <span class="status-dot"></span></h2><p class="profile-sub">前端开发工程师 / Jiawei</p><p class="profile-copy">2016 年起从事前端开发，<br>关注复杂业务、组件复用与性能。</p><div class="profile-links"><a href="/about">认识一下 ↗</a><a href="/feed.xml">RSS ↗</a></div><div class="stats"><a href="/archives"><strong>{{posts.length}}</strong><span>篇文章</span></a><a href="/categories"><strong>{{categories.length}}</strong><span>个分类</span></a><a href="/about"><strong>∞</strong><span>好奇心</span></a></div></section>
<section class="side-section"><h3>⌑ &nbsp; 探索分类</h3><template v-for="cat in categories" :key="cat"><button v-if="['home','categories'].includes(section)" class="category-row" @click="selected=cat"><span>{{cat}}</span><span>{{posts.filter(p=>p.category===cat).length}} &nbsp; ›</span></button><a v-else href="/categories" class="category-row"><span>{{cat}}</span><span>{{posts.filter(p=>p.category===cat).length}} &nbsp; ›</span></a></template></section>
<section class="side-section"><h3>♧ &nbsp; 技术实践</h3><div class="now-item"><span class="status-dot"></span><div>多框架业务开发<small>Vue · React · Angular</small></div></div><div class="now-item"><span class="status-dot soft"></span><div>跨端与服务协作<small>uni-app · Electron · Node.js</small></div></div><a class="side-more" href="/projects">看看项目经历 ↗</a></section>
<section class="quote"><span>“</span><p>不必等到足够好才开始，<br>开始了，才会慢慢变好。</p><small>给自己的一句话</small></section>
</aside></div></main>
<footer><div><a class="brand" href="/">jiawei<span>.</span></a><span>© {{new Date().getFullYear()}} 郭嘉玮 · 用文字收藏时光</span></div><div><span>Built with VitePress</span><a href="/feed.xml">RSS 订阅 ↗</a><a href="#main">回到顶部 ↑</a></div></footer>
</template>
