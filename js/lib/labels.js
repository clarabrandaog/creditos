import { t } from "./i18n.js";

// Labels for the fixed vocabulary stored in the data (run types, styles, origin), in the interface language.
// The JSON keeps its original values. These only change what is shown. A value missing from the table is shown as stored.
const label = key => value => (value == null ? value : t(key)[value] ?? value);

export const runTypeLabel = label("runTypes");
export const styleLabel = label("styles");
export const originLabel = label("origins");
