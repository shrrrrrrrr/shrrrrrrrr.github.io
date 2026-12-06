---
title: 这个博客是怎么搭起来的
date: 2026-12-02 10:00:00
categories:
  - 项目实践
tags:
  - Hexo
  - Butterfly
  - GitHub Actions
cover: /img/covers/cover-2.jpg
description: 从本地 Hexo 到 GitHub Pages 自动部署，记录选型、目录结构和几个值得注意的坑。
---

这篇记录博客本身是怎么搭的。一方面是给自己留个备查的说明，另一方面，如果你也在搭类似的站点，可以少踩几个坑。

## 技术选型

| 部分 | 选择 | 理由 |
| --- | --- | --- |
| 博客框架 | Hexo 8 | 静态生成，Markdown 写作，生态成熟 |
| 主题 | Butterfly 5 | 配置项齐全，中文文档完整，暗色模式开箱可用 |
| 托管 | GitHub Pages | 免费，与仓库直接绑定 |
| 构建 | GitHub Actions | 推送即部署，不需要本地生成后上传 |
| 评论 | 暂未启用 | 等有读者再说 |

不用服务器的好处是省心：没有进程要维护，也没有续费问题。代价是动态功能（评论、搜索服务端）需要额外的第三方服务。

## 目录结构

真正需要关心的只有这些：

```text
MyBlog/
├── .github/workflows/pages.yml   # 自动部署
├── scripts/katex.js              # 数学公式渲染
├── source/                       # 内容
│   ├── _posts/                   # 文章
│   ├── about/ categories/ tags/ links/
│   ├── css/                      # 自定义样式 + KaTeX
│   └── img/                      # 图片
├── _config.yml                   # 站点配置
├── _config.butterfly.yml         # 主题配置
└── package.json
```

`node_modules/` 和 `public/` 都不进仓库。前者是依赖，后者是构建产物，每次部署时由 Actions 重新生成。

## 部署流程

推送 `main` 分支后，GitHub 会执行工作流：

```mermaid
flowchart LR
  A[本地提交] --> B[push 到 main]
  B --> C[Actions 触发]
  C --> D[安装依赖 npm ci]
  D --> E[生成静态文件 hexo generate]
  E --> F[上传 public 目录]
  F --> G[发布到 GitHub Pages]
```

工作流的骨架大概是这样：

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./public

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

两个细节值得记住：

- `permissions` 里的 `pages: write` 和 `id-token: write` 是必须的，少一个就会在部署阶段失败。
- 仓库的 `Settings → Pages → Source` 要选 **GitHub Actions**，而不是某个分支。选错的话，Actions 跑成功但网站不更新。

## 一个踩过的坑：公式渲染

一开始用的是默认的 `hexo-renderer-marked`。它的 Markdown 转义规则会把公式里的反斜杠当转义符处理，比如

```text
\int_a^b f(x)\,dx
```

渲染出来变成了 `\int_a^b f(x),dx`，逗号前的反斜杠没了，KaTeX 自然认不出来。用 `\sum_{i=1}^{n}` 这类带下标的式子时，还可能出现强调符号。

最后的做法是在 `scripts/katex.js` 里注册一个 `marked:use` 过滤器，接入 `marked-katex-extension`，让公式在 Markdown 解析阶段就被渲染成 HTML，不再经过转义。样式和字体从 `node_modules/katex` 复制到 `source/css/katex/`，不依赖外网 CDN。

## 日常维护

写文章的流程只有三步：

1. `hexo new post "文章标题"`，在 `source/_posts/` 里写 Markdown。
2. `hexo s` 本地预览，`http://localhost:4000`。
3. `git add . && git commit -m "..." && git push`，剩下的交给 Actions。

不需要执行 `hexo deploy`，也不需要在本地生成 `public` 再上传。两套部署方式同时开着反而容易互相覆盖。
