import { h } from "../lib/dom.js";
import { t } from "../lib/i18n.js";

// onInput(value) runs on every keystroke and when a hint is clicked.
export function SearchField({ value = "", hints = [], onInput }) {
  const input = h("input", { class: "search-field__input", id: "q", type: "search", placeholder: t("searchPlaceholder"), autocomplete: "off", spellcheck: "false" });
  input.value = value;
  input.addEventListener("input", () => onInput(input.value));

  const hintButtons = hints.map(text =>
    h("button", { class: "link-btn", type: "button", onclick: () => { input.value = text; onInput(text); input.focus(); } }, text));

  return h("form", { class: "search-field", role: "search", onsubmit: e => e.preventDefault() },
    h("label", { class: "search-field__label", for: "q" }, t("searchLabel")),
    input,
    h("p", { class: "search-hints" }, h("span", {}, t("searchTry")), ...hintButtons));
}
