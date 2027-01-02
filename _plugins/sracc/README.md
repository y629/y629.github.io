# 研究活動の年表

日英の業績ページは Jekyll のビルド中に Node.js で年表を生成します。
追加の npm パッケージや、ビルド時の researchmap への接続は不要です。

## 更新方法

1. `_data/research_timeline.yml` に公開する情報を追加し、`asOf` を更新します。
   researchmap のエクスポート原本はリポジトリに置かず、公開対象の項目だけを転記します。
   文字列は日英共通で、訳し分ける場合は `ja` と `en` を指定できます。
2. 論文の `target` は `_bibliography/papers.bib` のキーです。著者順の `position` は 1 始まりで、`authors` は著者総数です。
   Journal First は `journalFirst` に元論文の年表 ID を指定すると、著者順を引き継ぎます。
3. 研究会発表のリンク先は `_includes/publication_sections_ja.md` の `{: #rp-番号}` です。
   SIGSE は会議名から開催回を取得し、通し番号のない SIGSS は開催年月で区別します。
   同じ研究会の同一回に複数の発表がある場合は自動で枝番が付きます。
4. 研究助成の `target` は同じ Markdown ファイルの `details` の ID です。
   学歴・経歴と助成の実際の開始日は、2021 年より前でもそのまま記載します。
5. `bundle exec jekyll build` と `python3 _scripts/check_publication_search.py` を実行し、
   `/ja/publications/#timeline` と `/publications/#timeline` を確認します。

## 出典

`chart`、`render`、`locales` と `assets/sracc` は [sracc-taishi 0.1.0](https://github.com/taishi-n/sracc-taishi)
（© 2026 taishi-n、[CC BY-NC 4.0](../../assets/sracc/LICENSE.md)）を基にしています。
このサイト向けに年表の期間、凡例、受賞表示、リンク、配色とモバイル表示を調整しました。
元のライセンスと出典は [NOTICE.md](../../assets/sracc/NOTICE.md) も参照してください。
