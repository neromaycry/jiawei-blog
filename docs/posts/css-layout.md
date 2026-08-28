---
title: 用 CSS Grid 搭建一个舒服的阅读布局
date: '2026-08-02'
category: 前端开发
tags: [CSS, 网页设计]
minutes: 3
description: 好的博客布局应该让内容成为主角。从内容宽度、留白、字号到移动端适配，记录几个简单但实用的排版选择。
---

> 示例技术笔记。

## 限制阅读宽度

正文行长过长时，视线回到下一行会更费力。让内容保持合适宽度，再把额外空间分配给留白或侧栏。

```css
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 254px;
  gap: 48px;
}
@media (max-width: 800px) {
  .layout { grid-template-columns: minmax(0, 1fr); }
}
```

## 给内容留呼吸的空间

标题、摘要和元信息应该有不同的视觉层级。间距一致，比装饰丰富更重要。
