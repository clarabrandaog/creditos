import { norm, sortByName, latest } from "../lib/utils.js";
import { links } from "../router.js";
import { runTypeLabel } from "../lib/labels.js";

// Turns the store into searchable items:
//   { type: "show" | "person" | "role", kind: "Espetáculo" | "Pessoa" | "Função", label, terms, sub, rows, href? }
// Shows link to their show page. People link to their profile.
// Roles carry rows to expand in place, each row linking to that person.
// Credits are derived here from productions and performances, never stored on a person.
export function buildIndex(store) {
  const credits = {};   // personId -> [{ name: production label, role }]
  const byRole = {};    // role -> [{ personId, label }]
  const add = (personId, label, role) => {
    const mine = (credits[personId] ??= []);
    const holders = (byRole[role] ??= []);
    if (!mine.some(c => c.name === label && c.role === role)) mine.push({ name: label, role });
    if (!holders.some(x => x.personId === personId && x.label === label)) holders.push({ personId, label });
  };

  store.shows.forEach(show => (show.composers ?? []).forEach(id => add(id, show.title, "Composição")));
  store.productions.forEach(production => {
    if (!store.show(production.show)) return;
    const label = store.productionLabel(production);
    production.roster.forEach(entry => add(entry.person, label, entry.role));
  });
  store.performances.forEach(night => {
    const production = store.production(night.production);
    if (!production || !store.show(production.show)) return;
    const label = store.productionLabel(production);
    (night.changes ?? []).forEach(change => add(change.person, label, change.role));
  });

  return [
    ...store.shows.map(show => {
      const run = latest(store.productionsOf(show.id), p => p.number);
      return {
        type: "show",
        kind: "Espetáculo",
        label: show.title,
        terms: run ? [show.title, run.venue, run.city, run.runType, runTypeLabel(run.runType)] : [show.title],
        href: links.show(show.id),
        rows: [],
        sub: run ? `${run.venue}, ${run.city} · ${runTypeLabel(run.runType)}` : "nenhuma montagem ainda" };
    }),
    ...store.people.map(person => {
      const mine = credits[person.id] ?? [];
      return { type: "person", kind: "Pessoa", label: person.name, terms: [person.name, ...(person.aliases ?? [])], href: links.person(person.id),
               sub: `${mine.length} ${mine.length === 1 ? "crédito" : "créditos"}`, rows: sortByName(mine) };
    }),
    ...Object.entries(byRole).map(([role, holders]) => ({
      type: "role", kind: "Função", label: role, terms: [role], sub: `${holders.length} ${holders.length === 1 ? "pessoa registrada" : "pessoas registradas"}`,
      rows: sortByName(holders.map(x => ({ name: store.personName(x.personId), role: x.label, href: links.person(x.personId) }))),
    })),
  ];
}

// Matches names, spelling variants, titles and roles. Swap for a real search call when there is a backend.
export function searchIndex(index, query) {
  const q = norm(query.trim());
  return q ? index.filter(item => item.terms.some(term => norm(term).includes(q))) : [];
}
