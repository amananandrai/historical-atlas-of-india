// The atlas in English or in Hindi (हिन्दी). Hindi covers the interface, the thirteen eras and the
// names of the monuments, dynasties, rulers and styles (js/i18n/hi.js), and every description
// (js/i18n/hi-text.js); only citations and licence terms stay in English.
// ?lang=hi or ?lang=en in the address chooses, and the choice is remembered in the browser. The Hindi
// is fetched only when it is chosen.
function chosen() {
  try {
    const asked = new URLSearchParams(location.search).get('lang');
    if (asked === 'hi' || asked === 'en') { localStorage.setItem('atlas-lang', asked); return asked; }
    return localStorage.getItem('atlas-lang') === 'hi' ? 'hi' : 'en';
  } catch (e) { return 'en'; }          // a private window, or no browser at all
}
export const LANG = typeof location === 'undefined' ? 'en' : chosen();
export const HI = LANG === 'hi';
const [{ UI, NAMES, MAP_WORDS, ERAS: ERAS_HI }, { TEXT }] = HI ? await Promise.all([import('./i18n/hi.js'), import('./i18n/hi-text.js')]) : [{ UI: {} }, {}];

// The interface's words. The English is the key; {name} in it is filled in from `vars`.
export const T = (en, vars = {}) => ((HI && UI[en]) || en).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

// A year as a reader expects it: "250 BCE" or "250 ई.पू.", "400 CE" or "400 ई.", "1605".
export const yearText = (y) => (y < 0 ? `${-y} ${T('BCE')}` : y < 1000 ? `${y} ${T('CE')}` : `${y}`);

// In Hindi, the names of monuments, dynasties, rulers, styles and lanes, and the eras' text, take the
// place of the English, which is kept as `en` so that search still finds the English names.
export function localise({ monuments = [], dynasties = [], rulers = [], styles = [], families = [], lanes = [], artKinds = [], eras = [], mapsOf = () => [], terms = [], battles = [], art = [], travellers = [], routes = [], tours = [], sources = [], coins = [], portraits = [], views = [], about = [] }) {
  if (!HI) return;
  // The descriptions: each field that TEXT gives replaces the English. A name or a place replaced here
  // keeps its English as `en` or `enPlace`, so that search still finds it.
  const put = (x, t) => {
    if (!t) return;
    for (const [f, v] of Object.entries(t)) {
      if (Array.isArray(v)) { (x[f] || []).forEach((y, i) => put(y, v[i])); continue; }
      if (f === 'name' && x.en === undefined) x.en = x.name;
      if (f === 'place') x.enPlace = x.place;
      x[f] = v;
    }
  };
  const text = (items, kind) => { for (const x of items) put(x, TEXT[kind][x.id]); };
  text(dynasties, 'dynasty');
  text(dynasties.flatMap((d) => d.rulers), 'ruler');
  text(rulers, 'ruler');
  text(lanes, 'lane');
  text(styles, 'style');
  text(terms, 'term');
  text(battles, 'battle');
  text(art, 'art');
  text(travellers, 'traveller');
  text(routes, 'route');
  text(tours, 'tour');
  text(monuments, 'monument');
  text(coins, 'coin');
  text(portraits, 'portrait');
  text(views, 'view');
  text(about, 'about');
  sources.forEach((g, i) => { put(g, TEXT.sourceGroup[i]); for (const it of g.items) put(it, TEXT.source[it.id]); });
  const rename = (items, names) => { for (const x of items) if (names[x.id]) { x.en = x.name; x.name = names[x.id]; } };
  rename(monuments, NAMES.monument);
  rename(dynasties, NAMES.dynasty);
  rename(dynasties.flatMap((d) => d.rulers), NAMES.ruler);
  rename(rulers, NAMES.ruler);
  rename(styles, NAMES.style);
  rename(families, NAMES.family);
  rename(lanes, NAMES.lane);
  for (const k of artKinds) k.name = T(k.name);
  for (const e of eras) {
    const h = ERAS_HI[e.id];
    if (!h) continue;
    e.en = e.name;
    for (const f of ['name', 'short', 'span', 'powers', 'change', 'dates', 'leadNote']) if (h[f]) e[f] = h[f];
    mapsOf(e).forEach((m, i) => {
      if (h.maps[i]) Object.assign(m, h.maps[i]);
      for (const k of m.key || []) k[1] = MAP_WORDS[k[1]] || k[1];
      for (const f of m.fills || []) if (f[2]) f[2] = MAP_WORDS[f[2]] || f[2];
    });
  }
}

// The page's own words: elements marked data-t have their text, and data-t-attr the attributes it
// names, put into Hindi.
export function localisePage(doc) {
  if (!HI) return;
  doc.documentElement.lang = 'hi';
  for (const n of doc.querySelectorAll('[data-t]')) n.textContent = T(n.textContent.trim());
  for (const n of doc.querySelectorAll('[data-t-attr]')) for (const a of n.dataset.tAttr.split(' ')) n.setAttribute(a, T(n.getAttribute(a)));
}
