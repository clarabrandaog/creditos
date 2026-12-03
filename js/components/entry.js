import { h } from "../lib/dom.js";
import { RowList } from "./row-list.js";

// One card or search result. item.type says where it leads, and sets the look (entry--<type>):
//   "performance" opens one night's stub, "show" opens the show page,
//   "person" opens a profile, "role" expands in place. item.tag, when given, names the type ahead of item.kind ("Sessão · 15 mar 2026").
export function Entry(item) {
  const cls = `entry${item.type ? ` entry--${item.type}` : ""}`;
  const content = [
    h("span", { class: "entry__kind" }, item.tag && h("span", { class: "entry__tag" }, item.tag), item.tag && item.kind && " · ", item.kind),
    h("span", { class: "entry__label w", dataset: { t: item.label } }, item.label),
    h("span", { class: "entry__sub" }, item.sub),
  ];
  if (item.href) return h("li", { class: cls }, h("a", { class: "entry__head", href: item.href }, ...content));

  const detail = RowList(item.rows, { variant: "row-list--dashed" });
  detail.hidden = true;
  const head = h("button", { class: "entry__head", type: "button", "aria-expanded": "false" }, ...content);
  head.addEventListener("click", () => {
    const open = head.getAttribute("aria-expanded") === "true";
    head.setAttribute("aria-expanded", String(!open));
    detail.hidden = open;
  });
  return h("li", { class: cls }, head, detail);
}
