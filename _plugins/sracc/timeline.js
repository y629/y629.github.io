import { readFileSync } from "node:fs";
import { buildChart } from "./chart/build.js";
import { renderChart } from "./render/index.js";
import { sigEditions } from "./sig-editions.js";
import ja from "./locales/ja.js";
import en from "./locales/en.js";

const data = JSON.parse(readFileSync(0, "utf8"));
const lang = process.argv[2];
const t = (j, e) => (lang === "ja" ? j : e);
const local = (value) => value?.[lang] ?? value;
const firstYear = 2021;
const categories = [
  ["conference", t("国際会議・WS", "Conference / workshop"), true],
  ["journal", t("論文誌", "Journal"), true],
  ["preprint", t("プレプリント", "Preprint"), false],
  ["talk", t("口頭・ポスター発表", "Presentations"), false],
  ["invited", t("招待講演", "Invited talks"), false],
].map(([id, label, authorship]) => ({ id, label, authorship, totalOnly: !authorship }));

const records = new Map(data.publications.map((p) => [p.id, p]));
const editions = sigEditions(
  data.publications
    .filter((p) => ["SIGSS", "SIGSE"].includes(p.abbr))
    .map((p) => ({ id: p.id, sig: p.abbr, event: p.venue.ja ?? p.venue, date: p.date }))
);

function output(p) {
  const year = Number(p.date.slice(0, 4));
  const paper = p.journalFirst ? records.get(p.journalFirst) : p;
  if (p.journalFirst && paper?.kind !== "journal") throw new Error("Invalid Journal First reference " + p.id);
  const { position, authors } = paper;
  const firstAuthor = position === 1;
  let role;
  if (categories.find((c) => c.id === p.kind)?.authorship) {
    if (!(position >= 1 && position <= authors)) throw new Error("Missing author position for " + p.id);
    role = t(
      (firstAuthor ? "筆頭著者" : "共著者") + "（" + authors + "人中" + position + "番目）",
      (firstAuthor ? "First author" : "Co-author") + " (" + position + " of " + authors + ")"
    );
  }
  const venue = p.journalFirst
    ? "Journal First · " + p.abbr + " " + year + " · " + t("掲載誌 ", "Journal ") + paper.abbr
    : p.date + " · " + local(p.venue);
  const target = p.target ?? "rp-" + p.id.split(":")[1];
  return {
    id: p.id,
    kind: p.kind,
    year,
    firstAuthor,
    title: local(paper.title),
    venue,
    short: p.abbr,
    edition: editions.get(p.id),
    role,
    prizes: (p.prizes ?? []).map(local),
    journalFirst: !!p.journalFirst,
    href: p.journalFirst ? undefined : "#" + target,
  };
}

function periods(items) {
  return items
    .filter((item) => item.current || Number((item.endDate || item.startDate).slice(0, 4)) >= firstYear)
    .map((item) => {
      const clipped = Number(item.startDate.slice(0, 4)) < firstYear;
      return {
        ...item,
        label: local(item.label),
        title: local(item.title),
        shortLabel: local(item.shortLabel),
        roleLabel: local(item.roleLabel),
        href: item.target ? "#" + item.target : undefined,
        startDate: clipped ? firstYear + "-01" : item.startDate,
        actualStart: item.startDate,
        clippedLabel: clipped ? local(item.clippedLabel) || local(item.shortLabel) : undefined,
      };
    });
}

const publications = data.publications.map(output).filter((p) => p.year >= firstYear);
const chart = buildChart({
  publications,
  categories,
  startMonth: 1,
  lastYear: Math.max(Number(data.asOf.slice(0, 4)), ...publications.map((p) => p.year)),
  periodGroups: [
    { id: "project", label: t("研究助成", "Funding"), items: periods(data.project) },
    { id: "career", label: t("学歴・経歴", "Career"), items: periods(data.career) },
  ],
});
const labels = {
  ...t(ja, en),
  outputs: t("論文・発表", "Outputs"),
  details: t("年別の件数を見る", "Annual counts"),
  firstShort: t("筆頭著者", "First author"),
  otherShort: t("共著", "Co-author"),
  publicationYear: t("発表年", "Year"),
  peerReviewed: t("査読論文", "Peer-reviewed papers"),
  dark: t("筆頭著者（濃色）", "First author (dark)"),
  light: t("共著（淡色）", "Co-author (light)"),
  awardKey: t("受賞", "Award"),
  hint: t("項目にカーソルを合わせると詳細が表示されます", "Hover or focus for details"),
};
process.stdout.write(renderChart(chart, { labels, idPrefix: "research" }));
