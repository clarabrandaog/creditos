import { h } from "../lib/dom.js";
import { fitLines, shrinkToFit } from "../lib/title.js";
import { safeSrc } from "../lib/utils.js";
import { t } from "../lib/i18n.js";

// Top of a profile, set like a poster: the headshot fills the frame and the name is the title panel at its foot,
// fitted line by line like the ticket. kind ("Elenco", "Equipe"...) is a small tag in the top corner.
// With no photo, the frame shows the person's initials in outline instead, so a profile without media still has a face.
export function ProfileHero({ name, kind, photo }) {
  const src = safeSrc(photo);
  const fitted = fitLines(name);
  const lines = fitted.map(line =>
    h("span", { class: `w profile-hero__line profile-hero__line--${line.wide ? "wide" : "narrow"}`, dataset: { t: line.text }, style: { fontSize: line.size } }, line.text));
  const heading = h("h1", { class: "profile-hero__name", "aria-label": name }, lines);
  shrinkToFit(heading, lines, fitted);

  return h("header", { class: `profile-hero${src ? "" : " profile-hero--no-photo"}` },
    h("div", { class: "profile-hero__frame" },
      src
        ? h("img", { class: "profile-hero__photo", src, alt: t("photoOf", name), loading: "eager", decoding: "async" })
        : h("span", { class: "profile-hero__initials", "aria-hidden": "true", dataset: { t: initials(name) } }, initials(name)),
      kind && h("p", { class: "profile-hero__kind" }, kind)),
    // the panel carries the border and padding, so the heading's own width is the room shrinkToFit measures
    h("div", { class: "profile-hero__panel" }, heading));
}

// "Stephen Schwartz" -> "SS", "Lin-Manuel Miranda" -> "LM". First letter of the first and last word.
export function initials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const first = [...words[0]][0];
  const last = words.length > 1 ? [...words[words.length - 1]][0] : "";
  return (first + last).toUpperCase();
}
