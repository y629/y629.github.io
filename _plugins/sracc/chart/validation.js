export function validYear(year) {
  return Number.isInteger(year) && year >= 1 && year <= 9999;
}

export function checkStartMonth(month) {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new Error("Invalid startMonth");
}

export function checkIds(items, type) {
  const ids = new Set();
  for (const { id } of items) {
    if (typeof id !== "string" || !id.trim() || ids.has(id)) throw new Error(`Missing or duplicate ${type} ID`);
    ids.add(id);
  }
}
