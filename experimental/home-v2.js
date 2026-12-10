/* Barry home, experimental V2: fade-up on scroll, card demos that play when seen, the card rail and a count-up. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Fade up each block the first time it enters the screen
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    seen.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".fx").forEach((el) => (reduced ? el.classList.add("in") : seen.observe(el)));

  // Count a number up from zero
  const countUp = (el) => {
    const to = Number(el.dataset.count), t0 = performance.now(), dur = reduced ? 0 : 1200;
    const step = (t) => {
      const p = dur ? Math.min(1, (t - t0) / dur) : 1, eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Play each card's small product demo once it is well in view
  const play = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("play");
    $$("[data-count]", e.target).forEach(countUp);
    play.unobserve(e.target);
  }), { threshold: 0.45 });
  $$("[data-play], .tile").forEach((el) => play.observe(el));

  // Card rail: arrows scroll one card at a time
  const rail = document.querySelector("[data-rail]");
  const prev = document.querySelector("[data-rail-prev]"), next = document.querySelector("[data-rail-next]");
  if (rail && prev && next) {
    const cardW = () => { const c = rail.querySelector(".card"); return c ? c.getBoundingClientRect().width + 20 : 500; };
    const update = () => {
      prev.disabled = rail.scrollLeft < 8;
      next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
    };
    prev.addEventListener("click", () => rail.scrollBy({ left: -cardW(), behavior: reduced ? "auto" : "smooth" }));
    next.addEventListener("click", () => rail.scrollBy({ left: cardW(), behavior: reduced ? "auto" : "smooth" }));
    rail.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  // The approval in the Agents card can be approved
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ok]");
    if (!b) return;
    const row = b.closest(".ag");
    row.classList.add("done");
    row.querySelector("b").textContent = "Entry posted 3 invoices";
    row.querySelector("small").textContent = "Approved by you · on the record";
    b.parentElement.outerHTML = '<span class="live">Done</span>';
  });
})();
