import { h } from "../lib/dom.js";
import { formatDate } from "../lib/utils.js";
import { t } from "../lib/i18n.js";

// The career at a glance, written as a sentence instead of a table:
//   "Music director em WICKED."          (the latest role, and the show it was on, linked)
//   "3 espetáculos · 18 sessões"          (totals)
// latest: { role, show: { title }, href, date? }. date, when known, is shown in the label ("em 17 ago 2026").
export function CareerSnapshot({ latest, showCount, nightCount }) {
  return h("section", { class: "snapshot", "aria-label": t("career") },
    h("p", { class: "snapshot__label" }, t("latestWork"), latest.date && h("span", { class: "snapshot__date" }, ` · ${formatDate(latest.date)}`)),
    h("p", { class: "snapshot__line" },
      h("span", { class: "snapshot__role" }, latest.role), t("roleOn"),
      h("a", { class: "snapshot__show", href: latest.href }, latest.show.title), "."),
    h("p", { class: "snapshot__totals" },
      h("span", {}, t("shows", showCount)),
      h("span", {}, t("nights", nightCount))));
}
