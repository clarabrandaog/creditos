import { h } from "../lib/dom.js";
import { links } from "../router.js";
import { personCredits } from "../domain/credits.js";
import { ProfileHero } from "../components/profile-hero.js";
import { Bio } from "../components/bio.js";
import { CareerSnapshot } from "../components/career-snapshot.js";
import { MediaGallery } from "../components/media-gallery.js";
import { SectionHead } from "../components/section-head.js";
import { CreditShow } from "../components/credit-show.js";
import { ProductionBlock } from "../components/production-block.js";
import { NightList, nightTags } from "../components/night-list.js";
import { PageActions } from "../components/page-actions.js";
import { BackButton } from "../components/back-button.js";
import { FinePrint } from "../components/fine-print.js";

// Profile, set as a poster (option B): headshot and name, bio and link, the career as one sentence, the media gallery,
// then every show a person is credited on, each run they were part of, and every night they were on.
// person.photo and person.media are optional: without them the hero shows initials and the gallery its empty state.
export function PersonView(store, person) {
  const credits = personCredits(store, person.id);
  const kind = credits.cast && credits.crew ? "Elenco e equipe" : credits.cast ? "Elenco" : credits.crew ? "Equipe" : "Pessoa";
  const aliases = person.aliases ?? [];

  const shows = credits.shows.map(({ show, roles, productions }) => CreditShow({
    title: show.title,
    href: links.show(show.id),
    roles,
    children: productions.length
      ? productions.map(({ production, roles: runRoles, nights }) => ProductionBlock({
          production,
          level: 3,
          children: nights.length
            ? NightList(nights.map(({ performance, role, note }) => ({
                href: links.night(show.id, performance.id),
                performance,
                changed: Boolean(note),
                details: [role, note, ...nightTags(performance, production)].filter(Boolean),
              })))
            : h("p", { class: "production__empty" }, `${runRoles.join(" · ")}. Nenhuma sessão registrada para esta montagem ainda.`),
        }))
      : h("p", { class: "production__empty" }, "Crédito no próprio espetáculo, portanto em todas as suas montagens."),
  }));

  const showCount = credits.shows.length;
  return h("div", { class: "view" },
    BackButton(),
    ProfileHero({ name: person.name, kind, photo: person.photo }),
    aliases.length > 0 && h("p", { class: "profile-hero__aliases" }, `Também aparece nos créditos como ${aliases.join(", ")}`),
    Bio({ text: person.bio, link: person.link }),
    showCount > 0 && CareerSnapshot({ latest: latestWork(credits), showCount, nightCount: credits.nightCount }),
    MediaGallery({ media: person.media, name: person.name }),
    SectionHead({ title: "Espetáculos" }),
    shows.length ? shows : h("p", { class: "results__empty" }, "Nenhum crédito registrado para esta pessoa ainda."),
    PageActions([{ href: "#/", label: "Voltar à busca" }]),
    FinePrint());
}

// What the snapshot sentence names: the role on the person's most recent night and that night's show.
// With no nights logged (a show-level credit, or a run with no nights yet), the first credited show and its first role.
function latestWork(credits) {
  if (credits.latest) {
    const { role, show, performance } = credits.latest;
    return { role, show, href: links.show(show.id), date: performance.date };
  }
  const { show, roles } = credits.shows[0];
  return { role: roles[0], show, href: links.show(show.id) };
}
