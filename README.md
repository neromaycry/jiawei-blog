# Jiawei 个人博客

基于现有 VitePress 项目的自定义 Vue 主题。信息架构参考 https://shymean.com/，未复制原站文章。包含文章首页、分类、归档、项目、书架、关于、文章详情及 RSS。示例文章均注明可替换。

## 本地运行

```sh
pnpm install
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
```

构建产物位于 `docs/.vitepress/dist`，可部署到支持静态站点的服务。RSS 在开发模式动态生成，生产构建时输出为 feed.xml。发布前设置 `SITE_URL` 环境变量为实际站点域名，否则 RSS 链接使用 localhost。

PowerShell 示例：

```powershell
$env:SITE_URL = 'https://你的域名'
pnpm docs:build
```

## 写文章

在 `docs/posts/` 添加 Markdown 文件：

```md
---
title: 我的新文章
date: '2026-08-28'
category: 前端开发
tags: [Vue, 学习笔记]
minutes: 3
description: 用一两句话介绍这篇文章。
---

## 正文标题

开始写作。
```

文件名就是文章地址，建议使用英文短横线命名。文章列表按日期降序排列，每页 5 篇。分类、数量、归档及 RSS 均由文章元信息生成。搜索范围为标题、摘要及标签，不是正文全文。

## 个性化

- `docs/.vitepress/config.mts`：站名、描述、分享元信息、RSS。
- `docs/.vitepress/theme/Layout.vue`：作者名字、简介、导航、侧栏。
- `docs/.vitepress/theme/style.css`：颜色、字体、宽度、移动端布局。
- `docs/about.md`：个人介绍与联系方式。
- `docs/projects.md`、`docs/books.md`：项目与书架。

当前无后端、评论系统或登录功能。个人介绍、工作经历、技术方向和 8 个职业项目已按郭嘉玮的简历整理。2012 年起的工作经历包含 IT 助理岗位，前端开发经历从 2016 年起计算。工作及项目时间按简历保留，不推断离职或在职状态的变化。未公开电话、邮箱、年龄、薪资或简历原件；未添加项目内部链接。现有 6 篇文章仍为示例，书架保持待填写状态，不将示例内容当作真实发表记录。
