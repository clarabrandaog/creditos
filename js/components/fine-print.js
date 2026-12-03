import { h } from "../lib/dom.js";
import { t } from "../lib/i18n.js";

export const FinePrint = () => h("p", { class: "fine-print" }, t("finePrint"));
