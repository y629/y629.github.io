import { escape, star } from "./html.js";

export function legend({ chart, labels, nextId, colors, hasAuthors }) {
  if (!chart.total && !chart.awards.length && !labels.yearNote) return "";
  function entry(symbol, label, counts, attributes = "") {
    const id = nextId();
    return `<li${attributes}><button class="river-medium-label river-legend-trigger" type="button" data-chart-point aria-describedby="${id}">${symbol}${label}</button>
      <span class="river-tooltip river-legend-tooltip" id="${id}" role="tooltip" hidden>${counts}</span></li>`;
  }
  const bar = '<i class="river-key bar" aria-hidden="true"></i>';
  const categories = chart.rows
    .map((row) => {
      const counts = row.totalOnly
        ? `<b data-chart-total="${row.total}">${row.total}</b>`
        : `<span class="river-counts"><span data-chart-author-count="first" data-count="${row.primary}">${labels.firstShort} <b>${row.primary}</b></span><span data-chart-author-count="other" data-count="${row.other}">${labels.otherShort} <b>${row.other}</b></span></span>`;
      return entry(
        bar,
        `<span>${escape(row.label)}</span><b class="key-count">${row.total}</b>`,
        counts,
        ` data-chart-category="${escape(row.id)}" ${colors(row.id)}`
      );
    })
    .join("");
  const awardKeys =
    '<i class="river-key awarded" aria-hidden="true"></i>' + (chart.eventRows ? `<i class="river-key star" aria-hidden="true">${star}</i>` : "");
  const authorKeys = hasAuthors
    ? entry(bar, labels.dark, `<b data-chart-author-total="first">${chart.primary}</b>`) +
      entry('<i class="river-key bar is-other" aria-hidden="true"></i>', labels.light, `<b data-chart-author-total="other">${chart.other}</b>`)
    : "";
  return `<div class="river-legend">
    <ul class="river-media-legend">${categories}</ul>
    <div class="river-legend-secondary">
      <ul class="river-symbol-legend">
        <li class="author-note">${labels.peerReviewed}</li>
        ${authorKeys}
        <li class="prize-key"><span aria-hidden="true">★</span>${labels.awardKey}</li>
        <li class="chart-hint">${labels.hint}</li>
        ${chart.awards.length ? entry(awardKeys, labels.awards, `<b>${chart.awards.length}</b>`) : ""}
      </ul>
      ${labels.yearNote ? `<p class="river-fiscal-note">${labels.yearNote}</p>` : ""}
    </div>
  </div>`;
}
