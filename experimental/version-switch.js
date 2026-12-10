/* V1 / V2 switch for the home page. Loaded by index.html (V1) and home-v2.html (V2).
   The dashboard has one version; its V2 is archived in _archive/dashboard-v2-simple/. */
(() => {
  const file = location.pathname.split("/").pop() || "index.html";
  const [label, v1, v2] = ["Home page", "index.html", "home-v2.html"];
  if (file !== v1 && file !== v2) return;
  const isV2 = file === v2;
  const css = `
    .bv-switch { position: fixed; right: 18px; bottom: 18px; z-index: 9999; display: flex; gap: 2px; padding: 4px; border-radius: 999px;
      background: rgba(255, 255, 255, .94); border: 1px solid #DBD5C8; box-shadow: 0 12px 32px -12px rgba(34,31,29,.22), 0 2px 6px rgba(34,31,29,.06);
      font: 600 12px/1 "Instrument Sans", system-ui, sans-serif; letter-spacing: .02em; backdrop-filter: blur(8px); }
    .bv-switch span { color: #837A70; padding: 8px 6px 8px 10px; }
    .bv-switch a { color: #5F5850; text-decoration: none; padding: 8px 12px; border-radius: 999px; }
    .bv-switch a:hover { color: #221F1D; }
    .bv-switch a[aria-current] { background: #221F1D; color: #F9F8F4; }`;
  const style = document.createElement("style"); style.textContent = css; document.head.append(style);
  const nav = document.createElement("nav");
  nav.className = "bv-switch"; nav.setAttribute("aria-label", `${label} version`);
  nav.innerHTML = `<span>${label}</span><a href="${v1}"${isV2 ? "" : ' aria-current="page"'}>V1</a><a href="${v2}"${isV2 ? ' aria-current="page"' : ""}>V2</a>`;
  document.body.append(nav);
})();
