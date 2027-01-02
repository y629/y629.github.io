export function escape(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export function href(value) {
  if (typeof value !== "string" || !["https:", "http:"].includes(new URL(value, "https://example.org/").protocol))
    throw new Error("Invalid chart URL");
  return escape(value);
}

export function colorStyle(variable, color) {
  if (color === undefined) return "";
  if (typeof color !== "string" || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color)) throw new Error("Invalid chart color");
  return ` style="${variable}:${color}"`;
}

export const star = '<span class="river-award-ribbon" aria-hidden="true"></span><span class="river-star-symbol" aria-hidden="true"></span>';

// 呼び出し側で組み立てたマークアップ以外の表示文字列はエスケープする．
export function point(ctx, item, { classes, attributes, label, body = "", title, lines }) {
  const id = ctx.nextId();
  const tag = item.journalFirst ? "span" : item.href ? "a" : "button";
  const link = item.journalFirst ? 'role="group" tabindex="0"' : item.href ? `href="${href(item.href)}"` : 'type="button"';
  const details = lines
    .filter(Boolean)
    .map((line) => `<span>${escape(line)}</span>`)
    .join("");
  return `<${tag} class="river-point ${classes}" data-chart-point ${attributes} ${link} aria-label="${escape(label)}" aria-describedby="${id}">
    ${body}<span class="river-tooltip" role="tooltip" id="${id}" hidden><strong>${escape(title)}</strong>
    ${item.role ? `<span class="author-position">${escape(item.role)}</span>` : ""}
    ${details}
    ${(item.prizes || []).map((text) => `<span class="award-name">${escape(text)}</span>`).join("")}</span>
  </${tag}>`;
}
