import { h } from "../lib/dom.js";
import { RowList } from "./row-list.js";

// rows come from domain/company.js (with an href per person). onReturn() puts the stub back.
// show: { title, href } links to the show page.
export function CompanySection({ rows, show, onReturn }) {
  const count = rows.length;
  return h("section", { class: "company", "aria-label": "Elenco e equipe desta sessão" },
    h("h2", { class: "company__count" }, `${count} ${count === 1 ? "pessoa" : "pessoas"}`, h("span", { class: "company__count-label" }, count === 1 ? "estava nesta sessão" : "estavam nesta sessão")),
    RowList(rows),
    h("div", { class: "company__actions" },
      h("button", { class: "link-btn", type: "button", onclick: onReturn }, "Devolver o canhoto"),
      show && h("a", { class: "link-btn", href: show.href }, `Todas as sessões de ${show.title}`),
      h("a", { class: "link-btn", href: "#/" }, "Voltar à busca")));
}
