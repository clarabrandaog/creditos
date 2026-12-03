import { h } from "../lib/dom.js";
import { safeSrc } from "../lib/utils.js";

// A person's photos: the first one large, the rest in a column beside it, then rows of three.
// media: [{ src, alt?, caption? }]. Items without a safe src are skipped.
// With nothing to show, the same grid is drawn as dashed placeholders with a note, so the page shows
// where the gallery will go once the professional adds their own media.
export function MediaGallery({ media = [], name }) {
  const items = media.map(item => ({ ...item, src: safeSrc(item.src) })).filter(item => item.src);

  if (!items.length) {
    return h("section", { class: "gallery gallery--empty", "aria-label": "Galeria" },
      h("h2", { class: "section-head" }, "Galeria"),
      h("div", { class: "gallery__grid" },
        h("div", { class: "gallery__item gallery__placeholder" },
          h("p", { class: "gallery__note" }, `Nenhuma foto ainda. Quando ${name} assumir este perfil, as fotos de cena e bastidores aparecem aqui.`)),
        h("div", { class: "gallery__item gallery__placeholder", "aria-hidden": "true" }),
        h("div", { class: "gallery__item gallery__placeholder", "aria-hidden": "true" })));
  }

  return h("section", { class: "gallery", "aria-label": "Galeria" },
    h("h2", { class: "section-head" }, "Galeria"),
    h("ul", { class: "gallery__grid" }, items.map(({ src, alt, caption }) =>
      h("li", { class: "gallery__item" },
        h("figure", { class: "gallery__figure" },
          h("img", { class: "gallery__img", src, alt: alt ?? caption ?? `Foto de ${name}`, loading: "lazy", decoding: "async" }),
          caption && h("figcaption", { class: "gallery__caption" }, caption))))));
}
