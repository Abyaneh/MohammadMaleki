/* The early preference store also serves the original theme selector. */
(() => {
  "use strict";

  const preferences = window.portfolioPreferences;
  const widget = document.querySelector("[data-display-settings]");
  if (!widget || !preferences) return;

  const trigger = widget.querySelector("[data-display-toggle]");
  const panel = widget.querySelector(".display-panel");
  const fields = Array.from(widget.querySelectorAll("[data-reading-setting]"));
  const reset = widget.querySelector("[data-display-reset]");
  const status = widget.querySelector("[data-display-status]");
  const theme = widget.querySelector("[data-theme-select]");
  const menu = document.querySelector("[data-menu-toggle]");

  function sync() {
    status.textContent = "";
    for (const field of fields) field.value = document.documentElement.dataset[field.dataset.readingSetting];
    theme.value = document.documentElement.dataset.themeMode;
  }

  function close(returnFocus = false) {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (returnFocus) trigger.focus({preventScroll: true});
  }

  trigger.addEventListener("click", () => {
    if (!panel.hidden) {
      close(true);
      return;
    }
    for (const language of document.querySelectorAll("[data-language-menu][open]")) language.open = false;
    if (menu?.getAttribute("aria-expanded") === "true") menu.click();
    sync();
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    fields[0].focus({preventScroll: true});
  });

  for (const field of fields) {
    field.addEventListener("change", () => preferences.setReading(field.dataset.readingSetting, field.value));
  }

  // site.js normally handles this select. Preserve it if that separate enhancement failed.
  if (!document.documentElement.hasAttribute("data-theme-ready")) {
    theme.addEventListener("change", () => preferences.setTheme(theme.value));
  }
  reset.addEventListener("click", () => {
    preferences.resetDisplay();
    status.textContent = status.dataset.restored;
  });
  widget.querySelector("[data-display-close]").addEventListener("click", () => close(true));

  document.addEventListener("portfolio-display-change", sync);
  document.addEventListener("portfolio-theme-change", sync);
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || panel.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    close(true);
  }, true);
  document.addEventListener("focusin", event => {
    if (!widget.contains(event.target)) close();
  });
  document.addEventListener("click", event => {
    if (!widget.contains(event.target)) close(panel.contains(document.activeElement));
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) close(panel.contains(document.activeElement));
    sync();
  });
  sync();
  widget.hidden = false;
})();
