"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const pass = $("l-pass");
  const eye = document.createElement("button");
  eye.type = "button";
  eye.className = "pw-toggle";
  eye.textContent = "إظهار كلمة المرور";
  eye.onclick = () => {
    const show = pass.type === "password";
    pass.type = show ? "text" : "password";
    eye.textContent = show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور";
  };
  pass.closest("label").after(eye);

  /* item counts beside the section titles */
  for (const [list, title] of [["data-list", "h-data"], ["appt-list", "h-appts"]])
    new MutationObserver(() => { $(title).dataset.n = $(list).querySelectorAll("li.row").length; })
      .observe($(list), { childList: true });

  /* reopen the last used tab after sign-in or reload */
  const app = $("app");
  document.querySelector(".tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (tab) try { localStorage.setItem("wj_admin_tab", tab.dataset.tab); } catch {}
  });
  new MutationObserver(() => {
    if (app.hidden) return;
    let last = null;
    try { last = localStorage.getItem("wj_admin_tab"); } catch {}
    if (last && last !== "sched") document.querySelector(`.tab[data-tab="${CSS.escape(last)}"]`)?.click();
  }).observe(app, { attributes: true, attributeFilter: ["hidden"] });
})();
