import { monthPosition } from "./calendar.js";
import { checkIds, validYear } from "./validation.js";

function periodBoundary(date, inclusiveEnd, startMonth) {
  // 年しか分からない記録は，開始月にかかわらずその年度の列を使う．
  if (/^\d{4}$/.test(date) && validYear(Number(date))) return Number(date) + Number(inclusiveEnd);
  return monthPosition(date, inclusiveEnd, startMonth);
}

export function periods(records, type, startMonth, lastYear) {
  checkIds(records, type);
  return records
    .map((item) => {
      const { id, startDate, endDate = null, current = false } = item;
      if (!item.label) throw new Error(`Missing ${type} label: ${id}`);
      if (typeof current !== "boolean" || (current && endDate)) throw new Error(`Invalid ${type} current status: ${id}`);
      const start = periodBoundary(startDate, false, startMonth);
      const end = endDate === null ? null : periodBoundary(endDate, true, startMonth);
      if (end !== null && end <= start) throw new Error(`${type} period ends before it starts: ${id}`);
      return { ...item, start, end, current, endDate };
    })
    .filter((item) => item.start < lastYear + 1);
}

export const chronological = (a, b) => a.start - b.start || a.id.localeCompare(b.id);

export function placePeriods(items, firstYear, lastYear) {
  const laneEnds = [];
  const percent = (duration) => Number(((100 * duration) / (lastYear - firstYear + 1)).toFixed(6));
  for (const item of [...items].sort(chronological)) {
    // 終了月が不明な場合は行を確保し，開始位置だけを表示する．
    const end = Math.min(item.end ?? lastYear + 1, lastYear + 1);
    item.leftPercent = percent(item.start - firstYear);
    item.widthPercent = item.end === null && !item.current ? null : percent(end - item.start);
    let lane = laneEnds.findIndex((value) => value <= item.start);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = end;
    item.lane = lane;
  }
  return laneEnds.length;
}
