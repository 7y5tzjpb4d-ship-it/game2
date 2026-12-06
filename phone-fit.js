// This mod: phone layout helpers. Only runs on phones (the same check as the viewport script in index.html).
// Tabs whose contents stick out past the screen edges are shrunk until they fit, so nothing is cut off; tabs that
// already fit (such as Antimatter Dimensions) keep the larger phone size.
(function() {
  if (Math.min(screen.width, screen.height) >= 760) return;
  document.documentElement.classList.add("is-phone");

  const TAB_CONTENT = ".tab-container > :not(.c-prestige-info-blocks):not(.information-header), .l-old-ui__page > *";

  // How far the visible contents of el reach past its left and right edges (in pixels)
  function overflowOf(el) {
    const box = el.getBoundingClientRect();
    let over = 0;
    for (const child of el.querySelectorAll("*")) {
      // Hover tooltips are hidden until hovered, so they do not count
      if (/tooltip/i.test(child.className)) continue;
      const r = child.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      over = Math.max(over, box.left - r.left, r.right - box.right);
    }
    return over;
  }

  function fitTabs() {
    for (const el of document.querySelectorAll(TAB_CONTENT)) {
      el.style.zoom = "";
      const width = el.getBoundingClientRect().width;
      const over = overflowOf(el);
      // Contents are centered, so they stick out by about the same amount on both sides
      if (width > 0 && over > 1) el.style.zoom = String(width / (width + 2 * over));
    }
  }

  // Check regularly (tab contents change as the game progresses) and right after any tap (e.g. switching tabs)
  setInterval(fitTabs, 500);
  document.addEventListener("click", () => setTimeout(fitTabs, 50), true);
  window.addEventListener("resize", fitTabs);
}());
