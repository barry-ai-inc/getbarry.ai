/* Packages page: size switch on the package cards and the monthly estimate. Prices come from price-list.js. */
(() => {
  const P = window.BARRY_PRICES; if (!P) return;
  const num = (n) => Math.round(n).toLocaleString("en-US");
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Package cards: prices for the chosen size. Enterprise shows the Business price per 250 seats. */
  const SAMPLE = { team: 50, business: 250, enterprise: 250 };
  function showSize(k) {
    const seats = SAMPLE[k], ent = k === "enterprise";
    $$("#size-tabs .pr-tog").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.size === k)));
    P.packages.forEach((p) => {
      const el = $(`[data-price="${p.k}"]`), note = $(`[data-pnote="${p.k}"]`); if (!el) return;
      el.textContent = (p.base ? "" : "+") + P.money(P.priceOf(p.k, seats));
      const cr = P.creditsOf(p.k, seats), crTxt = cr ? `${num(cr)} credits included every month` : "";
      note.textContent = p.flat ? `Any size · ${cr ? crTxt : "usage paid in credits on top"}`
        : ent ? `For every 250 seats${cr ? ` · ${crTxt}` : ", added to Intelligence"}`
        : `${P.sizes.find((s) => s.k === k).d}${cr ? ` · ${crTxt}` : ", added to Intelligence"}`;
    });
  }
  const tabs = $("#size-tabs");
  if (tabs) tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-size]"); if (b) showSize(b.dataset.size); });
  showSize("team");

  /* Estimate */
  const root = document.getElementById("calc"); if (!root) return;
  const seatsIn = $("#pc-seats", root), crIn = $("#pc-credits", root);
  function render() {
    const seats = Math.max(1, Math.round(+seatsIn.value || 0)), extra = Math.max(0, Math.round(+crIn.value || 0));
    const size = P.sizeFor(seats), blocks = P.blocks(seats);
    $("#pc-size", root).textContent = size.k === "enterprise" ? `Enterprise · Business prices × ${blocks} (every 250 seats)` : `${size.n} · ${size.d.toLowerCase()}`;
    const on = ["intelligence", ...$$(".pr-tog[data-ad]", root).filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.ad)];
    const lines = on.map((k) => {
      const p = P.pkg(k), cr = P.creditsOf(k, seats);
      return [`${p.base ? "" : "+ "}${p.n} <small>${p.flat ? "Any size · usage in credits" : size.n}${cr ? ` · ${num(cr)} credits included` : ""}</small>`, P.priceOf(k, seats)];
    });
    if (extra) lines.push([`Extra credits <small>${num(extra)} × ${P.money(P.credit, 2)}</small>`, extra * P.credit]);
    const total = lines.reduce((s, l) => s + l[1], 0), incl = on.reduce((s, k) => s + P.creditsOf(k, seats), 0);
    $("#pc-lines", root).innerHTML = lines.map(([n, v]) => `<div><span>${n}</span><b>${P.money(v)}</b></div>`).join("")
      + `<div><span class="muted">Credits a month</span><b>${num(incl + extra)}</b></div>`;
    $("#pc-total", root).textContent = P.money(total);
    $("#pc-year", root).textContent = `a month · ${P.money(total * 12)} a year`;
    $$(".pr-presets button", root).forEach((b) => b.classList.toggle("on", +b.dataset.cr === extra));
  }
  root.addEventListener("click", (e) => {
    const t = e.target.closest(".pr-tog[data-ad]");
    if (t) { t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true"); render(); return; }
    const pr = e.target.closest("[data-cr]");
    if (pr) { crIn.value = pr.dataset.cr; render(); }
  });
  root.addEventListener("input", render);
  render();
})();
