document.querySelectorAll("[data-publication-tabs]").forEach((container) => {
  const tabList = container.querySelector(".publication-tab-list");
  if (!tabList) return;
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  // Leave all content readable if the page's tab markup is incomplete.
  if (!tabs.length || panels.some((panel) => !panel || !container.contains(panel))) return;

  const timeline = container.querySelector("#timeline");
  const timelineScroll = timeline?.querySelector(".river-scroll");
  const languageSwitch = document.querySelector("nav a[data-language-switch]");
  const languagePath = languageSwitch?.getAttribute("href");

  for (const link of timeline?.querySelectorAll('a[href^="#"]') ?? []) {
    const target = document.getElementById(link.hash.slice(1));
    if (target && container.contains(target)) target.classList.add("timeline-target");
  }

  const activateTab = (index, focus = false) => {
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });

    if (timeline) {
      const showingTimeline = panels[index].contains(timeline);
      if (languagePath) languageSwitch.setAttribute("href", languagePath + (showingTimeline ? "#timeline" : ""));
      if (showingTimeline && timelineScroll) {
        // Start at the latest year when the full chart doesn't fit.
        requestAnimationFrame(() => {
          timelineScroll.scrollLeft = timelineScroll.scrollWidth;
        });
      }
    }
    if (focus) tabs[index].focus();
  };

  const selectTab = (index, focus = false) => {
    activateTab(index, focus);
    if (!timeline) return;
    // Chart links create normal history entries so Back returns to the chart.
    const hash = panels[index].contains(timeline) ? "#timeline" : "#" + panels[index].id;
    if (location.hash !== hash) history.replaceState(history.state, "", hash);
  };

  tabs.forEach((tab, index) => {
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener("click", () => selectTab(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      switch (event.key) {
        case "ArrowLeft":
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case "ArrowRight":
          nextIndex = (index + 1) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      selectTab(nextIndex, true);
    });
  });

  const revealAnchor = () => {
    let targetId;
    try {
      targetId = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!targetId) return;

    const target = document.getElementById(targetId);
    const index = panels.findIndex((panel) => target && panel.contains(target));
    if (index === -1) return;

    activateTab(index);
    if (target.matches("details.timeline-target")) target.open = true;
    if (target.matches(".timeline-target") && target.closest(".bibliography")) {
      // bibsearch clears the text search on hashchange, but keeps chip filters.
      panels[index].querySelectorAll(".bib-filter-chip.active").forEach((chip) => chip.click());
    }
    requestAnimationFrame(() => {
      if (target === timeline) window.scrollTo({ top: 0, behavior: "instant" });
      else target.scrollIntoView();
    });
  };

  activateTab(0);
  tabList.hidden = false;
  revealAnchor();
  window.addEventListener("hashchange", revealAnchor);
});
