---
permalink: /
title: "Renming Huang"
layout: archive
author_profile: false
hide_title: true
wide_layout: true
redirect_from:
  - /about/
  - /about.html
---

<section class="profile-overview" itemscope itemtype="https://schema.org/Person" aria-labelledby="profile-name">
  <div class="profile-overview__identity">
    <img class="profile-overview__avatar" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="{{ site.author.name }}" width="104" height="104" fetchpriority="high">
    <ul class="profile-overview__meta" aria-label="Affiliation and location">
      <li><i class="fas fa-building-columns" aria-hidden="true"></i><span>{{ site.author.employer }}</span></li>
      <li><i class="fas fa-location-dot" aria-hidden="true"></i><span>{{ site.author.location }}</span></li>
    </ul>
    <div class="profile-overview__links" aria-label="Contact and academic profiles">
      <a href="mailto:{{ site.author.email }}"><i class="fas fa-envelope" aria-hidden="true"></i>Email</a>
      <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener"><i class="ai ai-google-scholar" aria-hidden="true"></i>Google Scholar</a>
      <a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
    </div>
  </div>
  <div class="profile-overview__body">
    <h1 id="profile-name" itemprop="name">{{ site.author.name }}</h1>
    <div class="profile-overview__description">
      <p>I am a researcher at <strong>Shanghai Jiao Tong University (SJTU)</strong>, advised by <a href="https://cindycia.github.io/" target="_blank" rel="noopener">Prof. Panpan Cai</a>.</p>
      <p>I received my master's degree from the <strong>University of Electronic Science and Technology of China (UESTC)</strong>, where I was advised by <a href="https://www.scse.uestc.edu.cn/info/1081/11025.htm" target="_blank" rel="noopener">Prof. Yang Yang</a> and <a href="https://www.scse.uestc.edu.cn/info/1081/11215.htm" target="_blank" rel="noopener">Prof. Guoqing Wang</a>. I also work closely with <a href="https://wp8619.github.io/" target="_blank" rel="noopener">Prof. Peng Wang</a>.</p>
      <p>My research lies at the intersection of <strong>robotics</strong> and <strong>reinforcement learning</strong>. I study how robots can learn from human and robot demonstrations and generalize to long-horizon tasks in open-world environments. In particular, I investigate action representations and tokenization for robot learning. I am interested in enabling robots to infer intent from human behavior, pushing the boundaries of generalization, and building efficient robot-learning methods with compositional generalization.</p>
    </div>
  </div>
</section>

## News

{% assign sorted_pubs = site.publications | sort: 'date' | reverse %}
<ul class="news-list">
{% for pub in sorted_pubs %}
  <li>
    <time class="news-date" datetime="{{ pub.date | date_to_xmlschema }}">{{ pub.date | date: "%b %Y" }}</time>
    <span class="news-copy">
      <span class="news-tag">{{ pub.venue_short | default: 'News' }}</span>
      <strong class="news-title" data-news-title>
        {% if pub.paperurl %}
          <a href="{{ pub.paperurl }}" target="_blank" rel="noopener">
        {% elsif pub.arxiv %}
          <a href="https://arxiv.org/abs/{{ pub.arxiv }}" target="_blank" rel="noopener">
        {% else %}
          <a href="{{ pub.url | relative_url }}">
        {% endif %}
          <span class="news-title__full">{{ pub.title }}</span>
          {% if pub.news_title %}<span class="news-title__short">{{ pub.news_title }}</span>{% endif %}
        </a>
      </strong>
      <span class="news-status">
        {% if pub.category == 'preprints' %}
          Preprint available.
        {% elsif pub.venue_short %}
          Accepted.
        {% endif %}
      </span>
    </span>
  </li>
{% endfor %}
</ul>

## Selected Publications

{% assign featured_pubs = site.publications | where: "featured", true | sort: 'date' | reverse %}
{% for post in featured_pubs %}
  {% include archive-single.html %}
{% endfor %}

<p class="publication-more">See the full list on the <a href="{{ '/publications/' | relative_url }}">Publications</a> page or <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener">Google Scholar</a>.</p>

<script type="module" src="{{ '/assets/js/news-titles.js' | relative_url }}"></script>
