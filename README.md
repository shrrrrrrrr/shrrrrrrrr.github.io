# MyBlog

个人博客源码，基于 Hexo 8 + Butterfly 5，部署在 GitHub Pages。

- 线上地址：<https://shrrrrrrrr.github.io/>
- 仓库：<https://github.com/shrrrrrrrr/shrrrrrrrr.github.io>

推送 `main` 分支后，GitHub Actions 会自动构建并发布，不需要在本地生成后上传。

## 本地开发

```bash
npm install        # 首次拉取依赖
npm run server     # 本地预览 http://localhost:4000
npm run clean      # 清理缓存与 public
npm run build      # 生成静态文件到 public/
```

## 写一篇新文章

```bash
hexo new post "文章标题"
```

打开 `source/_posts/文章标题.md`，在 front-matter 里写分类和标签：

```yaml
---
title: 文章标题
date: 2026-12-02 10:00:00
categories:
  - 计算机技术
tags:
  - Java
cover: /img/covers/cover-1.jpg
description: 一句话摘要。
---
```

预览确认后提交推送：

```bash
git add .
git commit -m "新增文章：文章标题"
git push
```

## 常用配置在哪

| 想改什么 | 改哪个文件 |
| --- | --- |
| 站点标题、简介、作者、网址 | `_config.yml` 顶部 `# Site` / `# URL` |
| 导航栏、头像、横幅、侧边栏 | `_config.butterfly.yml` |
| 分类体系 | 文章 front-matter 的 `categories`，无需单独注册 |
| 样式微调 | `source/css/custom.css` |
| 数学公式渲染 | `scripts/katex.js` + `source/css/katex/` |
| 流程图渲染 | `scripts/mermaid.js`（把 ```mermaid 交给主题） |
| 图标字体 | `source/css/fontawesome/`（本地，不依赖 CDN） |
| 自动部署 | `.github/workflows/pages.yml` |

## 目录说明

```text
.github/workflows/pages.yml   自动部署工作流
scripts/katex.js              公式渲染（构建期完成）
source/_posts/                文章
source/about|categories|tags|links/   独立页面
source/css/                   自定义样式、KaTeX 样式与字体
source/img/                   头像、横幅、封面
_config.yml                   站点主配置
_config.butterfly.yml         主题配置
```

`node_modules/` 与 `public/` 已被 `.gitignore` 忽略，不会进仓库。

## 图片

统一放在 `source/img/` 下，引用时用绝对路径：

```markdown
![描述](/img/covers/cover-1.jpg)
```

## 待办

- [ ] 换掉占位头像 `source/img/avatar.png`（同名覆盖即可）
- [ ] 把站点标题、简介改成自己的
- [ ] 需要评论时接入 Giscus：在仓库开启 Discussions，安装 giscus app，把生成的配置填到 `_config.butterfly.yml` 的 `comments` 与 `giscus` 段
- [ ] 想加统计时可以接不蒜子或 Umami

## 备注

- 数学公式在构建时由 KaTeX 渲染，样式与字体自托管，不依赖 CDN。
- 代码块高亮由 Hexo 的 highlight.js 负责，主题负责配色。
- 不要同时启用 `hexo-deployer-git`。有了 Actions 就不需要 `hexo deploy`，两套方式容易互相覆盖。
