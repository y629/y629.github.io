import { monthPosition, publicationYear } from "./calendar.js";
import { checkIds, validYear } from "./validation.js";

export function collectPublications(publications, awards, categories, startMonth, lastYear) {
  const neutral = new Set(categories?.filter((c) => c.authorship === false).map((c) => c.id));
  const visible = publications
    .map((item) => {
      const isNeutral = neutral.has(item.kind);
      if (!item.title || !item.kind || (!isNeutral && typeof item.firstAuthor !== "boolean"))
        throw new Error(`Incomplete chart publication: ${item.id}`);
      return { ...item, firstAuthor: isNeutral ? null : item.firstAuthor, fiscalYear: publicationYear(item, startMonth), awards: [] };
    })
    .filter((item) => item.fiscalYear <= lastYear);
  const byId = new Map(visible.map((item) => [item.id, item]));
  const recognitions = awards
    .map((item) => {
      if (!item.title || typeof item.date !== "string") throw new Error(`Incomplete award: ${item.id}`);
      const year = Number(item.date.slice(0, 4));
      const fiscalYear = /^\d{4}$/.test(item.date) && validYear(year) ? year : Math.floor(monthPosition(item.date, false, startMonth));
      return { ...item, year, fiscalYear, representation: byId.has(item.publicationId) ? "badge" : "star" };
    })
    .filter((item) => item.fiscalYear <= lastYear);
  for (const award of recognitions) byId.get(award.publicationId)?.awards.push(award);
  return { visible, recognitions };
}

export function authorCounts(items) {
  return {
    primary: items.filter((item) => item.firstAuthor === true).length,
    other: items.filter((item) => item.firstAuthor === false).length,
  };
}

export function publicationRows(publications, categories, years) {
  const kinds = new Set(publications.map((item) => item.kind));
  const order = categories ?? Array.from(kinds, (id) => ({ id }));
  checkIds(order, "category");
  for (const kind of kinds) {
    if (!order.some((c) => c.id === kind)) throw new Error(`Unknown publication category: ${kind}`);
  }
  return order
    .filter((category) => kinds.has(category.id))
    .map(({ id, label = id, color, authorship = true, totalOnly = false }) => {
      const items = publications.filter((item) => item.kind === id);
      const columns = years.map((year) => {
        const annual = items
          .filter((item) => item.fiscalYear === year)
          .sort((a, b) => Number(b.firstAuthor) - Number(a.firstAuthor) || a.id.localeCompare(b.id));
        return { year, ...authorCounts(annual), items: annual };
      });
      return { id, label, color, authorship, totalOnly: totalOnly || !authorship, total: items.length, ...authorCounts(items), columns };
    });
}

export function publicationColumns(rows, years) {
  return years.map((year, index) => {
    const groups = [true, false, null].flatMap((firstAuthor) =>
      rows
        .map((row) => ({
          kind: row.id,
          label: row.label,
          firstAuthor,
          items: row.columns[index].items.filter((item) => item.firstAuthor === firstAuthor),
        }))
        .filter((group) => group.items.length)
    );
    const items = groups.flatMap((group) => group.items);
    return { year, groups, items, stackSize: items.length };
  });
}

export function annualScale(rows, awardColumns) {
  const max = Math.max(
    0,
    ...rows.flatMap((row) => row.columns.flatMap((column) => (row.totalOnly ? [column.items.length] : [column.primary, column.other]))),
    ...awardColumns.map((column) => column.items.length)
  );
  const intensity = Array.from({ length: max + 1 }, (_, count) => (max ? Number((count / max).toFixed(6)) : 0));
  return { max, intensity };
}
