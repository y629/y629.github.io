import { escape } from "./html.js";

export function table({ chart, labels, hasAuthors }) {
  if (!chart.total && !chart.awards.length) return "";
  const scale = chart.annualCountScale;
  const cells = (counts) =>
    counts.map((n) => `<td data-chart-count="${n}" style="--_sracc-count-intensity:${scale.intensity[n]}">${n}</td>`).join("");
  const total = (attributes, label, columns) =>
    `<tr ${attributes}><th scope="row"${hasAuthors ? ' colspan="2"' : ""}>${label}</th>${cells(columns.map((c) => c.items.length))}</tr>`;
  const rows = chart.rows
    .map((row) => {
      const category = `data-chart-annual-category="${escape(row.id)}"`;
      if (row.totalOnly) return total(`${category} data-author-role="total"`, escape(row.label), row.columns);
      return `<tr ${category} data-author-role="first"><th scope="rowgroup" rowspan="2">${escape(row.label)}</th><th scope="row">${labels.firstAuthor}</th>${cells(row.columns.map((c) => c.primary))}</tr>
      <tr ${category} data-author-role="other"><th scope="row">${labels.otherShort}</th>${cells(row.columns.map((c) => c.other))}</tr>`;
    })
    .join("");
  return `<details class="river-notes"><summary>${labels.details}</summary>
    <div class="river-count-scale" data-chart-count-max="${scale.max}"><span>${labels.countScale}</span><span>0</span><i class="river-count-ramp" aria-hidden="true"></i><span>${scale.max}</span></div>
    <div class="river-table-wrap"><table>
      <thead><tr><th scope="col">${labels.kind}</th>${hasAuthors ? `<th scope="col">${labels.authorRole}</th>` : ""}${chart.years.map((year) => `<th scope="col">${year}</th>`).join("")}</tr></thead>
      <tbody>${rows}${chart.awards.length ? total("data-chart-annual-awards", labels.awards, chart.awardColumns) : ""}</tbody>
    </table></div>
  </details>`;
}
