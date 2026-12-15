// Site script: small enhancements only. Every page works without it.
// Page-to-page motion is pure CSS (view transitions in style.css).

// Mark the current page in the top nav.
(() => {
  const page = document.body.dataset.page;
  document.querySelectorAll(".topnav [data-nav]").forEach((a) => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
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
