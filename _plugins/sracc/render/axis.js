import { escape } from "./html.js";

export function yearRow({ chart, labels, nextId, hasAuthors }) {
  const showTotals = chart.rows.some((row) => row.authorship === false) || !chart.rows.length;
  const headings =
    (hasAuthors ? `<th scope="col">${labels.firstShort}</th><th scope="col">${labels.otherShort}</th>` : "") +
    (showTotals ? `<th scope="col">${labels.countScale}</th>` : "");
  const cells = chart.years
    .map((year, index) => {
      if (!chart.rows.length && !chart.awards.length) return `<span>${year}</span>`;
      const id = nextId();
      let counts = chart.rows
        .map((row) => {
          const annual = row.columns[index];
          const roles =
            row.authorship !== false
              ? `<td data-chart-year-role="first">${annual.primary}</td><td data-chart-year-role="other">${annual.other}</td>`
              : hasAuthors
                ? '<td colspan="2">–</td>'
                : "";
          const total = showTotals ? `<td data-chart-year-role="total">${annual.items.length}</td>` : "";
          return `<tr data-chart-year-kind="${escape(row.id)}"><th scope="row">${escape(row.label)}</th>${roles}${total}</tr>`;
        })
        .join("");
      if (showTotals && chart.awards.length) {
        const roles = hasAuthors ? '<td colspan="2">–</td>' : "";
        counts += `<tr><th scope="row">${labels.awards}</th>${roles}<td>${chart.awardColumns[index].items.length}</td></tr>`;
      }
      return `<div>
      <button type="button" class="river-legend-trigger river-year-trigger" data-chart-point data-chart-year-trigger="${year}" aria-label="${year} · ${labels.details}" aria-describedby="${id}">${year}</button>
      <div class="river-tooltip river-legend-tooltip river-annual-tooltip" role="tooltip" id="${id}" data-chart-year-summary="${year}" hidden>
        <table><caption>${year}</caption>
          <thead><tr><th scope="col">${labels.kind}</th>${headings}</tr></thead>
          <tbody>${counts}</tbody>
        </table>
      </div>
    </div>`;
    })
    .join("");
  return `<div class="river-year-row"><span></span><div class="river-year-cells">${cells}</div></div>`;
}
