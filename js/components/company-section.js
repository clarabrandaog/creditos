import { h } from "../lib/dom.js";
import { RowList } from "./row-list.js";
import { t } from "../lib/i18n.js";

// rows come from domain/company.js (with an href per person). onReturn() puts the stub back.
// show: { title, href } links to the show page.
export function CompanySection({ rows, show, onReturn }) {
  const count = rows.length;
  return h("section", { class: "company", "aria-label": t("companyLabel") },
    h("h2", { class: "company__count" }, t("people", count), h("span", { class: "company__count-label" }, t("wereOn", count))),
    RowList(rows),
    h("div", { class: "company__actions" },
      h("button", { class: "link-btn", type: "button", onclick: onReturn }, t("returnStub")),
      show && h("a", { class: "link-btn", href: show.href }, t("everyNightOf", show.title)),
      h("a", { class: "link-btn", href: "#/" }, t("backToSearch"))));
}
