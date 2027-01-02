---
layout: page
permalink: /publications/
title: "業績"
description:
nav: true
nav_order: 2
publication_tabs:
  - id: peer-reviewed
    icon: "📄"
    label: 論文
  - id: timeline
    icon: "📊"
    label: 年表
  - id: domestic
    icon: "🗣️"
    label: 国内研究会
  - id: awards
    icon: "🏆"
    label: 受賞
  - id: grants
    icon: "💰"
    label: 研究助成
  - id: talks
    icon: "🎤"
    label: 招待講演
  - id: other
    icon: "📌"
    label: その他
---

<div data-publication-tabs markdown="1">

{% include publication_tabs.liquid label="業績の分類" %}

<section class="publication-panel" id="publication-panel-peer-reviewed" markdown="1">

<span class="publication-anchor" id="論文" aria-hidden="true"></span>
{: .publication-anchor }

<span class="publication-anchor" id="プレプリント" aria-hidden="true"></span>
{: .publication-anchor }

{% include bib_search.liquid placeholder="キーワードで絞り込み" label_topic="トピック" label_type="種別" label_year="年" label_conference="会議／ワークショップ" label_journal="ジャーナル" label_preprint="プレプリント" %}

<p class="venue-legend">
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#0076df;color:#fff;">Conf/Workshop</span> 会議／ワークショップ</span>&ensp;
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#009f06;color:#fff;">JOUR</span> ジャーナル</span>&ensp;
  <span class="d-inline-block"><span class="badge rounded" style="background-color:#7a7a7a;color:#fff;">arXiv</span> プレプリント</span>
</p>

<div class="publications">

{% bibliography --query @article,@inproceedings,@misc %}

</div>

</section>

{% include research_timeline.liquid %}

{% include publication_sections_ja.md %}

</div>
