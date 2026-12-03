import { h } from "../lib/dom.js";
import { t } from "../lib/i18n.js";

// "Depois que as luzes apagam": end credits for real nights, rolling up slowly inside a window.
// reels: [{ title, sub, href, credits: [{ label, people: [{ name, href }] }] }], one per night. It starts on a random reel
// on each visit, then plays the rest in order and loops.
// Each reel opens with a title card, then every credit: its function small, its names large, all at the same size.
// The window is an ordinary scroll box: the roll just moves its scroll position, so the visitor can scroll it by wheel,
// touch or keys at any time and the roll carries on from wherever they leave it.
// Rolling pauses on hover, on keyboard focus inside, for a moment after the visitor scrolls, while off-screen and while
// the tab is hidden; "Pausar" stops it for good and "Próxima sessão" skips ahead. With reduced motion it never rolls.
const SPEED = 36;      // pixels per second, about the pace of film credits
const RESUME = 2000;   // ms after a touch scroll before rolling picks up again (with a mouse: once it leaves)

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function CreditsRoll({ reels }) {
  if (!reels.length) return null;
  const track = h("div", { class: "credits__track" });
  const viewport = h("div", { class: "credits__viewport", tabindex: "0", "aria-label": t("rollWindow") }, track);
  const pauseBtn = h("button", { class: "link-btn", type: "button", "aria-pressed": "false" }, t("pause"));
  const nextBtn = h("button", { class: "link-btn", type: "button" }, t("nextNight"));
  const now = h("p", { class: "sr-only", "aria-live": "polite" });   // says which night, when the visitor skips
  let index = 0, y = 0, last = 0, frame = 0, resumeAt = 0;
  let paused = false, hovering = false, focused = false, visible = false;

  const reel = ({ title, sub, href, credits }) => h("div", { class: "credits__reel" },
    h("header", { class: "credits__card" },
      h("p", { class: "credits__kicker" }, t("kindPerformance")),
      h("h3", { class: "credits__title" }, h("a", { href }, title)),
      h("p", { class: "credits__sub" }, sub)),
    credits.map(({ label, people }) => h("div", { class: "credits__group" },
      h("p", { class: "credits__label" }, label),
      h("ul", { class: "credits__names" }, people.map(({ name, href: personHref }) =>
        h("li", {}, h("a", { href: personHref }, name)))))),
    h("p", { class: "credits__end" }, t("rollEnd")));

  // Puts reel i in the window. The first one starts with its title card in view; the ones after it come up from just
  // below the bottom edge, like credits do (an empty window's height above them). Every reel ends with that same gap,
  // so "fim" rolls all the way out before the next one. With reduced motion there are no gaps.
  const load = (i, { fromBelow = true } = {}) => {
    index = (i + reels.length) % reels.length;
    track.replaceChildren(reel(reels[index]));
    track.classList.toggle("credits__track--below", fromBelow);   // the gaps themselves are in the CSS
    viewport.scrollTop = y = 0;
  };

  const running = () => !paused && !hovering && !focused && visible && !document.hidden && !reducedMotion();
  const step = t => {
    frame = 0;
    if (!running() || !track.isConnected) { last = 0; return; }
    if (t < resumeAt) { last = 0; frame = requestAnimationFrame(step); return; }   // the visitor just scrolled
    if (last) y += SPEED * Math.min(t - last, 100) / 1000;   // cap the gap after a stall, so it never jumps
    last = t;
    if (y >= viewport.scrollHeight - viewport.clientHeight) load(index + 1);   // rolled out: the next one comes up
    else viewport.scrollTop = y;
    frame = requestAnimationFrame(step);
  };
  const sync = () => { if (running() && !frame) frame = requestAnimationFrame(step); };

  // A scroll the roll didn't make is the visitor's: take up their position and wait a moment before rolling on.
  // (Scroll positions are whole pixels, so the roll's own moves land within a pixel of y.)
  viewport.addEventListener("scroll", () => {
    if (Math.abs(viewport.scrollTop - y) < 1.5) return;
    y = viewport.scrollTop;
    resumeAt = performance.now() + RESUME;
  }, { passive: true });

  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.textContent = paused ? t("resume") : t("pause");
    sync();
  });
  nextBtn.addEventListener("click", () => {
    load(index + 1);
    now.textContent = t("rollNow", reels[index].title, reels[index].sub);
    sync();
  });
  viewport.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hovering = true; } });
  // leaving with the mouse starts rolling again at once, even straight after a wheel scroll
  viewport.addEventListener("pointerleave", () => { hovering = false; resumeAt = 0; sync(); });
  viewport.addEventListener("focusin", () => { focused = true; });
  viewport.addEventListener("focusout", e => { if (!viewport.contains(e.relatedTarget)) { focused = false; sync(); } });
  // the home view is rebuilt on every visit, so this listener removes itself once the section is gone
  const onVisibility = () => (section.isConnected ? sync() : document.removeEventListener("visibilitychange", onVisibility));
  document.addEventListener("visibilitychange", onVisibility);
  new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); sync(); }).observe(viewport);

  const section = h("section", { class: "credits", "aria-label": t("rollLabel") },
    h("h2", { class: "section-head" }, t("rollHeading")),
    viewport,
    h("div", { class: "credits__controls" }, pauseBtn, nextBtn),
    now);
  load(Math.floor(Math.random() * reels.length), { fromBelow: false });
  return section;
}
