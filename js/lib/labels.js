// Brazilian Portuguese labels for the fixed vocabulary stored in the data (run types, styles, origin).
// The JSON keeps its original values. These only change what is shown. A value missing here is shown as stored.

const RUN_TYPES = { broadway: "Broadway", "off-broadway": "Off-Broadway", touring: "turnê" };

const STYLES = {
  Contemporary: "Contemporâneo", Historical: "Histórico", Comedy: "Comédia",
  Pop: "Pop", "Hip-hop": "Hip-hop", Jazz: "Jazz", Folk: "Folk", Rock: "Rock",
};

const ORIGINS = { original: "Original", adaptation: "Adaptação" };

const label = table => value => (value == null ? value : table[value] ?? value);

export const runTypeLabel = label(RUN_TYPES);
export const styleLabel = label(STYLES);
export const originLabel = label(ORIGINS);
