import { h } from "../lib/dom.js";
import { formatDate, sortByName } from "../lib/utils.js";
import { styleLabel, originLabel } from "../lib/labels.js";
import { links } from "../router.js";
import { productionName } from "../data/store.js";
import { showOverview } from "../domain/credits.js";
import { PageHead } from "../components/page-head.js";
import { Facts } from "../components/facts.js";
import { Tally } from "../components/tally.js";
import { SectionHead } from "../components/section-head.js";
import { Entry } from "../components/entry.js";
import { ProductionBlock } from "../components/production-block.js";
import { NightList, nightTags, nightNumber } from "../components/night-list.js";
import { Disclosure } from "../components/disclosure.js";
import { RowList } from "../components/row-list.js";
import { PageActions } from "../components/page-actions.js";
import { BackButton } from "../components/back-button.js";
import { FinePrint } from "../components/fine-print.js";

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// How a run is titled on this page: its run type, plus its number when another run of the show has the same type.
function runTitles(runs) {
  const names = runs.map(({ production }) => productionName(production));
  return new Map(runs.map(({ production }, i) => [production.id,
    names.filter(name => name === names[i]).length > 1 ? `${names[i]} ${production.number}` : names[i]]));
}

// The latest night of one run, as a performance card like the home page. Opens that night's stub.
function latestCard(show, title, { production, performance }) {
  const changes = (performance.changes ?? []).length;
  return Entry({
    type: "performance",
    tag: "Sessão",
    kind: [formatDate(performance.date), nightNumber(performance)].filter(Boolean).join(" · "),
    label: title,
    sub: [`${performance.venue ?? production.venue}, ${performance.city ?? production.city}`,
          performance.preview && "pré-estreia", performance.matinee && "matinê",
          changes && plural(changes, "alteração", "alterações")].filter(Boolean).join(" · "),
    href: links.night(show.id, performance.id),
  });
}

// One run: where and when, its counts, every night, then the company behind a toggle.
function runBlock(store, show, title, { production, nights }) {
  const company = sortByName(production.roster.map(entry => ({
    name: store.personName(entry.person), role: entry.role, href: links.person(entry.person),
  })));
  const rows = nights.map(performance => {
    const changes = (performance.changes ?? []).length;
    return {
      href: links.night(show.id, performance.id),
      performance,
      changed: changes > 0,
      details: [...nightTags(performance, production), changes && `${plural(changes, "alteração", "alterações")} no elenco e equipe`].filter(Boolean),
    };
  });

  return ProductionBlock({
    production,
    title,
    level: 3,
    meta: [plural(nights.length, "sessão", "sessões"), `elenco e equipe de ${company.length}`, production.language?.toUpperCase()].filter(Boolean),
    children: [
      nights.length ? NightList(rows) : h("p", { class: "production__empty" }, "Nenhuma sessão registrada para esta montagem ainda."),
      company.length > 0 && Disclosure({
        openLabel: `Elenco e equipe desta montagem (${company.length})`,
        closeLabel: "Ocultar elenco e equipe",
        content: RowList(company, { variant: "row-list--dashed" }),
      }),
    ],
  });
}

// Show page: an aggregate of the piece. Its facts and totals, the latest night of every run
// (each opens its stub), then every production with its nights and company.
export function ShowView(store, show) {
  const { runs, latestNights, nightCount, peopleCount } = showOverview(store, show.id);
  const titles = runTitles(runs);

  const composers = (show.composers ?? []).map(id => h("a", { class: "link-btn", href: links.person(id) }, store.personName(id)));
  const facts = Facts([
    ["Estreia", show.premiereYear],
    ["Estilo", styleLabel(show.style)],
    ["Origem", show.origin && originLabel(show.origin) + (show.jukebox ? ", jukebox" : "")],
    ["Atos", show.acts],
    ["Idioma", show.originalLanguage?.toUpperCase()],
    ["Composição", composers],
    ["Nos créditos", peopleCount ? plural(peopleCount, "pessoa", "pessoas") : null],
  ]);

  return h("div", { class: "view" },
    BackButton(),
    PageHead({ kind: `Espetáculo · ${show.genre ?? ""}`.replace(/ · $/, ""), title: show.title, sub: show.synopsis }),
    facts,
    Tally({ count: nightCount, one: "sessão", many: "sessões", label: `em ${plural(runs.length, "montagem", "montagens")}` }),

    latestNights.length > 0 && [
      SectionHead({ title: latestNights.length === 1 ? "Última sessão" : "Últimas sessões" }),
      h("ul", { class: "entry-list entry-list--stubs entry-list--compact" }, latestNights.map(night => latestCard(show, titles.get(night.production.id), night))),
    ],

    SectionHead({ title: "Montagens" }),
    runs.length ? runs.map(run => runBlock(store, show, titles.get(run.production.id), run)) : h("p", { class: "results__empty" }, "Nenhuma montagem registrada para este espetáculo ainda."),

    PageActions([{ href: "#/", label: "Voltar à busca" }]),
    FinePrint());
}
