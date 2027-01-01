"use strict";
(() => {
  const norm = (s) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  function attach() {
    for (const list of document.querySelectorAll("ul.grid:not([data-find])")) {
      list.dataset.find = "1";
      const box = document.createElement("input");
      box.type = "search";
      box.className = "wj-find";
      box.placeholder = "ابحث في هذا المجلد";
      box.setAttribute("aria-label", "بحث");
      const apply = () => {
        const q = norm(box.value.trim());
        for (const li of list.children) li.hidden = !!q && !norm(li.textContent).includes(q);
      };
      box.oninput = apply;
      new MutationObserver(apply).observe(list, { childList: true });
      list.before(box);
    }
  }
  attach();
  document.addEventListener("click", () => setTimeout(attach, 50));
})();
