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
    // Elements that clip or scroll their contents sideways (such as the sliding subtab buttons of the multiplier
    // breakdown): what is scrolled out of them is not sticking out, so only the element itself counts
    const clippers = [];
    for (const child of el.querySelectorAll("*")) {
      // Hover tooltips are hidden until hovered, so they do not count
      if (/tooltip/i.test(child.className)) continue;
      if (clippers.some(clipper => clipper.contains(child))) continue;
      if (getComputedStyle(child).overflowX !== "visible") clippers.push(child);
      const r = child.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      over = Math.max(over, box.left - r.left, r.right - box.right);
    }
    return over;
  }

  // The elements the page scrolls in (the game UI scrolls inside .c-game-ui)
  function scrollers() {
    return [document.scrollingElement, document.querySelector(".c-game-ui")].filter(Boolean);
  }

  // fresh: measure from the unshrunk size (after switching tabs or resizing). Otherwise only shrink further if
  // something sticks out: taking the zoom off and putting it back changes the page height for a moment, which made
  // iOS Safari jump to the bottom of long tabs (e.g. Time Studies) while scrolling.
  function fitTabs(fresh) {
    const saved = scrollers().map(el => [el, el.scrollTop]);
    for (const el of document.querySelectorAll(TAB_CONTENT)) {
      if (fresh) el.style.zoom = "";
      const current = Number(el.style.zoom) || 1;
      const width = el.getBoundingClientRect().width;
      const over = overflowOf(el);
      // Contents are centered, so they stick out by about the same amount on both sides
      if (width > 0 && over > 1) el.style.zoom = String(current * width / (width + 2 * over));
    }
    for (const [el, top] of saved) {
      if (el.scrollTop !== top) el.scrollTop = top;
    }
  }

  // Check regularly (tab contents change as the game progresses) and right after any tap (e.g. switching tabs)
  setInterval(() => fitTabs(false), 500);
  document.addEventListener("click", () => setTimeout(() => fitTabs(true), 50), true);
  window.addEventListener("resize", () => fitTabs(true));
}());
