---
layout: default
title: Sitemap
permalink: /sitemap/
---
# Sitemap

[About]({{ '/' | relative_url }}) · [Publications]({{ '/publications/' | relative_url }}) · [XML sitemap]({{ '/sitemap.xml' | relative_url }})

## Papers

{% assign papers = site.publications | sort: 'date' | reverse %}
{% for paper in papers %}- [{{ paper.title }}]({{ paper.url | relative_url }})
{% endfor %}
