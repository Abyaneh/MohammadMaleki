/* The full PDF is a normal document link. This reader loads only selected image excerpts. */
(() => {
  "use strict";
  const section = document.getElementById("thesis-report");
  const dialog = section?.querySelector(".thesis-reader");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const slides = Array.from(dialog.querySelectorAll("[data-excerpt]"));
  const select = dialog.querySelector("[data-excerpt-select]");
  const stage = dialog.querySelector("[data-excerpt-stage]");
  const previous = dialog.querySelector("[data-reader-prev]");
  const next = dialog.querySelector("[data-reader-next]");
  const fullImage = dialog.querySelector("[data-open-image]");
  const pdfPage = dialog.querySelector("[data-open-page]");
  const originalPDF = pdfPage.href;
  const railVisible = window.matchMedia("(min-width: 671px) and (min-height: 501px)");
  const rtl = document.documentElement.dir === "rtl";
  let active = 0;
  let opener;

  function populateRail() {
    if (!dialog.open || !railVisible.matches) return;
    slides.forEach(slide => {
      const thumbnail = slide.querySelector(".thesis-mini");
      if (thumbnail.firstChild) return;
      const image = new Image();
      image.alt = "";
      image.decoding = "async";
      image.src = slide.dataset.thumb;
      thumbnail.append(image);
    });
  }

  function display(index) {
    if (!Number.isInteger(index) || index < 0 || index >= slides.length) return;
    const data = slides[index].dataset;
    active = index;
    select.value = String(index);
    slides.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const image = new Image(Number(data.w), Number(data.h));
    image.alt = data.name;
    image.decoding = "async";
    image.src = data.image;
    stage.replaceChildren(image);
    dialog.querySelector("[data-excerpt-reference]").textContent = data.reference;
    dialog.querySelector("[data-excerpt-title]").textContent = data.name;
    dialog.querySelector("[data-excerpt-caption]").textContent = data.description;
    dialog.querySelector("[data-reader-count]").textContent = data.count;
    previous.setAttribute("aria-disabled", String(index === 0));
    next.setAttribute("aria-disabled", String(index === slides.length - 1));
    fullImage.href = data.image;
    pdfPage.href = originalPDF + "#page=" + data.page;
    // A new figure should open at its top after reading a long caption on a phone.
    dialog.querySelector(".thesis-reader-grid").scrollTop = 0;
  }

  section.querySelectorAll("[data-reader-open]").forEach(link => {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", dialog.id);
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      opener = link;
      if (!dialog.open) dialog.showModal();
      event.preventDefault();
      display(0);
      populateRail();
    });
  });
  if (railVisible.addEventListener) railVisible.addEventListener("change", populateRail);
  select.addEventListener("change", () => display(Number(select.value)));
  slides.forEach((button, index) => button.addEventListener("click", () => display(index)));
  previous.addEventListener("click", () => display(active - 1));
  next.addEventListener("click", () => display(active + 1));
  dialog.addEventListener("keydown", event => {
    if (event.target === select || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    let step = 0;
    if (event.key === "ArrowLeft") step = rtl ? 1 : -1;
    if (event.key === "ArrowRight") step = rtl ? -1 : 1;
    if (step) {
      event.preventDefault();
      const changingRail = event.target.closest("[data-excerpt]");
      display(active + step);
      if (changingRail) slides[active].focus();
    }
  });
  dialog.querySelector("[data-reader-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (opener?.isConnected) opener.focus({preventScroll: true});
  });
})();
