/* The footer provides all contact destinations without JavaScript. */
(() => {
  "use strict";
  const widget = document.querySelector("[data-contact-widget]");
  if (!widget) return;
  const toggle = widget.querySelector("[data-contact-toggle]");
  const panel = widget.querySelector("[data-contact-panel]");
  const primary = widget.querySelector("[data-contact-mail]");
  const status = widget.querySelector("[data-contact-status]");
  const footer = document.getElementById("contact");
  let footerInView = false;

  function positionLauncher() {
    // Once the ordinary contact links arrive, give their space back to the footer.
    // A visitor who is using the panel or its launcher keeps their keyboard focus.
    widget.hidden = footerInView && panel.hidden && !widget.contains(document.activeElement);
  }

  function close(returnFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus({preventScroll: true});
    positionLauncher();
  }

  toggle.addEventListener("click", () => {
    if (!panel.hidden) {
      close(true);
      return;
    }
    status.textContent = "";
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    primary.focus({preventScroll: true});
  });
  widget.querySelector("[data-contact-close]").addEventListener("click", () => close(true));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener("click", event => {
    if (!widget.contains(event.target)) close(panel.contains(document.activeElement));
  });
  document.addEventListener("focusin", event => {
    widget.removeAttribute("data-focus-clear");
    if (widget.contains(event.target)) return;
    close(false);
    positionLauncher();
    if (widget.hidden || !event.target.matches("a[href],button,input,select,textarea,summary")) return;
    const item = event.target.getBoundingClientRect();
    const corner = toggle.getBoundingClientRect();
    if (item.left < corner.right && item.right > corner.left && item.top < corner.bottom && item.bottom > corner.top) {
      widget.setAttribute("data-focus-clear", "");
    }
  });
  document.addEventListener("pointerdown", () => widget.removeAttribute("data-focus-clear"), {passive: true});
  window.addEventListener("pageshow", event => {
    if (event.persisted) close(widget.contains(document.activeElement));
  });
  if (footer && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      footerInView = entry.isIntersecting;
      positionLauncher();
    });
    observer.observe(footer);
  }
  positionLauncher();
})();
