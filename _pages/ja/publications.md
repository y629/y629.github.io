---
layout: page
permalink: /publications/
title: "業績"
description: 発表年の降順で掲載しています。
nav: true
nav_order: 2
publication_tabs:
  - id: peer-reviewed
    icon: "📄"
    label: 論文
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

{% include bib_search.liquid placeholder="キーワードで絞り込み" label_topic="トピック" label_type="種別" label_year="年" label_conference="カンファレンス" label_journal="ジャーナル" label_preprint="プレプリント" %}

<p class="venue-legend">
  <span class="badge rounded" style="background-color:#0076df;color:#fff;">CONF</span> カンファレンス&ensp;
  <span class="badge rounded" style="background-color:#009f06;color:#fff;">JOUR</span> ジャーナル&ensp;
  <span class="badge rounded" style="background-color:#7a7a7a;color:#fff;">arXiv</span> プレプリント
</p>

<div class="publications">

{% bibliography --query @article,@inproceedings,@misc %}

</div>

</section>

<section class="publication-panel" id="publication-panel-domestic" markdown="1">

<span class="publication-anchor" id="国内研究会発表-査読なし" aria-hidden="true"></span>
{: .publication-anchor }

1. Haruto Ohto, <strong><u>Yuta Ishimoto</u></strong>, Shinsuke Matsumoto, Kusumoto Shinji, "Reproducing Bugs4Q under Framework Evolution: Toward Supporting Quantum Program Migration," 電子情報通信学会技術報告 (ソフトウェアサイエンス研究会), vol.126, no.125(SS), pp.115-120, 2026年7月.
2. 若松 大輝, <strong><u>石本 優太</u></strong>, Hao Li, 近藤 将成, Ahmed E. Hassan, 亀井 靖高, "コード生成におけるLLMの内部挙動の初期分析 —LLMカバレッジを用いた実証的評価—," 第221回ソフトウェア工学研究発表会, 2025-SE-221(11), pp.1-8, 2025年11月.
3. 中島 蒼太, <strong><u>石本 優太</u></strong>, 近藤 将成, Tao Xiao, 亀井 靖高, "大規模言語モデルを用いたSATDの分類体系の自動生成," 第220回ソフトウェア工学研究発表会, 2025-SE-220(15), pp.1-8, 2025年7月. <span style="color: var(--global-highlight-color);">[🏆 コンピュータサイエンス領域奨励賞]</span>
4. <strong><u>石本 優太</u></strong>, "Repairs and Breaks Prediction for Deep Neural Networks," 第8回機械学習工学ワークショップ (MLSE夏合宿2025), 2025年7月.
5. <strong><u>石本 優太</u></strong>, 近藤 将成, 鵜林 尚靖, 亀井 靖高, 勝部 瞭太, 佐藤 直人, 小川 秀人, "量子プログラムに対するミューテーションに基づく欠陥局所化," 電子情報通信学会技術報告 (ソフトウェアサイエンス研究会), vol.124, no.429(SS), pp.194-199, 2025年3月.
6. 植中 雄斗, <strong><u>石本 優太</u></strong>, 近藤 将成, 亀井 靖高, "ビデオゲームにおけるバグの自動検出手法の提案と初期評価," 第219回ソフトウェア工学研究発表会, 2025-SE-219(5), pp.1-8, 2025年3月.
7. <strong><u>石本 優太</u></strong>, 近藤 将成, 馬 雷, 鵜林 尚靖, 亀井 靖高, "Repairs and Breaks Prediction for Deep Neural Networks," 第31回ソフトウェア工学の基礎ワークショップ (FOSE 2024), 2024年11月. (ポスター発表) <span style="color: var(--global-highlight-color);">[🏆 ポスター・デモ賞]</span> [[PDF](/assets/pdf/fose2024_poster_ishimoto.pdf)]
8. 友池 真輝, <strong><u>石本 優太</u></strong>, 近藤 将成, 鵜林 尚靖, 亀井 靖高, "LLMを用いたソフトウェア工学エージェントに対するパーソナリティの影響の初期調査," ソフトウェアエンジニアリングシンポジウム2024論文集 (SES2024), pp.123-129, 2024年9月.
9. 中村 悠人, <strong><u>石本 優太</u></strong>, 勝部 瞭太, 佐藤 直人, 小川 秀人, 近藤 将成, 亀井 靖高, 鵜林 尚靖, "量子プログラムにおけるSATDの分類と評価," 電子情報通信学会技術報告 (知能ソフトウェア工学研究会), vol.123, no.443, pp.126-131, 2024年3月.
10. <strong><u>石本 優太</u></strong>, 近藤 将成, 鵜林 尚靖, 亀井 靖高, "深層学習モデルの自動修正技術の効果および副作用の見積もり," 第30回ソフトウェア工学の基礎ワークショップ (FOSE) 2023, 2023年11月. (ポスター発表)
11. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Naoyasu Ubayashi, Yasutaka Kamei, "An Analysis and Prediction of Repair and Break for Neural Network Repair Techniques," MSR Asia Summit 2023, 2023年7月. (ポスター発表)
12. Jianhong Wang, <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Yasutaka Kamei, Naoyasu Ubayashi, "Towards Robust Object Detection Models by Metamorphic Testing," 第213回ソフトウェア工学研究発表会, 2023-SE-213(16), pp.1-8, 2023年3月. <span style="color: var(--global-highlight-color);">[🏆 学生研究賞]</span>
13. 稲田 司, <strong><u>石本 優太</u></strong>, 近藤 将成, 亀井 靖高, 鵜林 尚靖, "Dockerfileの開発を支援するインタラクティブツールの提案," 電子情報通信学会技術報告 (ソフトウェアサイエンス研究会), vol.122, no.432(SS), pp.43-48, 2023年3月.
14. <strong><u>石本 優太</u></strong>, 近藤 将成, 鵜林 尚靖, 亀井 靖高, "確率的オートマトンとn-gramに基づくRNNに対するバグ限局," 電子情報通信学会技術報告 (ソフトウェアサイエンス研究会), vol.122, no.138(SS), pp.55-60, 2022年7月. <span style="color: var(--global-highlight-color);">[🏆 研究奨励賞]</span>
15. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Naoyasu Ubayashi, Yasutaka Kamei, "抽象モデル上のn-gramに着目したRNNに対するFault Localization," 第5回機械学習工学研究会 (MLSE夏合宿2022), 2022年6月. (ポスター発表)
16. 蔵元 宏樹, <strong><u>石本 優太</u></strong>, 新堂 風, 近藤 将成, 柏 祐太郎, 亀井 靖高, 鵜林 尚靖, "GitHubにおけるバグ報告等の動画および画像の活用実態に関する調査," 電子情報通信学会技術報告 (ソフトウェアサイエンス研究会), vol.121, no.416(SS), pp.78-83, 2022年3月.
17. <strong><u>石本 優太</u></strong>, 松井 健, 鵜林 尚靖, 亀井 靖高, "RNNの抽象化モデルに対するバグ限局とその評価," 第207回ソフトウェア工学研究発表会, 2021-SE-207(2), pp.1-8, 2021年3月. <span style="color: var(--global-highlight-color);">[🏆 学生研究賞]</span> <span style="color: var(--global-highlight-color);">[🏆 コンピュータサイエンス領域奨励賞]</span>

</section>

<section class="publication-panel" id="publication-panel-awards" markdown="1">

<span class="publication-anchor" id="受賞" aria-hidden="true"></span>
{: .publication-anchor }

<h3 id="本人の受賞">本人の受賞</h3>

1. [2025年度 卓越研究賞（SE研究会）](https://www.ipsj.or.jp/award/se-award2.html), 情報処理学会 ソフトウェア工学研究会 , 2025年9月. 対象論文：石本 優太 (九州大学), 近藤 将成 (九州大学), 馬 雷 (東京大学/アルバータ大学), 鵜林 尚靖 (早稲田大学), 亀井 靖高 (九州大学), "Repairs and Breaks Prediction for Deep Neural Networks," ACM Transactions on Software Engineering and Methodology (TOSEM).
2. [ポスター・デモ賞](https://fose.jssst.or.jp/fose2024/), 第31回ソフトウェア工学の基礎ワークショップ (FOSE 2024), 2024年11月.
3. [研究奨励賞](https://www.ieice.org/iss/ss/award.html), 令和4年度 電子情報通信学会 ソフトウェアサイエンス研究会, 2023年3月.
4. [コンピュータサイエンス領域奨励賞](https://www.ipsj.or.jp/award/cs-award-2021.html), 情報処理学会, 2021年6月.
5. [学生研究賞](https://www.sigse.jp/award.html), 第207回ソフトウェア工学研究会, 2021年3月.
6. 優秀学生賞, 情報処理学会 北陸支部, 2019年3月.

<h3 id="指導学生の受賞">指導学生の受賞</h3>

1. **中島 蒼太** — [コンピュータサイエンス領域奨励賞](https://www.ipsj.or.jp/award/cs-award-2026.html), 情報処理学会.<br>
   対象発表：「大規模言語モデルを用いたSATDの分類体系の自動生成」, 第220回ソフトウェア工学研究発表会, 2025年7月.
2. **Jianhong Wang** — [学生研究賞, 第213回ソフトウェア工学研究発表会](https://www.sigse.jp/award.html).<br>
   対象発表："Towards Robust Object Detection Models by Metamorphic Testing," 2023年3月.

</section>

<section class="publication-panel" id="publication-panel-grants" markdown="1">

<span class="publication-anchor" id="研究助成" aria-hidden="true"></span>
{: .publication-anchor }

<h1 id="科研費">科研費</h1>

<details class="grant-details" markdown="1">
<summary><span class="grant-role grant-role--principal">研究代表者</span><span class="grant-summary-text"><span class="grant-kind">研究活動スタート支援</span><span class="grant-years">2026〜2027年度</span></span></summary>

- **課題名**：持続可能なソフトウェア開発支援に向けたローカルLLMの軽量化と推論高速化
- **研究期間**：2026年7月〜2028年3月
- **配分総額**：273万円（直接経費：210万円、間接経費：63万円）
- **課題番号**：[26K25555](https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-26K25555/)

</details>

<details class="grant-details" markdown="1">
<summary><span class="grant-role grant-role--collaborator">研究分担者</span><span class="grant-summary-text"><span class="grant-kind">基盤研究(A)</span><span class="grant-years">2026〜2029年度</span></span></summary>

- **課題名**：ソフトウェア工学ニューロン : LLM中間表現に潜むソフトウェア工学知識の解明と応用
- **研究代表者**：亀井靖高
- **研究期間**：2026年4月〜2030年3月
- **配分総額（課題全体）**：4,173万円（直接経費：3,210万円、間接経費：963万円）
- **本人の分担額（直接経費）**：320万円
- **課題番号**：[26H02500](https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-26H02500/)

</details>

<details class="grant-details" markdown="1">
<summary><span class="grant-role grant-role--principal">研究代表者</span><span class="grant-summary-text"><span class="grant-kind">特別研究員奨励費（DC2）</span><span class="grant-years">2024〜2025年度</span></span></summary>

- **課題名**：機械学習システムの運用時における自動的な品質保証技術の確立
- **研究期間**：2024年4月〜2026年3月
- **配分総額**：150万円（直接経費：150万円、間接経費：0円）
- **課題番号**：[24KJ1784](https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-24KJ1784/)

</details>

<h1 id="民間助成">民間助成</h1>

<details class="grant-details" markdown="1">
<summary><span class="grant-summary-text"><span class="grant-kind">電気通信普及財団 海外渡航旅費援助</span><span class="grant-years">2026年度</span></span></summary>

- **助成機関**：公益財団法人電気通信普及財団
- **助成目的**：ISSRE’26（キプロス開催）への参加
- **助成時期**：2026年8月
- **助成額**：29万円

</details>

<h1 id="その他の研究助成・支援">学内の研究助成・支援</h1>

<details class="grant-details" markdown="1">
<summary><span class="grant-summary-text"><span class="grant-kind">大阪大学 情報科学研究科スタートアッププログラム</span><span class="grant-years">2025〜2026年度</span></span></summary>

- **課題名**：LLM生成コードの変更差分に着目した検証資源の効率化
- **研究代表者**：石本優太
- **分担者**：Olivier Nourry
- **支援期間**：2025年11月〜2026年9月
- **支援総額**：100万円

</details>

<details class="grant-details" markdown="1">
<summary><span class="grant-summary-text"><span class="grant-kind">九州大学 先導的人材育成フェローシップ事業</span><span class="grant-years">2023年度</span></span></summary>

- **分野**：情報・AI分野
- **支援期間**：2023年4月〜2024年3月
- **研究費**：50万円

</details>

<details class="grant-details" markdown="1">
<summary><span class="grant-summary-text"><span class="grant-kind">日本学生支援機構 第一種奨学金返還免除</span><span class="grant-years">2023年度</span></span></summary>

- **制度**：特に優れた業績による返還免除
- **免除区分**：半額免除
- **時期**：2023年7月

</details>

</section>

<section class="publication-panel" id="publication-panel-talks" markdown="1">

<span class="publication-anchor" id="招待講演" aria-hidden="true"></span>
{: .publication-anchor }

1. <strong><u>石本 優太</u></strong>, "Debugging AI-enabled and Quantum Software Systems," 博士論文速報, 第224回ソフトウェア工学研究発表会, 2026年11月.
1. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Lei Ma, Naoyasu Ubayashi, Yasutaka Kamei, "Repairs and Breaks Prediction for Deep Neural Networks," トップコンファレンスセッション, ソフトウェアエンジニアリングシンポジウム2026 (SES2026), 2026年9月.
1. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Lei Ma, Naoyasu Ubayashi, Yasutaka Kamei, "Repairs and Breaks Prediction for Deep Neural Networks," 招待講演, 第25回情報科学技術フォーラム (FIT2026), 2026年9月.
1. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Lei Ma, Naoyasu Ubayashi, Yasutaka Kamei, "Repairs and Breaks Prediction for Deep Neural Networks," トップカンファレンス・トップ論文誌特別講演, 日本ソフトウェア科学会第42回大会 (JSSST2025), 2025年9月.
1. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Naoyasu Ubayashi, Yasutaka Kamei, "PAFL: Probabilistic Automaton-based Fault Localization for Recurrent Neural Networks," トップカンファレンス・トップ論文誌特別講演, 日本ソフトウェア科学会第40回大会 (JSSST2023), 2023年9月.
1. <strong><u>Yuta Ishimoto</u></strong>, Masanari Kondo, Naoyasu Ubayashi, Yasutaka Kamei, "PAFL: Probabilistic Automaton-based Fault Localization for Recurrent Neural Networks," 招待講演, ソフトウェアエンジニアリングシンポジウム2023 (SES2023), 2023年8月.

</section>

<section class="publication-panel" id="publication-panel-other" markdown="1">

<span class="publication-anchor" id="その他" aria-hidden="true"></span>
{: .publication-anchor }

1. 大阪大学大学院情報科学研究科ランチセミナー #250 「AIソフトウェアと量子ソフトウェアのデバッグ」登壇, 2026年10月7日.
2. [スキルアップAIキャンプ (AIソフトウェアの品質保証に関する動向 その2)](https://www.skillupai.com/skillupai-camp/240821/) 登壇, 2024年8月.
3. [スキルアップAIキャンプ (AIソフトウェアの品質保証に関する動向)](https://www.skillupai.com/skillupai-camp/240508/) 登壇, 2024年5月.
4. [8大学共同開催「情報学 for all by all」](https://www.i.u-tokyo.ac.jp/events/joho-for-all2024/) 登壇, 2024年3月.
5. <strong><u>石本 優太</u></strong>, 近藤 将成, 亀井 靖高, 鵜林 尚靖, "AI の品質保証：5. ニューラルネットワークモデルのバグ限局・自動修正技術," 情報処理, 63(11), e28-e33, 2022年10月. (情報処理学会誌 特集記事)

</section>

</div>
