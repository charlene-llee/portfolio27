// ---------------------------------------------------------------------------
// Nav: mark the current page.
// ---------------------------------------------------------------------------
(() => {
  const page = document.body.dataset.page;
  document.querySelectorAll(".topnav [data-nav]").forEach((a) => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
  });
})();

// ---------------------------------------------------------------------------
// "Charlene Lee" lettering: add an invisible box behind each letter so the
// hover hop triggers anywhere on the letter, not just on its ink.
// ---------------------------------------------------------------------------
document.querySelectorAll(".lettering .ltr").forEach((g) => {
  const b = g.getBBox();
  const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  Object.entries({ x: b.x, y: b.y, width: b.width, height: b.height, class: "hit" })
    .forEach(([k, v]) => r.setAttribute(k, v));
  g.prepend(r);
});

// ---------------------------------------------------------------------------
// Local time in Waterloo, ON (left column, home page).
// ---------------------------------------------------------------------------
(() => {
  const el = document.querySelector("[data-clock]");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" });
  const tick = () => { el.textContent = fmt.format(new Date()).replace(/\s?([ap])\.?m\.?/i, (_, x) => " " + x.toUpperCase() + "M"); };
  tick();
  setInterval(tick, 15000);
})();

// ---------------------------------------------------------------------------
// Work grid (home page)
//  - Lays the cards out in two staggered columns (one on phones), alternating
//    left/right so the grid keeps the order they're written in index.html.
//  - Filters: All / Product / Visual / Game.
//  - Index list: hovering a row spotlights its card (the rest dim).
// ---------------------------------------------------------------------------
(() => {
  const grid = document.querySelector("[data-grid]");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".card")];
  const rows = [...document.querySelectorAll(".dir-row")];
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const count = document.querySelector("[data-count]");
  const mq = matchMedia("(max-width: 900px)");
  let filter = "all";

  function layout() {
    const n = mq.matches ? 1 : 2;
    const cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "col"; return c; });
    let k = 0;
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.hidden = !show;
      if (!show) return;
      cols[k++ % n].append(card);   // alternate, so the grid reads in your order: left, right, left…
    });
    grid.replaceChildren(...cols);
    grid.style.setProperty("--cols", n);
    grid.classList.add("is-laid");
    // restart the fade-in on visible cards
    cards.forEach((c) => { c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; });

    rows.forEach((r) => r.classList.toggle("is-out", filter !== "all" && r.dataset.cat !== filter));
    if (count) count.textContent = String(cards.filter((c) => !c.hidden).length).padStart(2, "0");
  }

  buttons.forEach((b) => b.addEventListener("click", () => {
    filter = b.dataset.filter;
    buttons.forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
    layout();
  }));

  rows.forEach((row) => {
    const card = document.getElementById(row.dataset.target);
    const on = () => {
      if (!card || card.hidden) return;
      grid.classList.add("has-focus");
      card.classList.add("is-focus");
      row.classList.add("is-focus");
    };
    const off = () => {
      grid.classList.remove("has-focus");
      card?.classList.remove("is-focus");
      row.classList.remove("is-focus");
    };
    row.addEventListener("mouseenter", on);
    row.addEventListener("mouseleave", off);
    row.addEventListener("focus", on);
    row.addEventListener("blur", off);
  });

  mq.addEventListener("change", layout);
  layout();
})();

// ---------------------------------------------------------------------------
// Doodle: hover draws out c · l · l (CSS does the drawing). On touch screens,
// where there's no hover, a tap toggles it.
// ---------------------------------------------------------------------------
(() => {
  const d = document.querySelector("[data-doodle]");
  if (!d || matchMedia("(hover: hover)").matches) return;
  d.addEventListener("click", () => d.classList.toggle("is-drawn"));
})();

// ---------------------------------------------------------------------------
// Typing tagline: types each line in data-phrases, pauses, deletes, repeats.
// ---------------------------------------------------------------------------
(() => {
  const el = document.querySelector("[data-typer]");
  if (!el) return;
  const out = el.querySelector(".typed");
  const phrases = el.dataset.phrases.split("|");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const TYPE = 55, DELETE = 28, HOLD = 1800, GAP = 350;

  (async () => {
    let i = 0;
    out.textContent = phrases[0];
    while (true) {
      await wait(HOLD);
      const next = phrases[(i + 1) % phrases.length];
      if (reduce) { out.textContent = next; i++; continue; }
      el.classList.add("is-typing");
      for (let t = out.textContent; t.length; t = t.slice(0, -1)) {
        out.textContent = t;
        await wait(DELETE);
      }
      out.textContent = "";
      await wait(GAP);
      for (let k = 1; k <= next.length; k++) {
        out.textContent = next.slice(0, k);
        await wait(TYPE);
      }
      el.classList.remove("is-typing");
      i++;
    }
  })();
})();

// Small progressive enhancements. Every page works without this file.

// Fade sections in as they scroll into view.
const revealables = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add("is-in"));
}

// Archive: highlight the project currently on screen in the left index.
const indexLinks = [...document.querySelectorAll(".index a[href^='#']")];
if (indexLinks.length && "IntersectionObserver" in window) {
  const byId = new Map(indexLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        indexLinks.forEach((a) => a.classList.remove("is-active"));
        byId.get(e.target.id)?.classList.add("is-active");
      }
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  byId.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// Studio pieces carousel.
document.querySelectorAll("[data-carousel]").forEach((root) => {
  const slides = [...root.querySelectorAll(".slide")];
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  let i = 0;
  const show = (n) => {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  prev.addEventListener("click", () => show(i - 1));
  next.addEventListener("click", () => show(i + 1));
  show(0);
});
