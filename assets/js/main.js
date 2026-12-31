(() => {
  const dialog = document.getElementById("shot-lightbox");
  if (!dialog) return;

  const triggers = Array.from(document.querySelectorAll("[data-shot-src]"));
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const caption = document.getElementById("lightbox-caption");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeBtn = document.getElementById("lightbox-close");

  let activeIndex = 0;

  function renderShot(index) {
    activeIndex = (index + triggers.length) % triggers.length;
    const item = triggers[activeIndex];
    img.src = item.dataset.shotSrc;
    img.alt = item.dataset.shotAlt || "";
    title.textContent = item.dataset.shotTitle || "Screenshot";
    caption.textContent = item.dataset.shotCaption || "";
  }

  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      renderShot(idx);
      dialog.showModal();
    });
  });

  prevBtn?.addEventListener("click", () => renderShot(activeIndex - 1));
  nextBtn?.addEventListener("click", () => renderShot(activeIndex + 1));
  closeBtn?.addEventListener("click", () => dialog.close());

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderShot(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderShot(activeIndex + 1);
    }
  });

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari).
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    });
  }
})();
