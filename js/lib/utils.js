// Small pure helpers. No DOM in here.
import { t, locale } from "./i18n.js";

// lowercase and strip accents, so "lucia" matches "Lúcia"
export const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// sort rows A to Z by .name, in the interface language's alphabetical order
export const sortByName = rows => rows.slice().sort((a, b) => a.name.localeCompare(b.name, locale()));

// the item with the highest key, or undefined for an empty list
export const latest = (list, key) => list.slice().sort((a, b) => (key(a) < key(b) ? 1 : -1))[0];

// "2026-09-12" -> "12 set 2026" / "12 Sep 2026". Fixed month names (strings.js), so it reads the same in every browser.
export const formatDate = iso => {
  const [year, month, day] = iso.split("-");
  return `${day} ${t("months")[Number(month) - 1]} ${year}`;
};

// An image address from the data: a full http(s) URL, or a path inside this site ("assets/people/x.jpg").
// Anything else (javascript:, data:, //other.host) gives null.
export function safeSrc(src) {
  if (typeof src !== "string" || !src.trim()) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith("//")) return safeLink(src)?.href ?? null;
  return src;
}

// A full http(s) address as a URL, otherwise null, so a bad value in the data never becomes a javascript: link.
export function safeLink(url) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed : null;
  } catch { return null; }
}
