/* Optional installation and offline reading. A normal site visit needs neither. */
(() => {
  "use strict";
  if (!/^https?:$/.test(location.protocol) || !window.isSecureContext || !("serviceWorker" in navigator)) return;

  const manifest = document.querySelector('link[rel="manifest"]');
  if (!manifest) return;
  const workerURL = new URL("sw.js", manifest.href);
  if (workerURL.origin !== location.origin) return;

  const button = document.querySelector("[data-install-portfolio]");
  if (button) {
    let offer;
    const standalone = window.matchMedia("(display-mode: standalone)");
    window.addEventListener("beforeinstallprompt", event => {
      if (standalone.matches || navigator.standalone || typeof event.prompt !== "function") return;
      event.preventDefault();
      offer = event;
      button.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      offer = null;
      button.hidden = true;
    });
    button.addEventListener("click", async () => {
      if (!offer) return;
      const current = offer;
      offer = null;
      button.disabled = true;
      try {
        await current.prompt();
      } catch {
        // The browser may withdraw an offer, e.g. after installation in another tab.
      } finally {
        button.disabled = false;
        if (!offer) {
          if (document.activeElement === button) {
            document.querySelector(".top-link")?.focus({preventScroll: true});
          }
          button.hidden = true;
        }
      }
    });
  }

  async function enableOfflineReading() {
    const workers = navigator.serviceWorker;
    const firstNavigation = !workers.controller;
    try {
      await workers.register(workerURL.href, {scope: new URL(".", workerURL).href, updateViaCache: "none"});
      if (firstNavigation) {
        const ready = await workers.ready;
        ready.active?.postMessage({type: "remember-first-page"});
      }
    } catch {
      // A private-browsing or storage policy can disable offline support.
    }
  }

  if (document.readyState === "complete") enableOfflineReading();
  else window.addEventListener("load", enableOfflineReading, {once: true});
})();
