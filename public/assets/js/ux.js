"use strict";
function wjAsk(msg, yes = "حذف") {
  return new Promise((done) => {
    const d = document.createElement("dialog");
    d.className = "wj-ask";
    d.innerHTML = '<p></p><div><button class="btn ghost" type="button">إلغاء</button><button class="btn danger-solid" type="button"></button></div>';
    d.querySelector("p").textContent = msg;
    const [no, ok] = d.querySelectorAll("button");
    ok.textContent = yes;
    no.onclick = () => d.close();
    ok.onclick = () => d.close("y");
    d.onclick = (e) => { const r = d.getBoundingClientRect(); if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close(); };
    d.onclose = () => { d.remove(); done(d.returnValue === "y"); };
    document.body.append(d);
    d.showModal();
  });
}
(() => {
  const KEY = "wj_draft", F = ["title", "type", "desc"], wiz = document.getElementById("view-wiz");
  let dropped = false;
  window.wjNewPost = () => {
    dropped = true;
    try { localStorage.removeItem(KEY); } catch {}
    location.reload();
  };
  const save = () => {
    if (dropped) return;
    const data = { at: Date.now() };
    for (const t of ["hw", "ex"])
      data[t] = [...document.querySelectorAll("#" + t + "-list .entry")].map((b) =>
        F.map((f) => b.querySelector("." + t + "-" + f)?.value || ""));
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  };
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && Date.now() - old.at < 2 * 864e5)
      for (const t of ["hw", "ex"]) {
        for (const vals of old[t] || []) {
          addBox(t);
          const box = document.querySelector("#" + t + "-list").lastElementChild;
          F.forEach((f, i) => {
            const el = box.querySelector("." + t + "-" + f);
            if (!el) return;
            if (el.tagName === "SELECT" && vals[i] && ![...el.options].some((o) => o.value === vals[i])) el.add(new Option(vals[i]));
            el.value = vals[i];
          });
        }
        checkEmpty(t);
      }
  } catch {}
  let timer;
  for (const ev of ["input", "change", "click"])
    document.addEventListener(ev, () => {
      if (document.body.dataset.v !== "wiz") return;
      clearTimeout(timer);
      timer = setTimeout(save, 400);
    }, true);
  addEventListener("pagehide", () => { if (document.body.dataset.v === "wiz") save(); });
  const share = document.getElementById("share-btn");
  if (!navigator.share) share.hidden = true;
  share.onclick = () => navigator.share({ text: document.getElementById("result").textContent }).catch(() => {});
  document.getElementById("prog").addEventListener("click", (e) => {
    const all = [...e.currentTarget.children], i = all.indexOf(e.target);
    if (i >= 0 && i < all.filter((x) => x.classList.contains("on")).length - 1) go(i + 1);
  });
  const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  const paint = () => { if (meta) meta.content = root.classList.contains("dark") ? "#06101d" : "#dcebfa"; };
  new MutationObserver(paint).observe(root, { attributeFilter: ["class"] });
  paint();
})();
/* open a section linked from another page, e.g. ./#appts */
addEventListener("DOMContentLoaded", () => {
  const where = location.hash.slice(1);
  if (where === "new") start();
  else if (["appts", "gen", "files"].includes(where)) tab(where);
});
