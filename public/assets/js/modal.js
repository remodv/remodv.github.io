"use strict";
/* Every window gets an X and a close button; tapping the blurred area closes it. */
(() => {
  const WINDOWS = ".drawer-bg:not([data-forced]) > .drawer, .wjf-pv:not(.dl-layer) > .sheet:not(.dl-card), dialog.wj-ask, #cell-menu";
  function close(w) {
    if (w.id === "cell-menu") return document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    if (w.tagName === "DIALOG") return w.close();
    const bg = w.parentElement;
    const own = bg.querySelector('[data-act^="close"], .actions .btn.ghost, [aria-label="إغلاق"]:not(.wj-x)');
    if (own) own.click();
    else if (bg.dataset.act) bg.click();
    else bg.classList.remove("on");
  }
  function button(w, cls, text) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = text;
    b.setAttribute("aria-label", "إغلاق");
    b.onclick = (e) => { e.stopPropagation(); close(w); };
    return b;
  }
  function dress() {
    for (const w of document.querySelectorAll(WINDOWS)) {
      if (w.dataset.dressed) continue;
      w.dataset.dressed = "1";
      const hasText = [...w.querySelectorAll("button")].some((b) => /^(close)?\s*(إغلاق|إلغاء)$/.test(b.textContent.trim()));
      if (!w.querySelector('.x-close, [aria-label="إغلاق"]')) w.prepend(button(w, "wj-x", "✕"));
      if (!hasText) w.append(button(w, "btn ghost wj-close", "إغلاق"));
    }
  }
  dress();
  document.addEventListener("click", () => setTimeout(dress, 60), true);
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.matches(".drawer-bg.on:not([data-forced]):not([data-act])") || t.matches(".wjf-pv:not(.dl-layer)")) {
      const w = t.firstElementChild;
      if (w && t.isConnected && !t.hidden) close(w);
    }
  });
})();
