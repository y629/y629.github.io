# 出典とライセンス

## SRACC

`sracc-taishi` は，松田裕貴さんの [SuccessRiver AcademicCareerChart (SRACC) 2.1.2](https://github.com/yukimatJP/SuccessRiverAcademicCareerChartJS/tree/27a6e34d093fa843e3137f7a0cbea0847e5b8512) に着想を得た独自の実装です．
参考にした SRACC 2.1.2 は [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) で配布されています．

この実装では，業績を年度ごとに積み上げた棒として静的 HTML に出力し，受賞と業績を ID で結び付けています．
研究費と経歴には共通の規則で期間線を配置し，表示言語や配色を図ごとに変更できるようにしました．

## 星のアイコン

受賞の星には [Font Awesome Free 7.3.1 の Star（Solid）](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/solid/star.svg) (© 2026 Fonticons, Inc.) を使用しています．
[Font Awesome Free のライセンス](https://fontawesome.com/license/free)により，この SVG には [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) が適用されます．
標準の CSS は [jsDelivr から配信される SVG](https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/svgs/solid/star.svg) をそのままマスク画像として読み込みます．
