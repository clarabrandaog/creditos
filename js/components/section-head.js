import { h } from "../lib/dom.js";

// A label that opens a section of a long page, e.g. "Últimas sessões".
export const SectionHead = ({ title }) => h("h2", { class: "section-head" }, title);
