import { h } from "../lib/dom.js";

// A split-flap board, like an old station or box-office sign. One tile per character, words wrap as whole words.
//   const board = FlapBoard();
//   board.show("Wicked")              flips every tile through random letters, then settles left to right
//   board.show("Wicked", { animate: false })   sets the text at once
//   board.scramble()                  keeps every tile flipping until settle() or show()
//   board.settle()                    lands back on the current text
// Purely visual (aria-hidden): whoever uses it announces the text. With reduced motion it only ever sets the text.
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&!?";
const TICK_MS = 55;            // how often a spinning tile changes letter
const SPIN_MS = 260;           // how long the first tile spins before it lands
const SPREAD_MS = 900;         // the last tile lands at most this long after the first

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

export function FlapBoard() {
  const el = h("div", { class: "flap-board", "aria-hidden": "true" });
  let cells = [], text = "", timer = 0;

  // A tile shows its character, and plays a short flip each time it changes.
  const setChar = (cell, ch) => {
    if (cell.el.textContent === ch) return;
    cell.el.textContent = ch;
    cell.el.animate?.([{ transform: "rotateX(-75deg)" }, { transform: "none" }], { duration: TICK_MS, easing: "ease-out" });
  };

  const build = value => {
    cells = [];
    el.replaceChildren(...value.toUpperCase().split(/\s+/).filter(Boolean).map(word =>
      h("span", { class: "flap-board__word" }, [...word].map(ch => {
        const cell = { el: h("span", { class: "flap-board__tile" }, ch), target: ch, until: 0 };
        cells.push(cell);
        return cell.el;
      }))));
  };

  const tick = () => {
    const now = performance.now();
    let spinning = false;
    for (const cell of cells) {
      if (now < cell.until) { setChar(cell, randomChar()); spinning = true; }
      else setChar(cell, cell.target);
    }
    if (!spinning) { clearInterval(timer); timer = 0; }
  };
  const run = () => { if (!timer) timer = setInterval(tick, TICK_MS); };

  // Tiles land one after another, spread over SPREAD_MS however long the text is.
  const landFrom = now => {
    const step = cells.length > 1 ? Math.min(45, SPREAD_MS / (cells.length - 1)) : 0;
    cells.forEach((cell, i) => { cell.until = now + SPIN_MS + i * step; });
  };

  return {
    el,
    show(value, { animate = true } = {}) {
      text = value;
      build(value);
      if (!animate || reducedMotion()) { clearInterval(timer); timer = 0; return; }
      landFrom(performance.now());
      run();
    },
    scramble() {
      if (reducedMotion()) return;
      cells.forEach(cell => { cell.until = Infinity; });
      run();
    },
    settle() {
      if (reducedMotion() || !cells.length) return;
      landFrom(performance.now() - SPIN_MS);   // already spinning, so start landing right away
      run();
    },
    get text() { return text; },
  };
}
