# trailruin.github.io

个人博客，使用 GitHub Pages 和 Jekyll 构建。日常只需要把 Markdown 文章放进 `_posts/` 并推送到 `main`，GitHub Actions 会自动构建和发布。

## 博客地址

**访问地址：<https://trailruin.github.io/>**

## 发布文章

文章文件名必须以发布日期开头，格式为 `YYYY-MM-DD-文章标题.md`。使用 `categories` 设置分类，`tags` 设置文章标签。例如：

```text
_posts/2026-12-23-my-first-post.md
```

文章开头添加 YAML 信息，然后正常编写 Markdown：

```markdown
---
title: 我的第一篇文章
date: 2026-12-23
description: 这篇文章的简短摘要
categories:
  - 随笔
tags:
  - 随笔
---

正文从这里开始。
```

将文件提交并推送到 `main` 分支即可触发部署；完成后文章会出现在博客首页。无需本地安装 Jekyll。

首页每页显示 5 篇文章，并提供分页导航；顶部分类入口和“分类”页面会根据文章的 `categories` 自动汇总分类与文章数量。

## 本地预览（可选）

GitHub Pages 使用 Jekyll 构建。若已安装 Ruby 和 Bundler，可以在仓库目录运行：

```sh
gem install jekyll bundler
jekyll serve
```

然后访问 `http://localhost:4000/`。
