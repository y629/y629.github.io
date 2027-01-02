import defaults from "../locales/en.js";
import { yearRow } from "./axis.js";
import { colorStyle, escape, href } from "./html.js";
import { legend } from "./legend.js";
import { periods } from "./periods.js";
import { outputs } from "./publications.js";
import { table } from "./table.js";

function geometry({ years, layout }) {
  const variables = {
    yearWidth: "--sracc-year-min-width",
    barHeight: "--sracc-bar-first-height",
    barPitch: "--sracc-bar-first-pitch",
    otherBarHeight: "--sracc-bar-other-height",
    otherBarPitch: "--sracc-bar-other-pitch",
  };
  const styles = [`--_sracc-year-count:${years.length}`];
  for (const [key, value] of Object.entries(layout)) {
    if (!Object.hasOwn(variables, key) || !Number.isFinite(value) || value <= 0) throw new Error(`Invalid layout option: ${key}`);
    styles.push(`${variables[key]}:${value}px`);
  }
  if (layout.barPitch < layout.barHeight || layout.otherBarPitch < layout.otherBarHeight) throw new Error("Bar pitch is smaller than bar height");
  return styles.join(";");
}

function creditLine(credit) {
  if (!credit) return "";
  const links = credit.links.map((link) => `<a href="${href(link.href)}">${escape(link.text)}</a>`).join(" · ");
  return `<small class="river-credit">${escape(credit.text)} ${links}</small>`;
}

export function renderChart(chart, { labels = {}, idPrefix = "chart", credit } = {}) {
  if (!/^[a-zA-Z][\w-]*$/.test(idPrefix)) throw new Error("Invalid chart ID prefix");
  const raw = { ...defaults, ...labels };
  const escaped = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, escape(value)]));
  const palette = new Map(
    chart.rows.map((row, index) => [
      row.id,
      `data-medium="${escape(row.id)}" data-palette="${index % 6}"${colorStyle("--sracc-category-color", row.color)}`,
    ])
  );
  let sequence = 0;
  const ctx = {
    chart,
    raw,
    labels: escaped,
    nextId: () => `${idPrefix}-detail-${++sequence}`,
    colors: (kind) => palette.get(kind),
    hasAuthors: chart.rows.some((row) => row.authorship !== false),
  };
  return `<figure class="river-figure" aria-label="${escaped.label}" data-career-chart${colorStyle("--sracc-award-star-fill", chart.awardColor)}>
    ${legend(ctx)}
    <div class="river-scroll" tabindex="0" aria-label="${escaped.label}">
      <div class="river-chart" style="${geometry(chart)}">
        <div class="river-plot">
          <div class="river-background" aria-hidden="true">${"<span></span>".repeat(chart.years.length)}</div>
          ${yearRow(ctx)}
          ${outputs(ctx)}
          ${periods(ctx, false)}
          ${periods(ctx, true)}
          ${(chart.periodGroups ?? []).map((group) => periods(ctx, false, group)).join("")}
        </div>
      </div>
    </div>
    ${credit ? `<figcaption>${creditLine(credit)}</figcaption>` : ""}
  </figure>
  <div class="timeline-detail">${table(ctx)}</div>`;
}
