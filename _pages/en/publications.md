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
---

<!-- _pages/publications.md -->

<p>
Publications in reversed chronological order. <br>
For a full list including domestic (Japanese) publications, invited talks, awards, and grants, please see the <a href="/ja/publications/">Japanese version</a> of this page.
</p>

<div data-publication-tabs markdown="1">

{% include publication_tabs.liquid label="Publication categories" %}

<section class="publication-panel" id="publication-panel-peer-reviewed" markdown="1">

<span class="publication-anchor" id="peer-reviewed-papers" aria-hidden="true"></span>
{: .publication-anchor }

<span class="publication-anchor" id="preprints" aria-hidden="true"></span>
{: .publication-anchor }

{% include bib_search.liquid %}

<p class="venue-legend">
  <span class="badge rounded" style="background-color:#0076df;color:#fff;">CONF</span> Conference&ensp;
  <span class="badge rounded" style="background-color:#009f06;color:#fff;">JOUR</span> Journal&ensp;
  <span class="badge rounded" style="background-color:#7a7a7a;color:#fff;">arXiv</span> Preprint
</p>

<div class="publications">

{% bibliography --query @article,@inproceedings,@misc %}

</div>

</section>

</div>
