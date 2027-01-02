import { checkStartMonth, validYear } from "./validation.js";

// 終了月を含める場合は，年をまたぐときも翌月の開始位置を返す．
export function monthPosition(date, inclusiveEnd = false, startMonth = 1) {
  checkStartMonth(startMonth);
  const match = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(date || "");
  if (!match || !validYear(Number(match[1])) || Number(match[2]) < 1 || Number(match[2]) > 12) {
    throw new Error(`Expected a recorded month: ${date}`);
  }
  return Number(match[1]) + (Number(match[2]) - startMonth + Number(inclusiveEnd)) / 12;
}

export function publicationYear(record, startMonth = 1) {
  checkStartMonth(startMonth);
  if (!validYear(record.year)) throw new Error(`Invalid publication year: ${record.id}`);
  if (record.date) return Math.floor(monthPosition(record.date, false, startMonth));
  if (record.month == null) return record.year;
  if (!Number.isInteger(record.month) || record.month < 1 || record.month > 12) throw new Error(`Invalid publication month: ${record.id}`);
  return record.year - (record.month < startMonth ? 1 : 0);
}
