import { escape, point, star } from "./html.js";

function publication(ctx, item, category) {
  const { raw } = ctx;
  const role = item.firstAuthor === null ? "" : ` · ${item.firstAuthor ? raw.firstAuthor : raw.otherShort}`;
  const style = item.firstAuthor === null ? "is-neutral" : item.firstAuthor ? "is-primary" : "is-other";
  const symbol = item.prizes.length ? '<span class="award-star" aria-hidden="true">★</span>' : "";
  const edition = item.edition ? `<span class="sig-edition"> ${escape(item.edition)}</span>` : "";
  const heading = item.journalFirst ? item.short + " · Journal First" : item.edition ? item.short + " " + item.edition : "";
  return point(ctx, item, {
    classes: `river-output-bar ${style}${item.journalFirst ? " journal-first" : ""}${item.edition ? " indexed-sig" : ""}`,
    body: `<span class="venue" aria-hidden="true">${symbol}${escape(item.short)}${item.journalFirst ? " (JF)" : ""}${edition}</span>`,
    attributes: `data-chart-publication-id="${escape(item.id)}"${authorAttribute(item.firstAuthor)} data-medium="${escape(item.kind)}"`,
    label: [heading, item.title, `${raw.publicationYear}: ${item.year}`, category + role, ...item.prizes].filter(Boolean).join(" · "),
    title: item.title,
    lines: [item.venue],
  });
}

function events(ctx) {
  const { chart, raw } = ctx;
  if (!chart.eventRows) return "";
  const columns = chart.eventColumns
    .map((column) => {
      const items = column.items
        .map((item) =>
          point(ctx, item, {
            classes: "river-star",
            attributes: `data-chart-award-id="${escape(item.id)}" data-attribution="${escape(item.attribution ?? "")}" data-award-year="${item.year}"`,
            label: `${item.title} · ${raw.awardYear}: ${item.year}`,
            body: star,
            title: item.title,
            lines: [`${raw.awardYear}: ${item.date}`, item.awarder, item.summary],
          })
        )
        .join("");
      return `<div class="river-event-column" data-chart-event-year="${column.year}">${items}</div>`;
    })
    .join("");
  return `<div class="river-event-columns" style="--_sracc-award-standalone-row-count:${chart.eventRows}">${columns}</div>`;
}

function authorAttribute(firstAuthor) {
  return firstAuthor === null ? "" : ` data-first-author="${firstAuthor}"`;
}

export function outputs(ctx) {
  const { chart, labels, colors } = ctx;
  if (!chart.total && !chart.awards.length) return "";
  const columns = chart.columns
    .map((column) => {
      const groups = column.groups
        .map((group) => {
          const bars = group.items.map((item) => publication(ctx, item, group.label)).join("");
          return `<div class="river-medium-stack" ${colors(group.kind)}${authorAttribute(group.firstAuthor)}>${bars}</div>`;
        })
        .join("");
      return `<div class="river-year-column" data-chart-year="${column.year}"><div class="river-stack">${groups}</div></div>`;
    })
    .join("");
  return `<div class="river-output">
    <div class="river-section-label"><h3>${labels.outputs}</h3></div>
    <div class="river-output-data"><div class="river-publication-columns">${columns}</div>${events(ctx)}</div>
  </div>`;
}
