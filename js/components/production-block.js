import { h } from "../lib/dom.js";
import { formatDate } from "../lib/utils.js";
import { productionName } from "../data/store.js";

// "Gershwin Theatre, New York · estreou em 30 out 2003, em cartaz" (the run type is the heading)
export function runLine(production) {
  const dates = production.closing
    ? `de ${formatDate(production.opening)} a ${formatDate(production.closing)}`
    : production.opening ? `estreou em ${formatDate(production.opening)}, em cartaz` : null;
  return [`${production.venue}, ${production.city}`, dates].filter(Boolean).join(" · ");
}

// One production run: heading, where and when, an optional line of counts (meta: [text]),
// then whatever the view passes as children. level is the heading level (3 under a section head or a show).
export function ProductionBlock({ production, level = 2, title, meta = [], children }) {
  return h("section", { class: "production" },
    h("p", { class: "production__kind" }, "Montagem"),
    h(`h${level}`, { class: "production__title" }, title ?? productionName(production)),
    h("p", { class: "production__sub" }, runLine(production)),
    meta.length > 0 && h("p", { class: "production__meta" }, meta.join(" · ")),
    children);
}
