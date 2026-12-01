document.querySelectorAll("[data-publication-tabs]").forEach((container) => {
  const tabList = container.querySelector(".publication-tab-list");
  if (!tabList) return;
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  // Leave all content readable if the page's tab markup is incomplete.
  if (!tabs.length || panels.some((panel) => !panel || !container.contains(panel))) return;

  const activateTab = (index, focus = false) => {
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });

    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, index) => {
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener("click", () => activateTab(index));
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
      activateTab(nextIndex, true);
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
    requestAnimationFrame(() => target.scrollIntoView());
  };

  activateTab(0);
  tabList.hidden = false;
  revealAnchor();
  window.addEventListener("hashchange", revealAnchor);
});
