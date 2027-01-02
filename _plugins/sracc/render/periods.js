import { colorStyle, escape, point } from "./html.js";

function period(ctx, item, career, custom) {
  const end = item.current ? ctx.raw.present : item.endDate;
  const range = (item.actualStart || item.startDate) + (end ? `–${end}` : "");
  const description = career ? item.institution : item.title;
  const role = career ? "" : item.roleLabel;
  const width = item.widthPercent === null ? "" : `width:${item.widthPercent}%;`;
  const kind = career ? `data-career-kind="${escape(item.section ?? "")}" ` : "";
  const link = point(ctx, item, {
    classes: `river-grant ${career ? "river-career-period" : "river-grant-link"}${width ? "" : " unknown-end"}`,
    attributes: `${kind}${item.clippedLabel ? `data-short="${escape(item.clippedLabel)}" ` : ""}style="left:${item.leftPercent}%;${width}"`,
    label: [item.label, description, range, role].filter(Boolean).join(" · "),
    body: `<span class="river-${career ? "career" : "grant"}-label">${escape(item.shortLabel || item.label)}</span>`,
    title: item.label,
    lines: [description, career && item.area, range, role],
  });
  const identity = custom
    ? `data-period-id="${escape(item.id)}"`
    : career
      ? `data-chart-career-id="${escape(item.id)}" data-current="${item.current}"`
      : `data-chart-funding-id="${escape(item.id)}" data-role="${escape(item.role ?? "")}"`;
  const endDate = item.endDate ? ` data-end="${escape(item.endDate)}"` : "";
  return `<div class="river-grant-row${item.clippedLabel ? " clipped" : ""}${career ? " river-career-row" : ""}" ${identity} data-start="${escape(item.startDate)}"${endDate} data-lane="${item.lane}" style="--_sracc-period-row-index:${item.lane}">${link}</div>`;
}

export function periods(ctx, career, group) {
  const { chart, labels } = ctx;
  const items = group?.items ?? (career ? chart.career.items : chart.funding);
  if (!items.length) return "";
  const lanes = group?.laneCount ?? (career ? chart.career.laneCount : chart.fundingLaneCount);
  const attrs = group ? ` data-period-group="${escape(group.id)}"${colorStyle("--sracc-funding-color", group.color)}` : "";
  const heading = group ? escape(group.label) : career ? labels.career : labels.funding;
  return `<div class="river-${career ? "career" : "funding"}"${attrs}>
    <div class="river-section-label"><h3>${heading}</h3></div>
    <div class="${career ? "river-career-periods" : "river-grants"}" style="--_sracc-period-row-count:${lanes}">
      ${items.map((item) => period(ctx, item, career, group)).join("")}
    </div>
  </div>`;
}
