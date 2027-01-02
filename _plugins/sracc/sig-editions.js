// IPSJ SIGSE names each meeting by number. IEICE SIGSS uses its year and month,
// and the "no." in its technical reports is the issue number, not a meeting.
export function sigEditions(talks) {
  const groups = new Map();
  for (const talk of talks) {
    const { sig, event, date, id } = talk;
    const number = event.normalize("NFKC").match(/第\s*(\d+)\s*回\s*ソフトウェア(?:工学|サイエンス)/)?.[1];
    const edition = number || (sig === "SIGSS" && date?.match(/^\d{4}-\d{2}/)?.[0]);
    if (!edition) throw new Error(`Missing meeting for ${sig} (${id})`);
    const key = sig + " " + edition;
    if (!groups.has(key)) groups.set(key, { edition, items: [] });
    groups.get(key).items.push(talk);
  }
  const result = new Map();
  for (const { edition, items } of groups.values()) {
    items.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
    items.forEach(({ id }, i) => result.set(id, edition + (items.length > 1 ? String.fromCharCode(97 + i) : "")));
  }
  return result;
}
