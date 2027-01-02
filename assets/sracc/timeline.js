import { initCareerChart } from "./browser.js";

for (const figure of document.querySelectorAll("#timeline [data-career-chart]")) {
  initCareerChart(figure);
  // A mouse click should not pin a Journal First tooltip. Tab focus still shows it.
  for (const item of figure.querySelectorAll(".journal-first")) {
    item.addEventListener("mousedown", (event) => event.preventDefault());
  }
}
