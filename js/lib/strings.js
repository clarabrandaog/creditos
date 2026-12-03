// Every interface string, in Brazilian Portuguese (pt) and English (en), side by side so a missing translation shows.
// Plain text, or a function for text that takes values (counts, names, dates). Read through t() in lib/i18n.js.
// Data values (show titles, names, roles as logged) are never translated here, except the fixed vocabulary at the end.

const count = (one, many) => n => `${n} ${n === 1 ? one : many}`;

export const STRINGS = {
  // the page, the app bar and the home headline
  pageTitle:      { pt: "Créditos: quem estava em cartaz?", en: "Credits: who was on tonight?" },
  appName:        { pt: "quem estava em cartaz?", en: "who was on tonight?" },
  appTag:         { pt: "toda função, toda sessão", en: "every role, every night" },
  heroLines:      { pt: ["Quem", "estava", "em", "cartaz?"], en: ["Who", "was", "on", "tonight?"] },
  heroLabel:      { pt: "Quem estava em cartaz?", en: "Who was on tonight?" },
  langSwitch:     { pt: "Idioma", en: "Language" },
  finePrint:      { pt: "Este é um protótipo. Espetáculos e nomes ainda não são precisos.", en: "This is a prototype. Shows and names are not yet accurate." },
  loadFailed:     { pt: msg => `Não foi possível carregar os dados. Se você abriu o index.html direto do disco, inicie um servidor local (veja o README). ${msg}`,
                    en: msg => `Could not load the data. If you opened index.html straight from disk, start a local server instead (see README). ${msg}` },
  fileFailed:     { pt: (name, status) => `Não foi possível carregar ${name}.json (${status})`, en: (name, status) => `Could not load ${name}.json (${status})` },

  // links and buttons used on several pages
  back:           { pt: "← Voltar", en: "← Back" },
  backToSearch:   { pt: "Voltar à busca", en: "Back to search" },
  more:           { pt: "Mais", en: "More" },

  // search
  searchLabel:    { pt: "Busque um espetáculo, um teatro, uma pessoa ou uma função.", en: "Search a show, a venue, a person, or a role." },
  searchPlaceholder: { pt: "digite aqui", en: "type here" },
  searchTry:      { pt: "Tente", en: "Try" },
  matches:        { pt: count("resultado", "resultados"), en: count("match", "matches") },
  noMatch:        { pt: q => `Nada encontrado para "${q}". Acentos e maiúsculas são ignorados. Tente um primeiro nome, uma função ou parte de um título.`,
                    en: q => `No match for "${q}". Accents and capitals are ignored. Try a first name, a role or part of a title.` },
  clearSearch:    { pt: "Limpar a busca", en: "Clear search" },

  // what a card or result is
  kindPerformance:{ pt: "Sessão", en: "Performance" },
  kindProduction: { pt: "Montagem", en: "Production" },
  kindShow:       { pt: "Espetáculo", en: "Show" },
  kindPerson:     { pt: "Pessoa", en: "Person" },
  kindRole:       { pt: "Função", en: "Role" },
  latestPerformances: { pt: "Últimas sessões", en: "Latest performances" },
  noNightsYet:    { pt: "nenhuma sessão registrada ainda", en: "no nights logged yet" },
  noRunsYet:      { pt: "nenhuma montagem ainda", en: "no productions yet" },
  credits:        { pt: count("crédito", "créditos"), en: count("credit", "credits") },
  onRecord:       { pt: count("pessoa registrada", "pessoas registradas"), en: n => `${n} on record` },

  // counts
  nights:         { pt: count("sessão", "sessões"), en: count("night", "nights") },
  night:          { pt: "sessão", en: "night" },
  nightsWord:     { pt: "sessões", en: "nights" },
  runs:           { pt: count("montagem", "montagens"), en: count("production", "productions") },
  people:         { pt: count("pessoa", "pessoas"), en: count("person", "people") },
  shows:          { pt: count("espetáculo", "espetáculos"), en: count("show", "shows") },
  changes:        { pt: count("alteração", "alterações"), en: count("change", "changes") },
  changesToCompany: { pt: n => `${n} ${n === 1 ? "alteração" : "alterações"} no elenco e equipe`, en: n => `${n} ${n === 1 ? "change" : "changes"} to the company` },

  // the raffle on the home page
  drawHeading:    { pt: "Não sabe o que ver?", en: "Not sure what to see?" },
  drawLabel:      { pt: "Sorteio de espetáculos", en: "Show raffle" },
  drawAgain:      { pt: "Sortear outro espetáculo", en: "Draw another show" },
  seeShow:        { pt: title => `${title}: ver espetáculo`, en: title => `${title}: see the show` },
  drawn:          { pt: title => `Sorteado: ${title}`, en: title => `Drawn: ${title}` },

  // the end credits on the home page
  rollHeading:    { pt: "Depois que as luzes apagam", en: "After the lights go down" },
  rollLabel:      { pt: "Créditos finais", en: "End credits" },
  rollWindow:     { pt: "Créditos da sessão", en: "Credits of the night" },
  pause:          { pt: "Pausar", en: "Pause" },
  resume:         { pt: "Continuar", en: "Resume" },
  nextNight:      { pt: "Próxima sessão", en: "Next night" },
  rollEnd:        { pt: "fim", en: "the end" },
  rollNow:        { pt: (title, sub) => `Créditos de ${title}, ${sub}`, en: (title, sub) => `Credits for ${title}, ${sub}` },
  cast:           { pt: "Elenco", en: "Cast" },

  // the ticket stub and the company under it
  ticketLabel:    { pt: "Canhoto do ingresso", en: "Ticket stub" },
  stampWas:       { pt: "Eu assisti", en: "I saw it" },
  stampWant:      { pt: "Eu queria assistir", en: "I wanted to see it" },
  holdHint:       { pt: "Segure para carimbar", en: "Press and hold to stamp" },
  holdLabel:      { pt: label => `Segure para marcar: ${label}`, en: label => `Press and hold to mark: ${label}` },
  ticketDate:     { pt: "Data", en: "Date" },
  ticketTime:     { pt: "Horário", en: "Curtain" },
  ticketNumber:   { pt: n => `Nº ${n}`, en: n => `No. ${n}` },
  nightNumber:    { pt: n => `nº ${n}`, en: n => `no. ${n}` },
  companyLabel:   { pt: "Elenco e equipe desta sessão", en: "Company of this performance" },
  wereOn:         { pt: n => (n === 1 ? "estava nesta sessão" : "estavam nesta sessão"), en: n => (n === 1 ? "was on this night" : "were on this night") },
  returnStub:     { pt: "Devolver o canhoto", en: "Return the stub" },
  everyNightOf:   { pt: title => `Todas as sessões de ${title}`, en: title => `Every night of ${title}` },
  replacing:      { pt: name => `No lugar de ${name}`, en: name => `On for ${name}` },
  addedTonight:   { pt: "Entrou nesta sessão", en: "Added tonight" },
  preview:        { pt: "Pré-estreia", en: "Preview" },
  matinee:        { pt: "Matinê", en: "Matinee" },

  // a production run
  ranFromTo:      { pt: (from, to) => `de ${from} a ${to}`, en: (from, to) => `${from} to ${to}` },
  openedRunning:  { pt: date => `estreou em ${date}, em cartaz`, en: date => `opened ${date}, still running` },
  productionN:    { pt: n => `montagem ${n}`, en: n => `production ${n}` },
  noNightsInRun:  { pt: "Nenhuma sessão registrada para esta montagem ainda.", en: "No nights logged for this run yet." },

  // the show page
  premiere:       { pt: "Estreia", en: "Premiere" },
  style:          { pt: "Estilo", en: "Style" },
  origin:         { pt: "Origem", en: "Origin" },
  jukebox:        { pt: "jukebox", en: "jukebox" },
  acts:           { pt: "Atos", en: "Acts" },
  language:       { pt: "Idioma", en: "Language" },
  composers:      { pt: () => "Composição", en: n => (n === 1 ? "Composer" : "Composers") },
  credited:       { pt: "Nos créditos", en: "Credited" },
  acrossRuns:     { pt: n => `em ${n} ${n === 1 ? "montagem" : "montagens"}`, en: n => `across ${n} ${n === 1 ? "production" : "productions"}` },
  latestNight:    { pt: "Última sessão", en: "Latest night" },
  latestNights:   { pt: "Últimas sessões", en: "Latest nights" },
  productions:    { pt: "Montagens", en: "Productions" },
  runCompany:     { pt: n => `elenco e equipe de ${n}`, en: n => `company of ${n}` },
  showCompany:    { pt: n => `Elenco e equipe desta montagem (${n})`, en: n => `Company of this run (${n})` },
  hideCompany:    { pt: "Ocultar elenco e equipe", en: "Hide the company" },
  noRunsForShow:  { pt: "Nenhuma montagem registrada para este espetáculo ainda.", en: "No productions logged for this show yet." },

  // a person's profile
  castAndCrew:    { pt: "Elenco e equipe", en: "Actor and crew" },
  actor:          { pt: "Elenco", en: "Actor" },
  crew:           { pt: "Equipe", en: "Crew" },
  alsoCredited:   { pt: names => `Também aparece nos créditos como ${names}`, en: names => `Also credited as ${names}` },
  about:          { pt: "Sobre", en: "About" },
  readMore:       { pt: "Ler mais", en: "Read more" },
  readLess:       { pt: "Ler menos", en: "Read less" },
  career:         { pt: "Trajetória", en: "Career" },
  latestWork:     { pt: "Último trabalho", en: "Latest work" },
  roleOn:         { pt: " em ", en: " on " },
  gallery:        { pt: "Galeria", en: "Gallery" },
  galleryEmpty:   { pt: name => `Nenhuma foto ainda. Quando ${name} assumir este perfil, as fotos de cena e bastidores aparecem aqui.`,
                    en: name => `No photos yet. Once ${name} takes over this profile, stage and backstage photos show up here.` },
  photoOf:        { pt: name => `Foto de ${name}`, en: name => `Photo of ${name}` },
  showsHeading:   { pt: "Espetáculos", en: "Shows" },
  showLevelCredit:{ pt: "Crédito no próprio espetáculo, portanto em todas as suas montagens.", en: "Credited on the show itself, so on every production of it." },
  noCredits:      { pt: "Nenhum crédito registrado para esta pessoa ainda.", en: "No credits logged for this person yet." },

  // dates: fixed month names, so a date reads the same in every browser
  months:         { pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
                    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },

  // the fixed vocabulary stored in the data (lib/labels.js). The JSON keeps its own values; these change only what is shown.
  runTypes:       { pt: { broadway: "Broadway", "off-broadway": "Off-Broadway", touring: "turnê" },
                    en: { broadway: "Broadway", "off-broadway": "Off-Broadway", touring: "tour" } },
  styles:         { pt: { Contemporary: "Contemporâneo", Historical: "Histórico", Comedy: "Comédia" },
                    en: {} },
  origins:        { pt: { original: "Original", adaptation: "Adaptação" }, en: { original: "Original", adaptation: "Adaptation" } },
};
