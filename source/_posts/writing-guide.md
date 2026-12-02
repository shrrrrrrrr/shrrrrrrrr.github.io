---
title: 写作速查：本站支持的 Markdown 与扩展语法
date: 2026-12-02 11:30:00
categories:
  - 项目实践
tags:
  - Markdown
  - 写作
cover: /img/covers/cover-3.jpg
description: 给自己用的写作备忘：常用语法、公式、流程图和提示块。
---

这篇是写给自己看的备忘。隔一段时间不写，语法总要重新查一遍，不如把常用的都放在这里。

## 文章头部

每篇文章开头用 `---` 包住的部分叫 front-matter，决定标题、日期、分类和标签：

```yaml
---
title: 文章标题
date: 2026-12-02 10:00:00
categories:
  - 计算机技术
tags:
  - Java
  - 集合框架
cover: /img/covers/cover-1.jpg
description: 一句话摘要，会显示在首页卡片上。
---
```

`categories` 和 `tags` 写成列表就行。分类最好只选一个，标签可以多写几个。

## 基本语法

| 效果 | 写法 |
| --- | --- |
| **粗体** | `**粗体**` |
| *斜体* | `*斜体*` |
| `行内代码` | 反引号包住 |
| [链接](/about/) | `[文字](/about/)` |
| 删除线 | `~~删除~~` |

列表用 `-`，有序列表用 `1.`。引用用 `>`：

> 引用会显示成这种带左边框的样式。

代码块标上语言，会按语言高亮：

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Blog!");
    }
}
```

## 数学公式

行内公式用一对美元符号：当 $a \ne 0$ 时，方程 $ax^2+bx+c=0$ 的根为 $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$。

独立成行的公式用两对美元符号：

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

多行对齐用 `aligned` 环境，换行写两个反斜杠：

$$
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
(a-b)^2 &= a^2 - 2ab + b^2
\end{aligned}
$$

公式在构建时就渲染成 HTML，样式和字体都在本地，不依赖 CDN，也不需要联网才能显示。

## 流程图

代码块标成 `mermaid` 就会渲染成图：

```mermaid
flowchart TD
  A[读题] --> B[拆成小步骤]
  B --> C[写伪代码]
  C --> D[翻译成汇编]
  D --> E{测试通过?}
  E -- 否 --> B
  E -- 是 --> F[整理笔记]
```

支持 `flowchart`、`sequenceDiagram`、`classDiagram` 等常用类型，主题会自动适配明暗配色。

## 提示块

Butterfly 提供了提示块，用来强调结论或警告：

{% note info %}
这是一条普通提示。写实验报告时，用来标记「注意」和「容易错的地方」很合适。
{% endnote %}

{% note warning %}
改写主题文件之前先备份。`node_modules` 里的内容会在重装依赖时被覆盖。
{% endnote %}

源码里就是 `note` 标签包住一段文字，标签后面可以跟 `info`、`warning`、`success`、`danger` 之类的类型。

## 图片

图片放在 `source/img/` 下，引用时写绝对路径：

```markdown
![描述](/img/covers/cover-4.jpg)
```

路径开头的 `/` 表示站点根目录。写成相对路径时，换一个页面层级就可能失效。

## 写完之后

本地预览确认排版没问题，再提交：

```bash
hexo clean && hexo generate && hexo server
git add .
git commit -m "新增文章：xxx"
git push
```

推送之后 Actions 会自动构建，一两分钟后线上就更新了。
