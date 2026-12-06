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

### 方式一：从零开始

```bash
hexo new post "文章标题"
```

会生成 `source/_posts/文章标题.md`，直接写正文即可。

### 方式二：上传已经写好的 Markdown

把文件复制到 `source/_posts/`，**文件名用英文或拼音**（它会成为网址，中文会变成 %E4%B8%AD 这种编码）：

```bash
copy "D:\某个文件夹\我的文章.md" "D:\MyBlog\source\_posts\java-collections.md"
```

然后确认文件开头有 front-matter（没有就补上，`---` 必须顶格）：

```yaml
---
title: Java 集合框架学习笔记
date: 2026-12-06 20:00:00
categories:
  - 计算机技术
tags:
  - Java
  - 集合框架
description: 一句话摘要，显示在首页卡片上。
cover: /img/covers/cover-1.jpg
---
```

- `title` 是网页上显示的中文标题，可以和文件名不同。
- `categories` 建议只写一个，会出现在「分类」页。
- `tags` 可写多个，会出现在「标签」页。
- `description` 不写也行，首页会截取正文前 500 字。
- `cover` 不写就用默认封面，四张图在 `source/img/covers/`。

### 预览与发布

```bash
cd D:\MyBlog
hexo s                     # 打开 http://localhost:4000 检查排版
git add .
git commit -m "新增文章：Java 集合框架学习笔记"
git push
```

推送后 1 分钟左右 GitHub Actions 自动构建，线上就更新了。

> 图片放进 `source/img/posts/文章名/`，正文里写 `![](/img/posts/文章名/1.png)`，路径以 `/` 开头。

## 从压缩包批量导入文章

`tools/` 下有一个导入脚本，适合「外面写好一篇 md + 图片」的情况。

最简单：把 zip **拖到 `tools\导入文章.bat` 上**，它会自动解压、搬图片、改路径、补 front-matter。

命令行方式：

```bash
cd D:\MyBlog
powershell -ExecutionPolicy Bypass -File .\tools\import-post.ps1 -Zip "D:\下载\posts.zip"
```

带参数：

```bash
powershell -ExecutionPolicy Bypass -File .\tools\import-post.ps1 `
  -Zip "D:\下载\posts.zip" `
  -Slug java-collections `
  -Category 计算机技术 `
  -Tags "Java,集合框架"
```

| 参数 | 说明 |
| --- | --- |
| `-Zip` | 压缩包路径，必填 |
| `-Slug` | 网址用的英文名；不填则按文件名，中文名会用 `post-日期时间` |
| `-Category` | 分类，不填进 uncategorized |
| `-Tags` | 标签，逗号分隔 |
| `-DryRun` | 只预演，不写文件 |

脚本会做四件事：解压 → `.md` 写入 `source/_posts/` → 引用的本地图片复制到 `source/img/posts/<slug>/` → 正文路径改成 `/img/posts/<slug>/xxx.png`。跑完会列出张数和找不到的图片。

front-matter 里的 `cover`、`top_img`、`banner`、`thumbnail` 如果写的是本地路径，也会一并复制并改写，同样支持列表形式。同一张图被正文和封面同时引用时只复制一份。

注意：图片必须和 md 一起放进压缩包；纯网络链接的图片不会被下载。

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

## 自定义外观

界面的「配置模式」其实就是主题配置文件，不需要在 GitHub 里点任何开关。

**颜色**：`_config.butterfly.yml` 里有一段被注释掉的 `theme_color`，把 `#` 去掉并改色值即可：

```yaml
theme_color:
  enable: true
  main: "#425AEF"            # 主色：按钮、链接、hover
  paginator: "#00c4b6"
  button_hover: "#FF7242"
  text_selection: "#00c4b6"
  link_color: "#99a9bf"
  toc_color: "#00c4b6"
  scrollbar_color: "#425AEF"
```

改完 `hexo s` 立刻能看到，满意再 push。

**布局与元素**（同一个文件）：

| 想要 | 配置项 |
| --- | --- |
| 首页文章卡片样式 | `index_layout: 1~7` |
| 首页大图高度 | `index_top_img_height: 60vh` |
| 头像 / 圆角动效 | `avatar.img` / `avatar.effect` |
| 首页横幅 | `index_img` |
| 深色模式 | `darkmode.enable` |
| 文章目录 | `toc.post` / `toc.number` |
| 代码块风格 | `code_blocks.theme` / `macStyle` |
| 导航栏菜单 | `menu` |
| 侧边栏卡片 | `aside.card_*` |

**再深一点的样式**：写进 `source/css/custom.css`，它已经在页面里引用了。比如改正文字号、圆角、行距。

**在 GitHub 网页上改**（不想开 VS Code 时）：

1. 打开 <https://github.com/shrrrrrrrr/shrrrrrrrr.github.io>
2. 点进 `_config.butterfly.yml`
3. 右上角铅笔图标 → 直接编辑
4. 页面底部 `Commit changes`，说明随便写，选 *Commit directly to the main branch*
5. 顶部 `Actions` 标签页，等最新的 Deploy Hexo Blog 变绿
6. 刷新博客即可

改错了不要紧，GitHub 的 `History` 能看到每次修改，可以回退。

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

- [x] 换成自己的头像 `source/img/avatar.png`
- [ ] 想换站名时改 `_config.yml` 的 `title`
- [ ] 需要评论时接入 Giscus：在仓库开启 Discussions，安装 giscus app，把生成的配置填到 `_config.butterfly.yml` 的 `comments` 与 `giscus` 段
- [ ] 想加统计时可以接不蒜子或 Umami

## 备注

- 数学公式在构建时由 KaTeX 渲染，样式与字体自托管，不依赖 CDN。
- 代码块高亮由 Hexo 的 highlight.js 负责，主题负责配色。
- 不要同时启用 `hexo-deployer-git`。有了 Actions 就不需要 `hexo deploy`，两套方式容易互相覆盖。
