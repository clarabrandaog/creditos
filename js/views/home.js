import { h } from "../lib/dom.js";
import { buildIndex, searchIndex } from "../domain/search-index.js";
import { Hero } from "../components/hero.js";
import { SearchField } from "../components/search-field.js";
import { Entry } from "../components/entry.js";
import { FinePrint } from "../components/fine-print.js";
import { ShowDraw } from "../components/show-draw.js";
import { CreditsRoll } from "../components/credits-roll.js";
import { nightCredits } from "../domain/credits.js";
import { links } from "../router.js";
import { formatDate } from "../lib/utils.js";
import { runTypeLabel, styleLabel } from "../lib/labels.js";

const HINTS = ["Wicked", "stage manager", "Gershwin Theatre"];
let lastQuery = "";   // survives a trip to a stub page and back

// With no query: one performance card per show for its most recent night, newest first, labelled
// "Sessão" with that night's date and venue (a touring night may have its own).
// A show with no nights has nothing to open but its show page, so it gets a show card, last.
function latestPerformances(store) {
  return store.shows.map(show => {
    const night = store.latestPerformance(show.id);
    if (!night) return { type: "show", tag: "Espetáculo", kind: "nenhuma sessão registrada ainda", label: show.title, sub: "", href: links.show(show.id), date: "" };
    const production = store.production(night.production);
    const venue = night.venue ?? production.venue;
    const city = night.city ?? production.city;
    return { type: "performance", tag: "Sessão", kind: [formatDate(night.date), night.time].filter(Boolean).join(" · "), label: show.title, sub: `${venue}, ${city} · ${runTypeLabel(production.runType)}`,
             href: links.night(show.id, night.id), date: `${night.date} ${night.time ?? ""}` };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

// Every show for the raffle, with one line of details: "2003 · Contemporâneo · 6 montagens".
function drawableShows(store) {
  return store.shows.map(show => {
    const runs = store.productionsOf(show.id).length;
    return {
      title: show.title,
      href: links.show(show.id),
      meta: [show.premiereYear, styleLabel(show.style), runs && `${runs} ${runs === 1 ? "montagem" : "montagens"}`].filter(Boolean).join(" · "),
    };
  });
}

// End credits for the latest night of every show, newest night first: "Wicked", "15 mar 2026 · Gershwin Theatre, New York".
function creditReels(store) {
  return store.shows.map(show => ({ show, night: store.latestPerformance(show.id) }))
    .filter(({ night }) => night)
    .sort((a, b) => `${b.night.date} ${b.night.time ?? ""}`.localeCompare(`${a.night.date} ${a.night.time ?? ""}`))
    .map(({ show, night }) => {
      const production = store.production(night.production);
      return {
        title: show.title,
        sub: `${formatDate(night.date)} · ${night.venue ?? production.venue}, ${night.city ?? production.city}`,
        href: links.night(show.id, night.id),
        credits: nightCredits(store, show, production, night).map(({ label, people }) => ({
          label, people: people.map(p => ({ name: p.name, href: links.person(p.person) })),
        })),
      };
    });
}

// Home: hero, search field, then either the show raffle, the end credits and the latest performances (empty query) or matching results.
// Latest performance cards open that night's stub. In results, shows open their show page.
export function HomeView(store) {
  const index = buildIndex(store);
  const latest = latestPerformances(store);
  const status = h("p", { class: "results__status", "aria-live": "polite" });
  const list = h("ul", { class: "entry-list" });

  const update = query => {
    lastQuery = query;
    const searching = query.trim() !== "";
    const found = searching ? searchIndex(index, query) : latest;
    list.className = `entry-list entry-list--${searching ? "lines" : "stubs"}`;
    if (draw) draw.hidden = searching;
    if (roll) roll.hidden = searching;
    // with no query it is a section head like the raffle's and the credits'; while searching, a plain count
    status.className = `results__status${searching ? "" : " section-head"}`;
    status.textContent = !searching ? "Últimas sessões" : found.length ? `${found.length} ${found.length > 1 ? "resultados" : "resultado"}` : "";
    list.replaceChildren(...(found.length
      ? found.map(Entry)
      : [h("li", { class: "results__empty" },
          `Nada encontrado para "${query.trim()}". Acentos e maiúsculas são ignorados. Tente um primeiro nome, uma função ou parte de um título.`,
          h("br"),
          h("button", { class: "link-btn results__clear", type: "button", onclick: clear }, "Limpar a busca"))]));
  };
  // Empties the field and goes back to the latest performances, keeping focus in the field.
  const clear = () => {
    const input = field.querySelector("input");
    input.value = "";
    update("");
    input.focus();
  };

  const draw = ShowDraw({ shows: drawableShows(store) });
  const roll = CreditsRoll({ reels: creditReels(store) });
  const field = SearchField({ value: lastQuery, hints: HINTS, onInput: update });
  update(lastQuery);
  return h("div", { class: "view view--home" }, Hero(), field, draw, roll, status, list, FinePrint());
}
