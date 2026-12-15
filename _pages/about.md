---
permalink: /
title: "Renming Huang"
layout: default
redirect_from:
  - /about/
  - /about.html
---
<section class="profile grid" itemscope itemtype="https://schema.org/Person" aria-labelledby="profile-name">
  <div class="portrait">
    <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="{{ site.author.name }}" width="162" height="162" fetchpriority="high" itemprop="image">
  </div>
  <h1 id="profile-name" itemprop="name">{{ site.author.name }}</h1>
  <div class="bio">
    <p>I am a researcher at <strong itemprop="affiliation">{{ site.author.employer }}</strong> (SJTU), advised by <a href="https://cindycia.github.io/">Prof.&nbsp;Panpan Cai</a>.</p>
    <p>I work at the intersection of <strong>robotics</strong> and <strong>reinforcement learning</strong>. I study how robots infer intent from human and robot demonstrations. My research on action representations and tokenization aims to help robots combine learned skills efficiently for long-horizon tasks in open-world environments.</p>
    <p>I earned my master’s degree at the University of Electronic Science and Technology of China (UESTC) under <a href="https://www.scse.uestc.edu.cn/info/1081/11025.htm">Prof.&nbsp;Yang Yang</a> and <a href="https://www.scse.uestc.edu.cn/info/1081/11215.htm">Prof.&nbsp;Guoqing Wang</a>. I also work closely with <a href="https://wp8619.github.io/">Prof.&nbsp;Peng Wang</a>.</p>
  </div>
  <div class="contacts">
    <a href="mailto:{{ site.author.email }}" itemprop="email">{% include icon.html name="email" %}Email</a>
    <a href="{{ site.author.googlescholar | escape }}" itemprop="sameAs">{% include icon.html name="scholar" %}Google Scholar</a>
    <a href="https://github.com/{{ site.author.github }}" itemprop="sameAs">{% include icon.html name="github" %}GitHub</a>
  </div>
</section>

{% assign papers = site.publications | sort: 'date' | reverse %}
<section class="updates" aria-labelledby="news">
  <h2 class="section-title" id="news">News</h2>
  <ul class="news">
    {% for paper in papers limit:3 %}
      {% include news.html paper=paper %}
    {% endfor %}
  </ul>
  {% if papers.size > 3 %}
    <details class="older-news">
      <summary><span class="show">Show earlier news</span><span class="hide">Hide earlier news</span>{% include icon.html name="down" %}</summary>
      <ul class="news">
        {% for paper in papers offset:3 %}
          {% include news.html paper=paper %}
        {% endfor %}
      </ul>
    </details>
  {% endif %}
</section>

<section aria-labelledby="selected-publications">
  <h2 class="section-title" id="selected-publications">Selected Publications</h2>
  {% assign featured = papers | where: "featured", true %}
  {% for paper in featured %}
    {% include publication.html paper=paper %}
  {% endfor %}
  <a class="all-papers" href="{{ '/publications/' | relative_url }}">View all publications {% include icon.html name="forward" %}</a>
</section>
