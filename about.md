---
layout: default
title: 关于
permalink: /about/
---
<section class="about-page">
  <div class="about-identity">
    <img class="about-avatar" src="{{ '/assets/images/avatar.jpeg' | relative_url }}" alt="{{ site.author | escape }}" width="112" height="112">
    <div>
      <p class="eyebrow">ABOUT ME</p>
      <h1>你好，我是 {{ site.author | escape }}。</h1>
    </div>
  </div>
  <div class="about-content">
    <p class="about-lead">{{ site.tagline | escape }}。这里是我的公开笔记本，记录阅读、影像、生活与个人成长中的有趣片段。</p>
    <p>我相信值得长期做的事往往不喧闹：持续阅读，认真观察，把一次次零散的经验整理成可以再返回的文字。</p>
    <p>这个博客使用 Markdown 写作，并托管在 GitHub Pages 上。你可以通过 GitHub 了解我的其他项目，也可以订阅 RSS 跟随更新。</p>
    <div class="about-links">
      <a class="button button-primary" href="{{ site.github_url }}" rel="me">访问 GitHub <span aria-hidden="true">↗</span></a>
      <a class="button button-secondary" href="{{ '/feed.xml' | relative_url }}">订阅 RSS <span aria-hidden="true">↗</span></a>
    </div>
    <nav class="social-links" aria-label="社交账号">
      <a href="{{ site.instagram_url }}" rel="me">Instagram <span aria-hidden="true">↗</span></a>
      <a href="{{ site.x_url }}" rel="me">X / Twitter <span aria-hidden="true">↗</span></a>
      <a href="{{ site.youtube_url }}" rel="me">YouTube <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</section>
