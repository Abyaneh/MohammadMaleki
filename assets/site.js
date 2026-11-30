/* Optional interactions. Navigation, language links and research pages are static HTML. */
(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const preferences = window.portfolioPreferences;
  const one = selector => doc.querySelector(selector);
  const all = selector => Array.from(doc.querySelectorAll(selector));
  const visible = element => element.getClientRects().length > 0 &&
      window.getComputedStyle(element).visibility !== "hidden";

  const themeSelects = all("[data-theme-select]");
  function syncThemeControls() {
    for (const select of themeSelects) select.value = root.dataset.themeMode || "system";
  }
  if (preferences) {
    for (const select of themeSelects) {
      select.addEventListener("change", () => preferences.setTheme(select.value));
      select.hidden = false;
    }
    syncThemeControls();
    doc.addEventListener("portfolio-theme-change", syncThemeControls);
    root.setAttribute("data-theme-ready", "");
  }

  // Preserve the visible section and a shared topic when following a real language link.
  const languageLinks = all("a[data-lang]").map(link => ({
    link,
    url: new URL(link.href, doc.baseURI)
  }));
  const languageMenus = all("details[data-language-menu]");
  let visibleSection = "";
  let lastLanguageState = "";

  function syncLanguageLinks() {
    const here = new URL(window.location.href);
    const hash = here.hash || (window.scrollY > 100 && visibleSection ? "#" + visibleSection : "");
    const signature = here.search + "|" + hash;
    if (signature === lastLanguageState) return;
    lastLanguageState = signature;
    for (const {link, url} of languageLinks) {
      const next = new URL(url);
      next.searchParams.set("lang", link.dataset.lang);
      if (here.searchParams.has("topic")) next.searchParams.set("topic", here.searchParams.get("topic"));
      if (!url.hash) next.hash = hash;
      if (link.href !== next.href) link.href = next.href;
    }
  }

  for (const {link} of languageLinks) {
    link.addEventListener("click", () => {
      syncLanguageLinks();
      if (preferences) preferences.setLanguage(link.dataset.lang);
    });
  }
  for (const menu of languageMenus) {
    menu.addEventListener("toggle", () => {
      if (menu.open) {
        for (const other of languageMenus) if (other !== menu) other.open = false;
        syncLanguageLinks();
      }
    });
  }
  doc.addEventListener("click", event => {
    for (const menu of languageMenus) if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  const toggle = one("[data-menu-toggle]");
  const panel = one("[data-mobile-menu]");
  const closeButtons = panel ? Array.from(panel.querySelectorAll("[data-menu-close]")) : [];
  const scrim = one("[data-menu-scrim]");
  const toolbar = all("[data-menu-tools]");
  const inerted = [];
  const focusSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
  const originalToggleLabel = toggle && (toggle.getAttribute("aria-label") || toggle.textContent.trim());
  const closeToggleLabel = closeButtons[0]?.getAttribute("aria-label");

  function menuIsOpen() { return !!panel && panel.hasAttribute("data-open"); }

  function protectBackground(parent, keep) {
    for (const child of parent.children) {
      if (keep.includes(child)) continue;
      if (keep.some(node => child.contains(node))) {
        protectBackground(child, keep);
      } else if ("inert" in child && !child.inert && !["SCRIPT", "STYLE", "TEMPLATE", "LINK"].includes(child.tagName)) {
        child.inert = true;
        inerted.push(child);
      }
    }
  }

  function setMenu(open, restoreFocus = true) {
    if (!panel || !toggle || menuIsOpen() === open) return;
    panel.toggleAttribute("data-open", open);
    root.toggleAttribute("data-menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    const label = open ? (toggle.dataset.labelClose || closeToggleLabel) : (toggle.dataset.labelOpen || originalToggleLabel);
    if (label) toggle.setAttribute("aria-label", label);
    if (scrim) scrim.hidden = !open;

    if (open) {
      const keep = [panel, toggle, scrim, ...toolbar].filter(Boolean);
      protectBackground(doc.body, keep);
      const first = Array.from(panel.querySelectorAll(focusSelector)).find(visible);
      if (first) first.focus({preventScroll: true});
      return;
    }

    for (const node of inerted.splice(0)) node.inert = false;
    panel.querySelectorAll("details[open]").forEach(details => { details.open = false; });
    if (restoreFocus && visible(toggle)) toggle.focus({preventScroll: true});
  }

  function targetOf(hash) {
    if (!hash || hash === "#") return null;
    try {
      return doc.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  function restoreProfileBookmark() {
    const hash = window.location.hash;
    if (hash === "#Work%20Experience" && doc.getElementById("experience")) {
      window.location.replace("#experience");
      return;
    }
    // The URL is available before the browser applies :target on a fresh navigation.
    const target = targetOf(hash);
    if (target?.tagName === "DETAILS" && target.parentElement?.classList.contains("credentials-more"))
      target.open = true;
  }
  window.addEventListener("hashchange", restoreProfileBookmark);
  restoreProfileBookmark();

  function sameDocument(url) {
    const normalize = path => path.replace(/\/index\.html$/, "/");
    return url.origin === window.location.origin &&
      normalize(url.pathname) === normalize(window.location.pathname);
  }

  const brandImage = one("[data-brand-reveal] img");
  if (brandImage) {
    const navigationGlowKey = "portfolio:nav-glow:" + new URL(
      brandImage.getAttribute("src"), doc.baseURI
    ).pathname;
    try {
      const pendingGlow = sessionStorage.getItem(navigationGlowKey);
      if (pendingGlow) {
        sessionStorage.removeItem(navigationGlowKey);
        if (pendingGlow === window.location.href) root.setAttribute("data-nav-glow", "");
      }
    } catch {
      // Navigation remains available when browser storage is blocked.
    }

    let glow;
    doc.addEventListener("click", event => {
      const link = event.target.closest("a[data-nav][href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.altKey ||
          (link.target && link.target !== "_self") || root.dataset.motion === "reduce" ||
          !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;

      const url = new URL(link.href, doc.baseURI);
      if (url.origin !== window.location.origin) return;
      if (url.href.split("#")[0] !== window.location.href.split("#")[0] || !url.hash) {
        try {
          sessionStorage.setItem(navigationGlowKey, url.href);
        } catch {
          // The destination can still play its regular entrance animation.
        }
        return;
      }

      glow?.cancel();
      glow = brandImage.animate([
        {transform: "scale(1)", filter: "none"},
        {transform: "scale(1.05)", filter: "brightness(1.15) drop-shadow(0 0 .28rem rgb(40 180 255 / .55))", offset: .42},
        {transform: "scale(1)", filter: "none"},
      ], {duration: 300, easing: "ease-in-out"});
    });
  }

  if (panel && toggle) {
    toggle.addEventListener("click", () => setMenu(!menuIsOpen()));
    if (scrim) scrim.addEventListener("click", () => setMenu(false));
    panel.addEventListener("click", event => {
      if (!menuIsOpen()) return;
      if (event.target.closest("[data-menu-close]")) {
        setMenu(false);
        return;
      }
      const link = event.target.closest("a[href]");
      if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      setMenu(false, false);
      const url = new URL(link.href, doc.baseURI);
      const section = sameDocument(url) && targetOf(url.hash);
      if (section) {
        if (!section.hasAttribute("tabindex") && !section.matches(focusSelector)) {
          section.tabIndex = -1;
        }
        requestAnimationFrame(() => section.focus({preventScroll: true}));
      }
    });
    window.addEventListener("resize", () => {
      if (menuIsOpen() && !visible(toggle)) setMenu(false, false);
    });
    window.addEventListener("pageshow", () => setMenu(false, false));
    for (const button of closeButtons) button.hidden = false;
    toggle.hidden = false;
    root.setAttribute("data-menu-ready", "");
  }

  doc.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const language = languageMenus.find(menu => menu.open);
      if (language) {
        language.open = false;
        language.querySelector("summary")?.focus();
        event.preventDefault();
        return;
      }
      if (menuIsOpen()) {
        setMenu(false);
        event.preventDefault();
      }
      return;
    }
    if (event.key !== "Tab" || !menuIsOpen()) return;

    const inMenu = [panel, toggle, ...toolbar];
    const stops = all(focusSelector).filter(element =>
      inMenu.some(region => region === element || region.contains(element)) &&
      !element.closest("[inert]") && visible(element)
    );
    if (!stops.length) return;
    const first = stops[0];
    const last = stops[stops.length - 1];
    const active = doc.activeElement;
    if (event.shiftKey && (active === first || !stops.includes(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !stops.includes(active))) {
      event.preventDefault();
      first.focus();
    }
  });

  const filterBar = one("[data-project-filters]");
  const cards = all("[data-project-category]");
  if (filterBar && cards.length) {
    const buttons = Array.from(filterBar.querySelectorAll("[data-filter]"));
    const topics = new Set(buttons.map(button => button.dataset.filter));
    const countNode = one("[data-result-count]");

    function filterProjects(requested, updateUrl) {
      const topic = topics.has(requested) ? requested : "all";
      let count = 0;
      for (const card of cards) {
        const categories = card.dataset.projectCategory.split(/[\s,]+/);
        card.hidden = topic !== "all" && !categories.includes(topic);
        if (!card.hidden) count += 1;
      }
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
      }
      if (countNode) {
        const localCount = new Intl.NumberFormat(root.lang).format(count);
        countNode.textContent = (countNode.dataset.template || "{n}").replace("{n}", localCount);
      }
      if (updateUrl) {
        const url = new URL(window.location.href);
        if (topic === "all") url.searchParams.delete("topic");
        else url.searchParams.set("topic", topic);
        try { window.history.replaceState(window.history.state, "", url); } catch { /* File preview. */ }
        syncLanguageLinks();
      }
    }

    filterBar.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (button && filterBar.contains(button)) filterProjects(button.dataset.filter, true);
    });
    function restoreFilter() {
      filterProjects(new URL(window.location.href).searchParams.get("topic"), false);
    }
    restoreFilter();
    window.addEventListener("popstate", restoreFilter);
    filterBar.hidden = false;
  }

  const footerCopyStatus = one("[data-copy-status]");

  function selectAddress(address, source) {
    const node = source || all('[data-email-address], a[href^="mailto:"]').find(element =>
      element.textContent.trim() === address && visible(element)
    );
    const selection = window.getSelection();
    if (!node || !selection || !visible(node)) return false;
    const range = doc.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
    try {
      if (doc.execCommand("copy")) {
        selection.removeAllRanges();
        return true;
      }
    } catch { /* Keep the exact address selected for manual copy. */ }
    return false;
  }

  for (const button of all("[data-copy-email]")) {
    const copyStatus = button.dataset.copyStatusId ? doc.getElementById(button.dataset.copyStatusId) : footerCopyStatus;
    const source = button.dataset.copySourceId ? doc.getElementById(button.dataset.copySourceId) : null;
    button.addEventListener("click", async () => {
      const address = button.dataset.copyEmail;
      if (!address) return;
      if (copyStatus) copyStatus.textContent = "";
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(address);
          copied = true;
        }
      } catch { /* Try the visible address when system clipboard access is denied. */ }
      if (!copied) copied = selectAddress(address, source);
      if (copyStatus) {
        copyStatus.textContent = copied ? button.dataset.copied : [button.dataset.copyFailed, address].filter(Boolean).join(" ");
      }
    });
    button.hidden = false;
  }

  // Use the visual order of the real headings and a single read per visible navigation target.
  const sectionLinks = all("a[data-nav][href]").map(link => {
    const url = new URL(link.href, doc.baseURI);
    return {link, target: sameDocument(url) && targetOf(url.hash)};
  }).filter(entry => entry.target);
  const sections = Array.from(new Set(sectionLinks.map(entry => entry.target))).sort((a, b) =>
    a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
  );
  const header = doc.querySelector("header");
  let pending = false;
  let previousSection;

  function markSection() {
    pending = false;
    const offset = (header ? Math.min(header.getBoundingClientRect().height, 140) : 0) + 32;
    let active = null;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) active = section;
    }
    if (sections.length && window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 3) {
      active = sections[sections.length - 1];
    }
    if (active !== previousSection) {
      previousSection = active;
      visibleSection = active ? active.id : "";
      for (const {link, target} of sectionLinks) {
        if (target === active) link.setAttribute("aria-current", "location");
        else if (link.getAttribute("aria-current") === "location") link.removeAttribute("aria-current");
      }
    }
    syncLanguageLinks();
  }

  function scheduleSection() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(markSection);
    }
  }
  markSection();
  for (const name of ["load", "hashchange", "resize", "pageshow"]) window.addEventListener(name, scheduleSection);
  if (sections.length) {
    window.addEventListener("scroll", scheduleSection, {passive: true});
    doc.addEventListener("toggle", scheduleSection, true);
  }
})();
