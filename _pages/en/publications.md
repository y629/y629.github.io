---
layout: page
permalink: /publications/
title: Publications
description:
nav: true
nav_order: 2
publication_tabs:
  - id: peer-reviewed
    icon: "📄"
    label: Papers
  - id: timeline
    icon: "📊"
    label: Timeline
  - id: domestic
    icon: "🗣️"
    label: Domestic Meetings
  - id: awards
    icon: "🏆"
    label: Awards
  - id: grants
    icon: "💰"
    label: Grants
  - id: talks
    icon: "🎤"
    label: Invited Talks
  - id: other
    icon: "📌"
    label: Other
---

<div data-publication-tabs markdown="1">

{% include publication_tabs.liquid label="Publication categories" %}

<section class="publication-panel" id="publication-panel-peer-reviewed" markdown="1">

<span class="publication-anchor" id="peer-reviewed-papers" aria-hidden="true"></span>
{: .publication-anchor }

<span class="publication-anchor" id="preprints" aria-hidden="true"></span>
{: .publication-anchor }

{% include bib_search.liquid %}

<p class="venue-legend">
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#0076df;color:#fff;">Conf/Workshop</span> Conference / Workshop</span>&ensp;
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#009f06;color:#fff;">JOUR</span> Journal</span>&ensp;
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#7a7a7a;color:#fff;">arXiv</span> Preprint</span>
</p>

<div class="publications">

{% bibliography --query @article,@inproceedings,@misc %}

</div>

</section>

{% include research_timeline.liquid %}

{% include publication_sections_ja.md %}

</div>
