// リンクの標準動作を保ち，図ごとにツールチップを管理する．
export function initCareerChart(figure, { margin = 12, gap = 10 } = {}) {
  const view = figure.ownerDocument.defaultView;
  const controller = new view.AbortController();
  const { signal } = controller;
  const on = (type, listener) => figure.addEventListener(type, listener, { signal });
  let active = null;
  const tooltips = new Map(Array.from(figure.querySelectorAll('[role="tooltip"]'), (node) => [node.id, node]));
  const tooltip = (point) => tooltips.get(point.getAttribute("aria-describedby"));
  function hide() {
    if (active) tooltip(active).hidden = true;
    active = null;
  }
  function place() {
    if (!active) return;
    const detail = tooltip(active);
    const anchor = active.getBoundingClientRect();
    const box = detail.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchor.left + anchor.width / 2 - box.width / 2, view.innerWidth - box.width - margin));
    const above = anchor.top - box.height - gap;
    const top = above >= margin ? above : Math.min(anchor.bottom + gap, view.innerHeight - box.height - margin);
    detail.style.left = `${left}px`;
    detail.style.top = `${Math.max(margin, top)}px`;
  }
  function show(point) {
    if (!point || !figure.contains(point)) return;
    hide();
    active = point;
    tooltip(point).hidden = false;
    place();
  }
  on("pointerover", (event) => show(event.target.closest("[data-chart-point]")));
  on("pointerout", (event) => {
    if (active && !active.contains(event.relatedTarget) && active !== figure.ownerDocument.activeElement) hide();
  });
  on("focusin", (event) => {
    const point = event.target.closest("[data-chart-point]");
    if (point?.matches(":focus-visible")) {
      // 期間線が表示幅を超える場合も，中央のラベルを読める位置まで移動する．
      const target = point.querySelector(".river-grant-label, .river-career-label") ?? point;
      target.scrollIntoView({ container: "nearest", block: "nearest", inline: "nearest" });
    }
    show(point);
  });
  on("click", (event) => {
    const point = event.target.closest("[data-chart-point]");
    if (point?.tagName === "BUTTON") {
      point.focus({ preventScroll: true });
      show(point);
    }
  });
  on("focusout", hide);
  // ホバーだけで開いたときは，図の外にキーボードフォーカスがある．
  view.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") hide();
    },
    { signal }
  );
  view.addEventListener("resize", place, { signal });
  view.addEventListener("scroll", place, { capture: true, passive: true, signal });
  return () => {
    hide();
    controller.abort();
  };
}
