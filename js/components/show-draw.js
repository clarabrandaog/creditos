import { h } from "../lib/dom.js";
import { FlapBoard } from "./flap-board.js";

// "Não sabe o que ver?": a raffle for the shows in the database, drawn on a split-flap board.
// The board flips onto a random show the first time it scrolls into view. The whole board links to that show's page,
// and a refresh button set as the board's last tile flips it onto a different show.
// shows: [{ title, href, meta }] (meta: one line of details under the board).
export function ShowDraw({ shows }) {
  if (!shows.length) return null;
  const board = FlapBoard();
  // One link stretched over the whole board (see .show-draw__link), so the board stays a plain flow of tiles
  // and the refresh button can sit in that flow without being inside the link.
  const link = h("a", { class: "show-draw__link", href: "#/" });
  const refresh = h("button", { class: "show-draw__refresh", type: "button", "aria-label": "Sortear outro espetáculo" }, refreshIcon());
  const meta = h("p", { class: "show-draw__meta" });
  const announce = h("p", { class: "sr-only", "aria-live": "polite" });
  let current = null;

  // any show but the one on the board now
  const pick = () => {
    const pool = shows.length > 1 ? shows.filter(s => s !== current) : shows;
    return pool[Math.floor(Math.random() * pool.length)];
  };
  const land = (show, { animate = true } = {}) => {
    current = show;
    board.show(show.title, { animate });
    link.href = show.href;
    link.setAttribute("aria-label", `${show.title}: ver espetáculo`);
    meta.textContent = show.meta;
    if (animate) announce.textContent = `Sorteado: ${show.title}`;
  };

  refresh.addEventListener("click", () => {
    refresh.classList.remove("show-draw__refresh--spin");
    void refresh.offsetWidth;                       // restart the icon's turn on every press
    refresh.classList.add("show-draw__refresh--spin");
    land(pick());
  });

  const stage = h("div", { class: "show-draw__board" }, board.el, link, refresh);
  const section = h("section", { class: "show-draw", "aria-label": "Sorteio de espetáculos" },
    h("h2", { class: "section-head" }, "Não sabe o que ver?"),
    stage,
    meta,
    announce);

  // The first show is set straight away, so the board has its size before it is seen. It flips in once visible.
  land(pick(), { animate: false });
  const io = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    io.disconnect();
    board.show(current.title);
  }, { threshold: .6 });
  io.observe(stage);
  return section;
}

// Two arrows chasing each other round a circle. Drawn in the current text color.
function refreshIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "show-draw__icon");
  for (const d of ["M20 11a8 8 0 0 0-14.9-3.9M4 5v4h4", "M4 13a8 8 0 0 0 14.9 3.9M20 19v-4h-4"]) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    svg.append(path);
  }
  return svg;
}
