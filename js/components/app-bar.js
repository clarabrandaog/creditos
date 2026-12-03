import { h } from "../lib/dom.js";
import { t, lang, locale, LANGS, langHref } from "../lib/i18n.js";

// Fills the static app bar in index.html in the interface language, and sets the page's lang and title to match.
// Adds the PT / EN switch: plain links to the current page in each language (they follow the route as it changes),
// so one can be copied and sent, e.g. to a crit in English.
export function AppBar(bar) {
  document.documentElement.lang = locale();
  document.title = t("pageTitle");
  bar.querySelector(".app-bar__name").textContent = t("appName");
  bar.querySelector(".app-bar__tag").textContent = t("appTag");

  const links = LANGS.map(value => h("a", {
    class: "app-bar__lang-link",
    lang: value === "pt" ? "pt-BR" : "en",
    "aria-current": value === lang() ? "true" : null,
  }, value.toUpperCase()));
  const point = () => links.forEach((link, i) => { link.href = langHref(LANGS[i]); });
  point();
  window.addEventListener("hashchange", point);
  bar.append(h("nav", { class: "app-bar__lang", "aria-label": t("langSwitch") }, links));
}
