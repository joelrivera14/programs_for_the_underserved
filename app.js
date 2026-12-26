// Page text. English lives in index.html too, so the page reads well before this loads.
const TEXT = {
  en: {
    homeTitle: "¡Ponte las pilas! Scholarships for New York students",
    homeHeading: "Scholarships and grants for New York students",
    stemCard: "Science, technology, engineering and math",
    socialCard: "Psychology, social work, political science, economics and more",
    socialTitle: "Social science scholarships for New York students",
    socialIntro: "Find money for college in psychology, social work, political science, economics and other social sciences.",
    socialOnly: "Social sciences",
    lawOnly: "Law",
    healthOnly: "Health",
    healthCard: "Nursing, medicine, dental and other health careers",
    healthTitle: "Health scholarships for New York students",
    healthIntro: "Find money and programs for students interested in nursing, medicine, dental and other health careers.",
    lawCard: "Pre-law, criminal justice, forensics and law enforcement",
    lawTitle: "Law and criminal justice scholarships for New York students",
    lawIntro: "Find money and programs for students interested in law, criminal justice, forensics and law enforcement.",
    title: "STEM scholarships for New York students",
    intro: "Find money for college in science, technology, engineering and math.",
    searchLabel: "Search",
    levelLabel: "I am in",
    levelAny: "High school or college",
    levelHs: "High school (senior)",
    levelCollege: "College",
    majorLabel: "Major",
    majorAll: "All programs",
    stemOnly: "STEM",
    anyMajor: "Any major",
    major_computing: "Computer science and technology",
    major_engineering: "Engineering",
    major_math: "Math and statistics",
    major_biology: "Biology",
    major_physical: "Chemistry, physics and geology",
    major_environment: "Environmental and ocean science",
    major_nursing: "Nursing",
    major_medicine: "Pre-med and medicine",
    major_dentalpharmacy: "Dental and pharmacy",
    major_otherhealth: "Other health careers",
    major_teaching: "Math and science teaching",
    major_psychology: "Psychology",
    major_socialwork: "Social work",
    major_government: "Political science and international affairs",
    major_economics: "Economics",
    major_society: "Sociology, anthropology and related",
    major_prelaw: "Pre-law",
    major_criminaljustice: "Criminal justice and law enforcement",
    major_forensics: "Forensic science",
    latinoFilter: "Latino-focused",
    hs: "High school seniors",
    college: "College students",
    award: "Award",
    deadline: "Deadline",
    unconfirmed: "Next dates not confirmed",
    lastCycle: "Last cycle:",
    due: "due",
    closed: "Closed now",
    closedNote: "Check the official page for the next opening.",
    official: "Go to official page",
    verified: "Last verified",
    count: n => n === 1 ? "1 program" : `${n} programs`,
    none: "No programs match. Try clearing a filter.",
    error: "The programs could not load. Refresh the page, or open the site through a web server instead of double-clicking the file.",
    footer: "Rules and dates can change."
  },
  es: {
    homeTitle: "¡Ponte las pilas! Becas para estudiantes de Nueva York",
    homeHeading: "Becas y ayudas para estudiantes de Nueva York",
    stemCard: "Ciencias, tecnología, ingeniería y matemáticas",
    socialCard: "Psicología, trabajo social, ciencias políticas, economía y más",
    socialTitle: "Becas de ciencias sociales para estudiantes de Nueva York",
    socialIntro: "Encuentra dinero para estudiar psicología, trabajo social, ciencias políticas, economía y otras ciencias sociales.",
    socialOnly: "Ciencias sociales",
    lawOnly: "Derecho",
    healthOnly: "Salud",
    healthCard: "Enfermería, medicina, odontología y otras carreras de salud",
    healthTitle: "Becas de salud para estudiantes de Nueva York",
    healthIntro: "Encuentra dinero y programas para estudiantes interesados en enfermería, medicina, odontología y otras carreras de salud.",
    lawCard: "Derecho, justicia penal, ciencias forenses y fuerzas del orden",
    lawTitle: "Becas de derecho y justicia penal para estudiantes de Nueva York",
    lawIntro: "Encuentra dinero y programas para estudiantes interesados en derecho, justicia penal, ciencias forenses y fuerzas del orden.",
    title: "Becas STEM para estudiantes de Nueva York",
    intro: "Encuentra dinero para estudiar ciencias, tecnología, ingeniería y matemáticas.",
    searchLabel: "Buscar",
    levelLabel: "Estoy en",
    levelAny: "High school o universidad",
    levelHs: "High school (último año)",
    levelCollege: "Universidad",
    majorLabel: "Carrera",
    majorAll: "Todos los programas",
    stemOnly: "STEM",
    anyMajor: "Cualquier carrera",
    major_computing: "Informática y tecnología",
    major_engineering: "Ingeniería",
    major_math: "Matemáticas y estadística",
    major_biology: "Biología",
    major_physical: "Química, física y geología",
    major_environment: "Ciencias ambientales y oceánicas",
    major_nursing: "Enfermería",
    major_medicine: "Medicina y pre-med",
    major_dentalpharmacy: "Odontología y farmacia",
    major_otherhealth: "Otras carreras de salud",
    major_teaching: "Enseñanza de matemáticas y ciencias",
    major_psychology: "Psicología",
    major_socialwork: "Trabajo social",
    major_government: "Ciencias políticas y asuntos internacionales",
    major_economics: "Economía",
    major_society: "Sociología, antropología y afines",
    major_prelaw: "Derecho (pre-law)",
    major_criminaljustice: "Justicia penal y fuerzas del orden",
    major_forensics: "Ciencias forenses",
    latinoFilter: "Enfoque latino",
    hs: "Último año de high school",
    college: "Universitarios",
    award: "Monto",
    deadline: "Fecha límite",
    unconfirmed: "Próximas fechas sin confirmar",
    lastCycle: "Último ciclo:",
    due: "cierre",
    closed: "Cerrado por ahora",
    closedNote: "Consulta la página oficial para la próxima apertura.",
    official: "Ir a la página oficial",
    verified: "Última verificación",
    count: n => n === 1 ? "1 programa" : `${n} programas`,
    none: "Ningún programa coincide. Prueba quitar un filtro.",
    error: "No se pudieron cargar los programas. Actualiza la página o abre el sitio desde un servidor web en vez de hacer doble clic en el archivo.",
    footer: "Las reglas y fechas pueden cambiar."
  }
};

// Each page lists the programs that share one of its topics, plus those open to any major.
// A page picks its section with data-section on <body>. Without one, it is the STEM page.
const SECTIONS = {
  home: { title: "homeTitle" },
  stem: { title: "title", label: "stemOnly", topics: ["computing", "engineering", "math", "biology", "physical", "environment", "teaching"] },
  social: { title: "socialTitle", label: "socialOnly", topics: ["psychology", "socialwork", "government", "economics", "society"] },
  law: { title: "lawTitle", label: "lawOnly", topics: ["prelaw", "criminaljustice", "forensics"] },
  health: { title: "healthTitle", label: "healthOnly", topics: ["nursing", "medicine", "dentalpharmacy", "otherhealth"] }
};
const section = SECTIONS[document.body.dataset.section || "stem"];

const $ = id => document.getElementById(id);
let programs = null;
let failed = false;
let lang = (navigator.language || "en").startsWith("es") ? "es" : "en";
try {
  const saved = localStorage.getItem("lang");
  if (TEXT[saved]) lang = saved;
} catch { /* storage may be blocked */ }

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

// Read "2027-08-16" as a local date, so it never shifts by a day.
function toDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}
const formatDate = iso =>
  toDate(iso).toLocaleDateString(lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "short", day: "numeric" });

// Ignore capitals and accents when searching.
const normalize = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function isExpired(program) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return program.status === "confirmed" && toDate(program.deadline) < today;
}

// Related words for each field, in English and Spanish, without accents.
// Word beginnings work: "biolog" covers biology, biologist and biologia.
// To teach the search a new word, add it to a list here.
// Each program lists its fields under "topics" in programs.json.
const RELATED = {
  computing: ["codi", "code", "comput", "program", "software", "develop", "desarroll", "informatic", "web", "website", "app", "apps", "ai", "ia", "artificial intelligence", "inteligencia artificial", "machine learning", "data", "datos", "cyber", "ciber", "tech", "tecnolog", "game", "gaming", "videojuego", "robot", "python", "java", "javascript", "information systems", "computer science", "ciencias de la computacion", "data science", "ciencia de datos", "web design", "diseno web"],
  engineering: ["engineer", "ingenier", "mechanic", "mecanic", "electric", "civil", "industrial", "aerospac", "aeroespac", "robot", "tech", "tecnolog", "automat", "biomedic"],
  math: ["math", "matem", "statistic", "estadistic", "calculus", "calculo", "algebra", "data", "datos"],
  biology: ["biolog", "biotech", "biotec", "genetic", "microbio", "neurosci", "neurocien", "zoolog", "botan", "life science", "ciencias de la vida", "science", "ciencia"],
  physical: ["chemi", "quimic", "physics", "physicist", "fisic", "astronom", "geolog", "science", "ciencia"],
  environment: ["environment", "ambient", "ocean", "marine", "marin", "climat", "clima", "weather", "meteorolog", "ecolog", "sustainab", "sostenib", "geograph", "geograf", "science", "ciencia"],
  nursing: ["health", "salud", "nurs", "enfermer"],
  medicine: ["health", "salud", "medic", "doctor", "premed", "pre-med", "physician"],
  dentalpharmacy: ["health", "salud", "dental", "dentist", "odontolog", "pharma", "farmac"],
  otherhealth: ["health", "salud", "therap", "terapi", "physical therapy", "terapia fisica", "radiolog", "respirator", "nutrition", "nutricion", "dietetic", "optometr"],
  teaching: ["teach", "educat", "educac", "maestr", "docen", "ensen"],
  psychology: ["psycholog", "psicolog", "counsel", "consejer", "mental health", "salud mental", "behavior", "conducta", "social science", "social sciences", "ciencias sociales"],
  socialwork: ["social work", "trabajo social", "social worker", "human services", "servicios sociales", "social science", "social sciences", "ciencias sociales"],
  government: ["political science", "ciencias politicas", "politic", "government", "gobierno", "public policy", "politicas publicas", "public service", "servicio publico", "international relations", "relaciones internacionales", "social science", "social sciences", "ciencias sociales"],
  economics: ["economics", "economist", "economia", "social science", "social sciences", "ciencias sociales"],
  society: ["sociolog", "anthropolog", "antropolog", "geograph", "geograf", "ethnic studies", "estudios etnicos", "latino studies", "estudios latinos", "social science", "social sciences", "ciencias sociales"],
  prelaw: ["law", "derecho", "legal", "lawyer", "attorney", "abogad", "pre-law", "prelaw"],
  criminaljustice: ["criminolog", "criminal justice", "justicia penal", "police", "policia", "law enforcement", "fuerzas del orden"],
  forensics: ["forensic", "forens"],
  other: ["business", "negocio", "account", "contabil", "marketing", "finance", "finanz", "art", "arts", "arte", "artes", "music", "design", "diseno", "history", "historia", "english", "journalis", "periodis", "communicat", "comunicac"]
};
const PHRASES = Object.values(RELATED).flat().filter(term => term.includes(" "));
const FILLER = new Set(["a", "and", "the", "in", "for", "of", "to", "scholarship", "scholarships", "grant", "grants", "major", "majors", "student", "students", "y", "e", "de", "del", "la", "las", "el", "los", "en", "para", "beca", "becas", "carrera", "carreras", "estudiante", "estudiantes"]);

// Does a typed word belong to a related word? Phrases and short words must match exactly.
function isRelated(word, term) {
  if (word === term) return true;
  if (word.includes(" ")) return false;
  return (word.length >= 3 && term.startsWith(word)) || (term.length >= 4 && word.startsWith(term));
}

// "becas for machine learning" becomes ["machine learning"].
function searchTerms(text) {
  let rest = ` ${normalize(text).replace(/[^a-z0-9.-]+/g, " ").trim()} `;
  const terms = [];
  for (const phrase of PHRASES) {
    if (rest.includes(` ${phrase} `)) {
      terms.push(phrase);
      rest = rest.replace(` ${phrase} `, " ");
    }
  }
  return terms.concat(rest.split(" ").filter(word => word && !FILLER.has(word)));
}

function matchesSearch(program, terms) {
  const text = " " + normalize([
    program.name, program.organization,
    ...["en", "es"].flatMap(l => [program.summary[l], ...program.requirements[l]])
  ].join(" ")).replace(/[^a-z0-9.-]+/g, " ");
  // Programs open to any major cover every field.
  const topics = program.anyMajor ? Object.keys(RELATED) : program.topics || [];
  return terms.every(term =>
    text.includes(` ${term}`) || topics.some(topic => RELATED[topic].some(word => isRelated(term, word))));
}

function matches(program) {
  const level = $("level").value;
  const major = $("major").value;
  return !isExpired(program)
    && (program.anyMajor || (program.topics || []).some(topic => section.topics.includes(topic)))
    && (!level || program.levels.includes(level))
    && (!major || (major === "any" ? program.anyMajor : (program.topics || []).includes(major)))
    && matchesSearch(program, searchTerms($("search").value));
}

// Programs for this page's subject first, then any-major ones. Within each group:
// confirmed deadlines, then unconfirmed, then closed. Earliest date first.
const ORDER = { confirmed: 0, unconfirmed: 1, closed: 2 };
const sortDate = p => p.deadline || p.lastCycle?.close || "";
const compare = (a, b) => Boolean(a.anyMajor) - Boolean(b.anyMajor) || ORDER[a.status] - ORDER[b.status] || sortDate(a).localeCompare(sortDate(b));

function deadlineInfo(program) {
  const t = TEXT[lang];
  if (program.status === "confirmed") {
    const info = el("dd", "", formatDate(program.deadline));
    if (program.deadlineNote) info.append(el("span", "note", program.deadlineNote[lang]));
    return info;
  }
  if (program.status === "closed") return el("dd", "", t.closed, el("span", "note", t.closedNote));
  const { open, close } = program.lastCycle;
  const range = open ? `${formatDate(open)} – ${formatDate(close)}` : `${t.due} ${formatDate(close)}`;
  return el("dd", "", t.unconfirmed, el("span", "note", `${t.lastCycle} ${range}`));
}

function renderProgram(program) {
  const t = TEXT[lang];
  const tags = [program.anyMajor ? t.anyMajor : t[section.label], ...program.levels.map(level => t[level])];
  if (program.latinoFocused) tags.push(t.latinoFilter);

  const main = el("div", "",
    el("h2", "", program.name),
    el("p", "org", program.organization),
    el("p", "tags", tags.join(" · ")),
    el("p", "", program.summary[lang]),
    el("ul", "", ...program.requirements[lang].map(item => el("li", "", item)))
  );

  const link = el("a", "apply", t.official);
  link.href = program.url;
  link.target = "_blank";
  link.setAttribute("aria-label", `${t.official}: ${program.name}`);

  const side = el("div", "",
    el("dl", "facts",
      el("dt", "", t.deadline), deadlineInfo(program),
      el("dt", "", t.award), el("dd", "", program.award[lang])),
    link,
    el("p", "verified", `${t.verified}: ${formatDate(program.lastVerified)}`)
  );
  return el("article", "program", main, side);
}

function render() {
  const t = TEXT[lang];
  if (failed) { $("count").textContent = t.error; return; }
  if (!programs) return;
  const visible = programs.filter(matches).sort(compare);
  $("count").textContent = visible.length ? t.count(visible.length) : t.none;
  $("programs").replaceChildren(...visible.map(renderProgram));
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = TEXT[lang][section.title];
  document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = TEXT[lang][node.dataset.i18n]; });
  document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", button.dataset.lang === lang));
  render();
}

// Fill the Major list with this page's subjects. Names come from "major_" in TEXT.
if ($("major")) {
  $("major").lastElementChild.before(...section.topics.map(topic => {
    const option = el("option");
    option.value = topic;
    option.dataset.i18n = `major_${topic}`;
    return option;
  }));
}

document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.lang);
  try { localStorage.setItem("lang", lang); } catch { /* storage may be blocked */ }
}));
setLanguage(lang);

// The home page has no program list.
if ($("filters")) {
  $("filters").addEventListener("input", render);
  $("filters").addEventListener("submit", event => event.preventDefault());
  fetch("programs.json")
    .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
    .then(data => { programs = data; })
    .catch(error => { console.error(error); failed = true; })
    .then(render);
}
