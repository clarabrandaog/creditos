import { h } from "../lib/dom.js";
import { safeLink } from "../lib/utils.js";
import { t } from "../lib/i18n.js";

// A person's bio and their one link, side by side and bottom-aligned (stacked on a phone). text: blank lines start a new paragraph.
// A long bio is clamped to a few lines with a "Ler mais" / "Read more" toggle, shown only when the text is actually cut off.
// The link is labelled with its site name ("example.com"). Returns null when there is nothing to show.
export function Bio({ text, link }) {
  const url = link && safeLink(link);
  const paragraphs = (text ?? "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  if (!paragraphs.length && !url) return null;

  const body = paragraphs.length > 0 && h("div", { class: "bio__text bio__text--clamped", id: "bio-text" }, paragraphs.map(p => h("p", {}, p)));
  const toggle = body && h("button", { class: "link-btn bio__toggle", type: "button", "aria-expanded": "false", "aria-controls": "bio-text", hidden: true }, t("readMore"));
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.textContent = open ? t("readMore") : t("readLess");
      body.classList.toggle("bio__text--clamped", open);
    });
    // Once on the page (and again once the font loads), show the toggle only if the clamp hides something.
    const check = () => { if (body.isConnected) toggle.hidden = body.scrollHeight <= body.clientHeight + 1; };
    requestAnimationFrame(check);
    document.fonts?.ready.then(check);
  }

  return h("section", { class: "bio", "aria-label": t("about") },
    body && h("div", { class: "bio__main" }, body, toggle),
    url && h("a", { class: "link-btn bio__link", href: url.href, target: "_blank", rel: "noopener noreferrer" },
      `${url.hostname.replace(/^www\./, "")} ↗`));
}
