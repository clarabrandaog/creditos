import { STRINGS } from "./strings.js";

// The interface language. Brazilian Portuguese by default; "?lang=en" in the address gives English.
// Only the address decides, nothing is stored, so a shared link always opens in the language it names.
// Switching language reloads the page (see LangSwitch), so the language is fixed for the life of the page.
export const LANGS = ["pt", "en"];
const LOCALES = { pt: "pt-BR", en: "en-US" };

const fromAddress = () => {
  if (typeof location === "undefined") return "pt";          // tests run in Node
  const asked = new URLSearchParams(location.search).get("lang");
  return LANGS.includes(asked) ? asked : "pt";
};

let current = fromAddress();
export const lang = () => current;
export const locale = () => LOCALES[current];
// for tests only: the app never changes language without a reload
export const setLang = value => { if (LANGS.includes(value)) current = value; };

// t("key") gives the text in the current language. Entries that take values are functions: t("nights", 3) -> "3 sessões".
// A key missing from strings.js shows as the key itself, so a gap is visible instead of blank.
export function t(key, ...args) {
  const entry = STRINGS[key];
  const text = entry?.[current] ?? entry?.pt;
  if (text === undefined) return key;
  return typeof text === "function" ? text(...args) : text;
}

// The address of the current page in another language, keeping the route: "?lang=en#/show/wicked".
export const langHref = value => `${value === "pt" ? location.pathname : `?lang=${value}`}${location.hash}`;
