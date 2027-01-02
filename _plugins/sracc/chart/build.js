import { chronological, periods, placePeriods } from "./periods.js";
import { annualScale, authorCounts, collectPublications, publicationColumns, publicationRows } from "./publications.js";
import { checkIds, checkStartMonth, validYear } from "./validation.js";

export function buildChart({
  publications = [],
  awards = [],
  funding = [],
  career = [],
  categories,
  periodGroups = [],
  awardColor,
  startMonth = 1,
  lastYear,
  layout = {},
}) {
  checkStartMonth(startMonth);
  const now = new Date();
  lastYear ??= now.getUTCFullYear() - (now.getUTCMonth() + 1 < startMonth ? 1 : 0);
  if (!validYear(lastYear)) throw new Error("Invalid lastYear");
  checkIds(publications, "publication");
  checkIds(awards, "award");
  checkIds(periodGroups, "period group");

  const { visible, recognitions } = collectPublications(publications, awards, categories, startMonth, lastYear);
  const grants = periods(funding, "Funding", startMonth, lastYear);
  const positions = periods(career, "Career", startMonth, lastYear).sort(chronological);
  const tracks = periodGroups
    .map(({ id, label = id, color, items }) => ({
      id,
      label,
      color,
      items: periods(items, id, startMonth, lastYear).sort(chronological),
    }))
    .filter((group) => group.items.length);

  const eventYears = [
    ...visible.map((item) => item.fiscalYear),
    ...recognitions.map((item) => item.fiscalYear),
    ...grants.map((item) => Math.floor(item.start)),
    ...positions.map((item) => Math.floor(item.start)),
    ...tracks.flatMap((group) => group.items.map((item) => Math.floor(item.start))),
  ];
  if (!eventYears.length) throw new Error("No chart records");
  const firstYear = Math.min(...eventYears);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);

  const rows = publicationRows(visible, categories, years);
  const columns = publicationColumns(rows, years);
  const awardColumns = years.map((year) => ({ year, items: recognitions.filter((item) => item.fiscalYear === year) }));
  const eventColumns = awardColumns.map((column) => ({ year: column.year, items: column.items.filter((item) => item.representation === "star") }));

  return {
    firstYear,
    lastYear,
    years,
    rows,
    columns,
    layout,
    maxStack: Math.max(...columns.map((column) => column.stackSize)),
    awards: recognitions,
    awardColor,
    awardColumns,
    annualCountScale: annualScale(rows, awardColumns),
    eventColumns,
    eventRows: Math.max(...eventColumns.map((column) => column.items.length)),
    career: { items: positions, laneCount: placePeriods(positions, firstYear, lastYear) },
    funding: grants,
    fundingLaneCount: placePeriods(grants, firstYear, lastYear),
    periodGroups: tracks.map((group) => ({ ...group, laneCount: placePeriods(group.items, firstYear, lastYear) })),
    ...authorCounts(visible),
    total: visible.length,
  };
}
