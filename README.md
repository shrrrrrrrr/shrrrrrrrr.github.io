# shrrrrrrrr.github.io

个人主页，Next.js 静态导出，部署在 GitHub Pages。

- 线上：<https://shrrrrrrrr.github.io/>
- 旧版（Hexo）保留在 `hexo-legacy` 分支

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 静态导出到 out/
```

## 结构

```text
app/
├── page.jsx          首页（bento：导航 / 照片墙 / 欢迎卡 / 时钟 / 日历 / 音乐）
├── blog/             文章列表
├── blog/[slug]/      文章详情（构建时从 content/posts 读取）
├── projects/         作品集
├── about/            关于
├── share/            推荐分享
├── blogs/            友链（GitHub + 公众号）
└── write/            Markdown 编辑器
components/           导航、时钟、日历、播放器、图标
content/posts/*.md    文章源文件
lib/                  Markdown 渲染与文章读取
public/              头像、音乐、图片、字体
```

## 写文章

两种方式：

1. 打开 `/write/`，用编辑器写。支持导入/导出 Markdown、实时预览、封面、摘要、标签、分类、日期、图片上传；填好 GitHub token 后可以直接提交到仓库，Actions 自动发布。
2. 直接往 `content/posts/` 放 `.md`，front-matter 格式：

```yaml
---
title: "文章标题"
date: 2026-12-08 00:30:00
slug: hello
category: 生活随笔
tags:
  - 随笔
summary: "一句话摘要"
cover: /images/cover-default.svg
---

正文……
```

`hidden: true` 的文章不会出现在列表和首页。

## 部署

推送 `main` 后，`.github/workflows/pages.yml` 会执行 `npm ci && npm run build`，把 `out/` 发布到 Pages。
仓库 Settings → Pages → Source 需保持 **GitHub Actions**。

## 说明

- 站点纯静态，`/write` 的发布依赖浏览器里的 GitHub token，token 只存在 sessionStorage。
- 公式用 KaTeX、代码高亮用 highlight.js，都在构建或浏览器端本地渲染，不依赖第三方 CDN。
