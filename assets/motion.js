/* Progressive reading cues. Fragment navigation and the report work without this file. */
(() => {
  "use strict";

  const root = document.documentElement;
  const scrollPage = document.scrollingElement || root;
  const header = document.querySelector(".masthead");
  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("data-reading-progress", "");
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  let pending = false;
  let sizeChanged = true;
  let range = 0;
  let oldHeaderHeight = -1;
  let lastFraction = -1;

  function paintProgress() {
    pending = false;
    if (sizeChanged) {
      range = Math.max(0, scrollPage.scrollHeight - root.clientHeight);
      const height = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
      if (height !== oldHeaderHeight) {
        root.style.setProperty("--masthead-height", height + "px");
        oldHeaderHeight = height;
      }
      sizeChanged = false;
    }
    // Clamp both ends for elastic scrolling and fractional CSS pixels at the bottom.
    const top = Math.max(0, scrollPage.scrollTop);
    let fraction = range ? Math.min(1, top / range) : 0;
    if (range > 0 && top > 0 && range - top < 1) fraction = 1;
    if (fraction !== lastFraction) {
      progress.style.transform = "scaleX(" + fraction + ")";
      lastFraction = fraction;
    }
  }

  function schedule() {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(paintProgress);
    }
  }

  function remeasure() {
    sizeChanged = true;
    schedule();
  }

  paintProgress();
  window.addEventListener("scroll", schedule, {passive: true});
  for (const event of ["resize", "pageshow", "load"]) window.addEventListener(event, remeasure);
  // Opening a disclosure, changing a project filter or loading a figure can change
  // reading progress while the visitor's scroll position stays exactly the same.
  document.addEventListener("toggle", remeasure, true);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(remeasure);
    observer.observe(root);
    observer.observe(document.body);
    if (header) observer.observe(header);
  } else {
    document.addEventListener("load", remeasure, true);
    document.querySelector("[data-project-filters]")?.addEventListener("click", remeasure);
  }

  // Let the browser scroll, update history and focus the fragment in one native action.
  // Static headings/regions only become programmatic focus targets, never extra Tab stops.
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    let id;
    try { id = decodeURIComponent(link.hash.slice(1)); }
    catch { continue; }
    const target = document.getElementById(id);
    if (target?.matches("body, main, section, footer, h1, h2, h3, h4, article, aside, div") &&
        !target.hasAttribute("tabindex")) target.tabIndex = -1;
  }

  const motion = window.matchMedia?.("(prefers-reduced-motion: no-preference)");
  if (!motion || !("IntersectionObserver" in window)) return;

  // Keep the first screen still. Only subjects first seen outside the viewport can enter.
  // Each observer uses its own samples, so tab restoration never starts a stale entrance.
  const remaining = new Set(document.querySelectorAll([
    ".section-head", ".featured-grid > .feature", ".index-grid > .index-card", ".about-portrait",
    ".about-copy", ".profile-timeline > li", ".credentials-more > details > summary",
    ".contact-main > div", ".support-figure", ".project-note", ".thesis-display",
    ".flow-steps > div", "[data-motion-reveal]"
  ].join(", ")));
  for (const section of document.querySelectorAll(".paper > section")) {
    // Equations, numerical tables and axes remain stationary as their headings arrive.
    const subject = section.querySelector(".research-flow, .risk-equations, .range-results")
      ? section.querySelector("h2") : section;
    if (subject) remaining.add(subject);
  }

  const active = new Set();
  let observer;

  function finish(node) {
    if (!active.delete(node)) return;
    node.classList.remove("motion-arrival");
    node.style.removeProperty("--arrival-order");
  }

  function stopWatching() {
    observer?.disconnect();
    observer = null;
    for (const node of active) finish(node);
  }

  function startWatching() {
    stopWatching();
    if (!motion.matches || root.dataset.motion === "reduce" || document.hidden || !remaining.size) return;
    const outside = new WeakSet();
    observer = new IntersectionObserver((entries, reportingObserver) => {
      if (reportingObserver !== observer) return;
      const fragment = document.querySelector(":target");
      const rows = new Map();
      for (const entry of entries) {
        const node = entry.target;
        if (!remaining.has(node)) continue;
        const box = entry.boundingClientRect;
        if (!entry.isIntersecting && (box.bottom > 0 || box.height === 0)) {
          outside.add(node);
          continue;
        }
        remaining.delete(node);
        observer.unobserve(node);
        if (!entry.isIntersecting || !outside.has(node) || node.contains(document.activeElement)) continue;
        if (fragment && (node.contains(fragment) ||
            (!fragment.matches("body, main") && fragment.contains(node)))) continue;

        // Stagger peers crossing the same grid row together. Both parallel branches of the
        // architecture diagram live in one node, preserving their actual relationship.
        const parent = node.parentElement;
        const last = rows.get(parent);
        const together = last && (Math.abs(last.top - box.top) < 4 || parent.matches(".flow-steps"));
        const order = together ? Math.min(last.order + 1, 2) : 0;
        rows.set(parent, {top: box.top, order});
        if (order) node.style.setProperty("--arrival-order", order);
        active.add(node);
        node.classList.add("motion-arrival");
      }
    }, {rootMargin: "0px 0px -30px  0px"});
    for (const node of remaining) observer.observe(node);
  }

  function endAnimation(event) {
    if (event.animationName === "portfolio-orbit" ||
        (event.animationName === "portfolio-arrival" && !event.target.matches(".about-portrait"))) {
      finish(event.target);
    }
  }
  document.addEventListener("animationend", endAnimation);
  document.addEventListener("animationcancel", endAnimation);
  document.addEventListener("focusin", event => {
    for (const node of active) if (node.contains(event.target)) finish(node);
  });
  window.addEventListener("pagehide", stopWatching);
  window.addEventListener("pageshow", event => { if (event.persisted) startWatching(); });
  for (const event of ["hashchange", "popstate"]) window.addEventListener(event, startWatching);
  document.addEventListener("visibilitychange", startWatching);
  document.addEventListener("portfolio-display-change", startWatching);
  motion.addEventListener?.("change", startWatching);
  startWatching();
})();
