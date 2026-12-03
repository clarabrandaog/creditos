import { h } from "../lib/dom.js";

// A big count with its label underneath, e.g. 12 sessões / em 3 montagens. one and many are the count's words.
export const Tally = ({ count, one, many, label }) =>
  h("p", { class: "tally" }, `${count} ${count === 1 ? one : many}`, h("span", { class: "tally__label" }, label));
