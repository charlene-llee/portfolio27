// Site script: small enhancements only. Every page works without it.
// Page-to-page motion is pure CSS (view transitions in style.css).

// Mark the current page in the top nav.
(() => {
  const page = document.body.dataset.page;
  document.querySelectorAll(".topnav [data-nav]").forEach((a) => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
  });
})();

// Headline: hover a letter and it (plus its neighbours) glitches through symbols,
// lands in Charlene's handwriting for a few seconds, then glitches back.
(() => {
  const el = document.querySelector("[data-glitch]");
  if (!el) return;
  const text = el.textContent.trim().replace(/\s+/g, " ");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SYMBOLS = "!<>-_/[]{}=+*^?#%&@$~§¤";
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // screen readers get the plain sentence; the animated letters are hidden from them
  el.textContent = "";
  const sr = document.createElement("span");
  sr.className = "visually-hidden";
  sr.textContent = text;
  const vis = document.createElement("span");
  vis.setAttribute("aria-hidden", "true");
  el.append(sr, vis);

  const chars = [];
  text.split(" ").forEach((word, wi) => {
    if (wi) vis.append(" ");
    const w = document.createElement("span");
    w.className = "gw";
    for (const ch of word) {
      const c = document.createElement("span");
      c.className = "gc";
      c.textContent = c.dataset.ch = ch;
      w.append(c);
      chars.push(c);
    }
    vis.append(w);
  });

  // lock each letter's width, so switching fonts never makes the sentence jump
  const lock = () => chars.forEach((c) => {
    if (c.classList.contains("is-hand") || c.classList.contains("is-glitch")) return;
    c.style.width = "";
    c.style.width = c.getBoundingClientRect().width + "px";
  });
  lock();
  document.fonts?.ready.then(lock);
  addEventListener("resize", lock);

  const busy = new Set();
  async function scramble(c, frames) {
    if (reduce) return;
    c.classList.add("is-glitch");
    for (let i = 0; i < frames; i++) {
      c.textContent = SYMBOLS[(Math.random() * SYMBOLS.length) | 0];
      await wait(45);
    }
    c.classList.remove("is-glitch");
  }
  async function play(c, delay) {
    if (busy.has(c)) return;
    busy.add(c);
    await wait(delay);
    await scramble(c, 7);
    c.textContent = c.dataset.ch;
    c.classList.add("is-hand");
    await wait(2200 + Math.random() * 800);
    await scramble(c, 5);
    c.classList.remove("is-hand");
    c.textContent = c.dataset.ch;
    busy.delete(c);
  }
  // the hovered letter goes first, then its neighbours ripple out
  vis.addEventListener("pointerover", (e) => {
    const c = e.target.closest(".gc");
    if (!c) return;
    const i = chars.indexOf(c);
    for (let d = -2; d <= 2; d++) if (chars[i + d]) play(chars[i + d], Math.abs(d) * 70);
  });
})();

// Touch screens have no hover: a first tap on the doodle plays its c · l · l
// animation, a second tap follows the link home.
(() => {
  const me = document.querySelector(".me");
  if (!me || matchMedia("(hover: hover)").matches) return;
  me.addEventListener("click", (e) => {
    if (!me.classList.contains("is-played")) {
      e.preventDefault();
      me.classList.add("is-played");
      setTimeout(() => me.classList.remove("is-played"), 2500);
    }
  });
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
