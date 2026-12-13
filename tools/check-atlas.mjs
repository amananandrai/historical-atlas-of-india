// Checks the atlas's data: dynasties and rulers, styles and glossary (and their pictures), battles, schools of art, travellers, trade routes, tours and the eras' maps. Exits 1 on a problem.
//   node tools/check-atlas.mjs
import { existsSync, readFileSync } from 'node:fs';
import { ERAS } from '../js/timeline-data.js';
import { TMAP, project } from '../js/timeline-map.js';
import { landTest, curveOf, sampleLeg } from '../js/map/geo.js';
import { DYNASTIES, LANES } from '../js/atlas/dynasties.js';
import { STYLES, FAMILIES, TERMS } from '../js/atlas/styles.js';
import { BATTLES } from '../js/atlas/battles.js';
import { ART, ART_KINDS } from '../js/atlas/art.js';
import { COINS } from '../js/atlas/coins.js';
import { PORTRAITS } from '../js/atlas/portraits.js';
import { VIEWS } from '../js/atlas/views.js';
import { NOTES } from '../js/atlas/ruler-notes.js';
import { TRAVELLERS, ROUTES, pathsOf, isSeaPoint } from '../js/atlas/routes.js';
import { TOURS } from '../js/atlas/tours.js';
import { SOURCES } from '../js/atlas/sources.js';
import { ABOUT } from '../js/atlas/about.js';
import { POLITY, UNIT_RULES } from '../js/atlas/polities.js';
import { MONUMENTS } from '../js/monuments.js';
import { UI, NAMES, MAP_WORDS, ERAS as ERAS_HI } from '../js/i18n/hi.js';
import { TEXT } from '../js/i18n/hi-text.js';

const problems = [];
const bad = (msg) => problems.push(msg);
const monuments = new Set(MONUMENTS.map((m) => m.id));
const year = new Date().getFullYear();
const inFrame = (lat, lng) => lat > 4 && lat < 40 && lng > 58 && lng < 100;

const ids = new Set();
const unique = (kind, id) => { if (ids.has(`${kind}:${id}`)) bad(`${kind} ${id} appears twice`); ids.add(`${kind}:${id}`); };
const lanes = new Set(LANES.map((l) => l.id));

for (const d of DYNASTIES) {
  unique('dynasty', d.id);
  if (!lanes.has(d.lane)) bad(`dynasty ${d.id}: unknown lane ${d.lane}`);
  if (!(d.start < d.end) || d.end > year) bad(`dynasty ${d.id}: span ${d.start}–${d.end}`);
  for (const [name, lat, lng, from = d.start, to = d.end] of d.capitals) {
    if (!inFrame(lat, lng)) bad(`dynasty ${d.id}: capital ${name} out of the map`);
    if (from < d.start || to > d.end || from > to) bad(`dynasty ${d.id}: capital ${name} ${from}–${to} outside ${d.start}–${d.end}`);
  }
  for (const id of d.built || []) if (!monuments.has(id)) bad(`dynasty ${d.id}: no monument ${id}`);
  for (const r of d.rulers) {
    unique('ruler', r.id);
    // Regents and rulers counted from before the dynasty's own start get 30 years of grace.
    if (r.start < d.start - 30 || r.end > d.end || r.start > r.end) bad(`ruler ${r.id}: ${r.start}–${r.end} outside ${d.id} ${d.start}–${d.end}`);
    for (const id of r.built || []) if (!monuments.has(id)) bad(`ruler ${r.id}: no monument ${id}`);
  }
}

// Pictures: every monument's screenshot and every glossary picture is in img/ (tools/sync-monument-images.py).
const file = (path) => existsSync(new URL(`../${path}`, import.meta.url));
for (const m of MONUMENTS) if (!file(`img/monuments/${m.id}.webp`)) bad(`monument ${m.id}: no img/monuments/${m.id}.webp`);
for (const t of TERMS) {
  if (t.img && t.view) bad(`term ${t.id}: both img and view`);
  if (t.img && !file(`img/parts/${t.img}.jpg`)) bad(`term ${t.id}: no img/parts/${t.img}.jpg`);
  if (t.view && !monuments.has(t.view)) bad(`term ${t.id}: no monument ${t.view}`);
}

const families = new Set(FAMILIES.map((f) => f.id));
const terms = new Set(TERMS.map((t) => t.id));
const styled = new Map();
for (const s of STYLES) {
  unique('style', s.id);
  if (!families.has(s.family)) bad(`style ${s.id}: unknown family ${s.family}`);
  for (const t of s.terms) if (!terms.has(t)) bad(`style ${s.id}: unknown term ${t}`);
  for (const id of s.monuments) {
    if (!monuments.has(id)) bad(`style ${s.id}: no monument ${id}`);
    if (styled.has(id)) bad(`monument ${id} is in both ${styled.get(id)} and ${s.id}`);
    styled.set(id, s.id);
  }
}
for (const m of MONUMENTS) if (!styled.has(m.id)) bad(`monument ${m.id} has no style`);

const dynasties = new Set(DYNASTIES.map((d) => d.id));
for (const b of BATTLES) {
  unique('battle', b.id);
  if (!inFrame(b.lat, b.lng)) bad(`battle ${b.id} out of the map`);
  for (const d of b.dynasties || []) if (!dynasties.has(d)) bad(`battle ${b.id}: unknown dynasty ${d}`);
}

// Schools of art: dates, centres, links, and pictures only under an open licence.
const kinds = new Set(ART_KINDS.map((k) => k.id));
const styleIds = new Set(STYLES.map((x) => x.id));
const OPEN = ['CC0', 'Public domain'];
for (const a of ART) {
  unique('art', a.id);
  if (!kinds.has(a.kind)) bad(`art ${a.id}: unknown kind ${a.kind}`);
  if (!(a.start < a.end) || a.end > year) bad(`art ${a.id}: span ${a.start}–${a.end}`);
  if (!a.centres.length) bad(`art ${a.id}: no centres`);
  for (const [name, lat, lng] of a.centres) if (!inFrame(lat, lng)) bad(`art ${a.id}: centre ${name} out of the map`);
  if (!a.works.length) bad(`art ${a.id}: no works`);
  for (const w of a.works) {
    if (!w.name || !w.date || !w.where) bad(`art ${a.id}: a work lacks its name, date or place`);
    if (w.img && !(OPEN.includes(w.licence) && w.credit && /^https:\/\//.test(w.img) && /^https:\/\//.test(w.record || ''))) bad(`art ${a.id}: picture of “${w.name}” needs an https link, a credit, its museum record and a CC0 or public-domain licence`);
  }
  for (const d of a.dynasties || []) if (!dynasties.has(d)) bad(`art ${a.id}: unknown dynasty ${d}`);
  for (const s of a.styles || []) if (!styleIds.has(s)) bad(`art ${a.id}: unknown style ${s}`);
  for (const m of a.monuments || []) if (!monuments.has(m)) bad(`art ${a.id}: no monument ${m}`);
}

// Notes for the rulers from the list of kings: each for a ruler who is there.
const listedIds = new Set(DYNASTIES.flatMap((d) => d.rulers.filter((r) => r.listed).map((r) => r.id)));
for (const [id, note] of Object.entries(NOTES)) {
  if (!listedIds.has(id)) bad(`ruler note for ${id}: no such ruler from the list of kings`);
  if (!note || note.length > 260) bad(`ruler note for ${id}: empty or too long`);
}

// Rulers in paintings: each of a ruler who is there, its picture CC0 or public domain, with its record.
const rulerIds = new Set(DYNASTIES.flatMap((d) => d.rulers.map((r) => r.id)));
for (const p of PORTRAITS) {
  unique('portrait', p.id);
  if (!rulerIds.has(p.ruler)) bad(`portrait ${p.id}: no ruler ${p.ruler}`);
  if (!p.name || !p.date || !p.where) bad(`portrait ${p.id}: lacks its name, date or museum`);
  if (!(OPEN.includes(p.licence) && p.credit && /^https:\/\//.test(p.from || '') && /^https:\/\//.test(p.record || ''))) bad(`portrait ${p.id}: needs its source picture, a credit, its museum record and a CC0 or public-domain licence`);
  if (p.img !== `img/portraits/${p.id}.webp` || !file(p.img)) bad(`portrait ${p.id}: no ${p.img} (tools/sync-smithsonian-images.py)`);
}

// Old views of monuments: each of a monument that is there, CC0 or public domain, with its record and file.
for (const v of VIEWS) {
  unique('view', v.id);
  if (!monuments.has(v.monument)) bad(`view ${v.id}: no monument ${v.monument}`);
  if (!v.name || !v.date || !v.where) bad(`view ${v.id}: lacks its name, date or museum`);
  if (!(OPEN.includes(v.licence) && v.credit && /^https:\/\//.test(v.from || '') && /^https:\/\//.test(v.record || ''))) bad(`view ${v.id}: needs its source picture, a credit, its museum record and a CC0 or public-domain licence`);
  if (v.img !== `img/views/${v.id}.webp` || !file(v.img)) bad(`view ${v.id}: no ${v.img} (tools/sync-smithsonian-images.py)`);
}

// Coins: each in a known dynasty, within its span; its ruler of that dynasty; its picture under an open
// licence, with its museum record.
for (const c of COINS) {
  unique('coin', c.id);
  const d = DYNASTIES.find((x) => x.id === c.dynasty);
  if (!d) { bad(`coin ${c.id}: unknown dynasty ${c.dynasty}`); continue; }
  if (!(c.year >= d.start - 30 && c.year <= d.end)) bad(`coin ${c.id}: year ${c.year} outside the ${d.id} (${d.start}–${d.end})`);
  if (c.ruler && !d.rulers.some((r) => r.id === c.ruler)) bad(`coin ${c.id}: no ruler ${c.ruler} in the ${d.id}`);
  if (!c.name || !c.date || !c.about || !c.where) bad(`coin ${c.id}: lacks its name, date, note or museum`);
  // Wikimedia Commons pictures may also be CC BY or CC BY-SA, which need the author's name and a link to the licence.
  const attributed = /^CC BY(-SA)? [0-9.]+$/.test(c.licence) && /^https:\/\/creativecommons\.org\//.test(c.licenceUrl || '') && c.where === 'Wikimedia Commons';
  if (!((OPEN.includes(c.licence) || attributed) && c.credit && /^https:\/\//.test(c.record || ''))) bad(`coin ${c.id}: needs a credit, its record and an open licence (CC0, public domain, or CC BY / CC BY-SA with its link)`);
  // A museum's picture is linked; a Commons picture is the atlas's own copy of the file's thumbnail.
  if (c.where === 'Wikimedia Commons') {
    if (!/^https:\/\/thumb\.wikimedia\.org\//.test(c.from || '') || c.img !== `img/coins/${c.id}.webp` || !file(c.img)) bad(`coin ${c.id}: no ${c.img} from its Commons thumbnail (tools/sync-commons-coins.py)`);
  } else if (!/^https:\/\//.test(c.img || '')) bad(`coin ${c.id}: needs an https picture`);
}

// Travellers and trade routes: dates, places in the frame, links; and the lines themselves, tested on
// the curve the map draws. A sea leg (one with a `sea` point at either end) must keep off the land, but
// for the few pixels round a port; a leg by land must keep mostly to the land.
const land = landTest(TMAP.land);
const PORT = 9, RUN = 3, STEP = 1;          // map pixels: the reach of a port, and the longest sliver of land a sea lane may clip
function lineOk(what, pts, span) {
  if (pts.filter((p) => p[0]).length < 2) bad(`${what}: fewer than two places`);
  if (!pts[0][0] || !pts.at(-1)[0]) bad(`${what}: the line must start and end at a named place`);
  for (const [name, lat, lng, o = {}] of pts) {
    if (!inFrame(lat, lng)) bad(`${what}: ${name || `the point ${lat}, ${lng}`} out of the map`);
    if ((o.from != null && (o.from < span[0] || o.from > span[1])) || (o.to != null && (o.to < span[0] || o.to > span[1]))) bad(`${what}: ${name} is dated outside ${span[0]}–${span[1]}`);
  }
  const clean = pts.filter((p, i) => !i || p[1] !== pts[i - 1][1] || p[2] !== pts[i - 1][2]);
  const xy = clean.map(([, lat, lng]) => project(lat, lng));
  curveOf(xy).forEach((leg, i) => {
    const a = clean[i], b = clean[i + 1], bySea = isSeaPoint(a) || isSeaPoint(b);
    const ll = (p) => `${p[0] || ''} ${p[1]}, ${p[2]}`.trim();
    const near = (q, k) => !isSeaPoint(clean[k]) && Math.hypot(q[0] - xy[k][0], q[1] - xy[k][1]) <= PORT;
    const samples = sampleLeg(leg, STEP).filter((q) => !near(q, i) && !near(q, i + 1));
    if (bySea) {
      let run = 0, worst = 0, where = null;
      for (const q of samples) { run = land(q[0], q[1]) ? run + 1 : 0; if (run > worst) { worst = run; where = q; } }
      if (worst * STEP > RUN) bad(`${what}: the sea leg ${ll(a)} → ${ll(b)} crosses land for ${worst * STEP}px near ${(39 - where[1] / 20).toFixed(2)}, ${(59 + where[0] / TMAP.kx).toFixed(2)}`);
    } else if (samples.length) {
      const wet = samples.filter((q) => !land(q[0], q[1])).length / samples.length;
      if (wet > 0.25) bad(`${what}: the land leg ${ll(a)} → ${ll(b)} is ${Math.round(wet * 100)}% over water`);
    }
  });
}
for (const t of TRAVELLERS) {
  unique('traveller', t.id);
  if (!(t.start <= t.end) || t.end > year) bad(`traveller ${t.id}: span ${t.start}–${t.end}`);
  if (!t.account || !t.summary || !t.from) bad(`traveller ${t.id}: lacks its account, summary or origin`);
  lineOk(`traveller ${t.id}`, t.stops, [t.start, t.end]);
  for (const d of t.dynasties || []) if (!dynasties.has(d)) bad(`traveller ${t.id}: unknown dynasty ${d}`);
}
for (const r of ROUTES) {
  unique('route', r.id);
  if (!['land', 'sea'].includes(r.kind)) bad(`route ${r.id}: kind ${r.kind}`);
  if (!(r.start < r.end) || r.end > year) bad(`route ${r.id}: span ${r.start}–${r.end}`);
  for (const p of pathsOf(r)) {
    const from = p.from ?? r.start, to = p.to ?? r.end;
    if (!(from >= r.start && from < to && to <= r.end)) bad(`route ${r.id}: a line dated ${from}–${to}, outside ${r.start}–${r.end}`);
    lineOk(`route ${r.id}`, p.pts, [from, to]);
  }
  if (!pathsOf(r).some((p) => p.from == null || p.from === r.start)) bad(`route ${r.id}: no line from its first year`);
  for (const d of r.dynasties || []) if (!dynasties.has(d)) bad(`route ${r.id}: unknown dynasty ${d}`);
}
// Two roads of the same country do not overlap in time: the Grand Trunk Road takes over from the Uttarapatha.
{ const u = ROUTES.find((r) => r.id === 'uttarapatha'), g = ROUTES.find((r) => r.id === 'grand-trunk-road'); if (u && g && u.end >= g.start) bad('routes: the Uttarapatha and the Grand Trunk Road are both drawn in the same year'); }

// Every "seen at" link of the sources page goes somewhere real.
const known = { ruler: new Set(DYNASTIES.flatMap((d) => d.rulers.map((r) => r.id))), dynasty: dynasties, style: new Set(STYLES.map((x) => x.id)), battle: new Set(BATTLES.map((x) => x.id)), art: new Set(ART.map((x) => x.id)), traveller: new Set(TRAVELLERS.map((x) => x.id)), route: new Set(ROUTES.map((x) => x.id)), monument: monuments };
let sourceCount = 0;
for (const g of SOURCES) for (const it of g.items) {
  sourceCount++;
  for (const [h] of it.at || []) {
    const [kind, id] = h.split('/');
    if (id ? !(known[kind] && known[kind].has(id)) : !(/^-?\d+$/.test(kind) || ['glossary', 'styles', 'art', 'tours', 'sources', 'dynasties', 'coins'].includes(kind))) bad(`source ${it.id}: bad link #${h}`);
  }
}

// Tours: every step at a year on the slider, linked to something real, switching on real layers.
const spans = {
  ruler: new Map(DYNASTIES.flatMap((d) => d.rulers.map((r) => [r.id, [r.start, r.end]]))), dynasty: new Map(DYNASTIES.map((d) => [d.id, [d.start, d.end]])),
  battle: new Map(BATTLES.map((b) => [b.id, [b.year, b.year]])), art: new Map(ART.map((a) => [a.id, [a.start, a.end]])), style: new Map(STYLES.map((x) => [x.id, [x.start, year]])),
  traveller: new Map(TRAVELLERS.map((x) => [x.id, [x.start, x.end]])), route: new Map(ROUTES.map((x) => [x.id, [x.start, x.end]])), monument: new Map(MONUMENTS.map((m) => [m.id, [m.year, year]])),
};
const LAYERS = ['borders', 'monuments', 'capitals', 'battles', 'art', 'travellers', 'trade'];
for (const t of TOURS) {
  unique('tour', t.id);
  if (t.steps.length < 3) bad(`tour ${t.id}: fewer than three steps`);
  t.steps.forEach((s, i) => {
    if (!(s.year >= -3300 && s.year <= year)) bad(`tour ${t.id} step ${i + 1}: year ${s.year}`);
    if (i && s.year < t.steps[i - 1].year) bad(`tour ${t.id} step ${i + 1}: goes back in time`);
    if (s.open) { const [k, id] = s.open.split('/'); if (!(known[k] && known[k].has(id))) bad(`tour ${t.id} step ${i + 1}: bad link #${s.open}`); }
    // The step's year is one in which what it opens was there to see.
    if (s.open) {
      const [k, id] = s.open.split('/'), x = (spans[k] || new Map()).get(id);
      if (x && !(s.year >= x[0] && s.year <= x[1])) bad(`tour ${t.id} step ${i + 1}: ${s.open} is of ${x[0]}–${x[1]}, not ${s.year}`);
    }
    for (const l of s.layers || []) if (!LAYERS.includes(l)) bad(`tour ${t.id} step ${i + 1}: unknown layer ${l}`);
    // What a step adds is real and of its year: a monument built by then, a state on that year's map.
    for (const id of (s.show || {}).monuments || []) {
      const x = spans.monument.get(id);
      if (!x) bad(`tour ${t.id} step ${i + 1}: shows no monument ${id}`);
      else if (s.year < x[0]) bad(`tour ${t.id} step ${i + 1}: shows ${id}, of ${x[0]}, in ${s.year}`);
    }
    if ((s.show || {}).units) {
      const era = ERAS.find((e) => s.year < e.end) || ERAS.at(-1);
      const map = (era.maps || (era.map ? [era.map] : [])).reduce((cur, m) => ((m.from ?? era.start) <= s.year ? m : cur), null);
      const names = map && map.units ? new Set(JSON.parse(readFileSync(new URL(`../data/units/${map.units}.json`, import.meta.url), 'utf8')).units.map((u) => u[2])) : new Set();
      for (const u of s.show.units) if (!names.has(u)) bad(`tour ${t.id} step ${i + 1}: no province or state “${u}” on the map of ${s.year}`);
    }
  });
}

// Every era's map draws shapes that exist: an older border in its data/borders/ file, a set of
// provinces and states (data/units/) or a plate traced from Joppen (data/plates/).
const borderSets = {};
const borderSet = (f) => {
  try { return (borderSets[f] ??= JSON.parse(readFileSync(new URL(`../data/borders/${f}.json`, import.meta.url), 'utf8')).shapes); } catch { return {}; }
};
let mapCount = 0;
for (const e of ERAS) for (const m of e.maps || (e.map ? [e.map] : [])) {
  mapCount++;
  for (const [s] of m.fills || []) { const f = TMAP.borderFiles[s]; if (!f || !(s in borderSet(f))) bad(`era ${e.id}: no shape ${s} in data/borders/`); }
  if (m.units && !TMAP.unitSets.includes(m.units)) bad(`era ${e.id}: no provinces and states of ${m.units}`);
  if (m.plate && !TMAP.plateSets.includes(m.plate)) bad(`era ${e.id}: no plate ${m.plate}`);
}

// Every territory tied to a dynasty (js/atlas/polities.js) is one that a map draws, names real dynasties,
// and names none that had gone before the map begins or came after it ends.
{
  const spanOf = new Map(DYNASTIES.map((d) => [d.id, [d.start, d.end]]));
  const windows = new Map();          // key → [from, to] of the map that draws it
  for (const e of ERAS) (e.maps || (e.map ? [e.map] : [])).forEach((m, i, ms) => {
    const w = [m.from ?? e.start, (ms[i + 1] && ms[i + 1].from) ?? e.end];
    for (const [s] of m.fills || []) windows.set(s, w);
    if (m.plate) for (const u of JSON.parse(readFileSync(new URL(`../data/plates/${m.plate}.json`, import.meta.url), 'utf8')).units) windows.set(`${m.plate}/${u[2]}`, w);
  });
  for (const [key, list] of Object.entries(POLITY)) {
    const w = windows.get(key);
    if (!w) { bad(`polities: no map draws ${key}`); continue; }
    for (const entry of list) {
      const [id, from, to] = Array.isArray(entry) ? entry : [entry], s = spanOf.get(id);
      if (!s) { bad(`polities: ${key} names an unknown dynasty ${id}`); continue; }
      if (Math.max(s[0], from ?? -Infinity, w[0]) > Math.min(s[1], to ?? Infinity, w[1])) bad(`polities: ${id} never holds ${key} while its map (${w[0]}–${w[1]}) is shown`);
    }
  }
  for (const rules of Object.values(UNIT_RULES)) for (const list of Object.values(rules)) for (const id of list) if (!spanOf.has(id)) bad(`polities: unknown dynasty ${id} in the rules for provinces and states`);
}

// The Hindi covers every name and era, and every word of the interface that the page asks for; and
// nothing in it is left over.
const hindiNames = (what, items, names) => {
  const ids = new Set(items.map((x) => x.id));
  for (const id of ids) if (!names[id]) bad(`hindi: no name for the ${what} ${id}`);
  for (const id of Object.keys(names)) if (!ids.has(id)) bad(`hindi: a name for an unknown ${what} ${id}`);
};
hindiNames('monument', MONUMENTS, NAMES.monument);
hindiNames('dynasty', DYNASTIES, NAMES.dynasty);
hindiNames('ruler', DYNASTIES.flatMap((d) => d.rulers), NAMES.ruler);
hindiNames('style', STYLES, NAMES.style);
hindiNames('family', FAMILIES, NAMES.family);
hindiNames('lane', LANES, NAMES.lane);
for (const e of ERAS) {
  const h = ERAS_HI[e.id], maps = e.maps || (e.map ? [e.map] : []);
  if (!h) { bad(`hindi: no era ${e.id}`); continue; }
  for (const f of ['name', 'short', 'span', 'powers', 'change']) if (!h[f]) bad(`hindi: era ${e.id} has no ${f}`);
  if (h.dates.length !== e.dates.length) bad(`hindi: era ${e.id} has ${h.dates.length} dates, not ${e.dates.length}`);
  if (!!h.leadNote !== !!e.leadNote) bad(`hindi: era ${e.id}'s note on its monument`);
  if (h.maps.length !== maps.length) bad(`hindi: era ${e.id} has ${h.maps.length} maps, not ${maps.length}`);
  h.maps.forEach((m, i) => { if (!m.title || !m.certainty) bad(`hindi: era ${e.id} map ${i + 1} lacks its title or note`); });
  for (const m of maps) for (const w of [...(m.key || []).map(([, k]) => k), ...(m.fills || []).map(([, , n]) => n).filter(Boolean)]) if (!MAP_WORDS[w]) bad(`hindi: no map word for “${w}”`);
}
// Hindi descriptions (js/i18n/hi-text.js): every English description has its Hindi, field for field,
// and the Hindi names nothing that is not there.
const FIELDS = {
  dynasty: ['summary', 'builtAs'], ruler: ['note'], lane: ['note'], style: ['region', 'summary'], term: ['name', 'def'],
  battle: ['name', 'sides', 'result'], art: ['name', 'region', 'summary', 'look'], traveller: ['name', 'from', 'account', 'summary'],
  route: ['name', 'summary', 'goods'], tour: ['name', 'summary'], about: ['title', 'text'], monument: ['place', 'built'], coin: ['name', 'date', 'about'], portrait: ['name', 'date', 'artist'], view: ['name', 'date', 'artist'],
};
const LISTS = { art: ['works', ['name', 'date', 'where']], tour: ['steps', ['title', 'text']] };
function hindiText(kind, items) {
  const h = TEXT[kind] || {}, ids = new Set(items.map((x) => x.id));
  for (const id of Object.keys(h)) if (!ids.has(id)) bad(`hindi text: no ${kind} ${id}`);
  for (const x of items) {
    const t = h[x.id] || {};
    for (const f of FIELDS[kind]) if (x[f] && !t[f]) bad(`hindi text: ${kind} ${x.id} has no ${f}`);
    if (LISTS[kind]) {
      const [list, fs] = LISTS[kind], hs = t[list] || [];
      if (hs.length !== x[list].length) bad(`hindi text: ${kind} ${x.id} has ${hs.length} ${list}, not ${x[list].length}`);
      x[list].forEach((y, i) => { for (const f of fs) if (y[f] && !(hs[i] || {})[f]) bad(`hindi text: ${kind} ${x.id} ${list} ${i + 1} has no ${f}`); });
    }
  }
}
hindiText('dynasty', DYNASTIES);
hindiText('ruler', DYNASTIES.flatMap((d) => d.rulers));
hindiText('lane', LANES);
hindiText('style', STYLES);
hindiText('term', TERMS);
hindiText('battle', BATTLES);
hindiText('art', ART);
hindiText('traveller', TRAVELLERS);
hindiText('route', ROUTES);
hindiText('tour', TOURS);
hindiText('monument', MONUMENTS);
hindiText('coin', COINS);
hindiText('portrait', PORTRAITS);
hindiText('view', VIEWS);
hindiText('about', ABOUT);
if ((TEXT.sourceGroup || []).length !== SOURCES.length) bad(`hindi text: ${(TEXT.sourceGroup || []).length} source groups, not ${SOURCES.length}`);
SOURCES.forEach((g, i) => {
  const t = (TEXT.sourceGroup || [])[i] || {};
  if (!t.group) bad(`hindi text: source group ${i + 1} has no name`);
  if (g.note && !t.note) bad(`hindi text: source group ${i + 1} has no note`);
  for (const it of g.items) if (it.use && !(TEXT.source[it.id] || {}).use) bad(`hindi text: source ${it.id} has no use`);
});

// The interface words: the art kinds, the rulers' titles, and every T('...') and data-t of the page.
const words = new Set([...ART_KINDS.map((k) => k.name), ...DYNASTIES.flatMap((d) => d.rulers.map((r) => r.title).filter(Boolean))]);
const unescape = (s) => s.replace(/\\'/g, "'").replace(/&amp;/g, '&');
for (const f of ['../js/timeline.js', '../js/reference.js', '../js/atlas/search.js', '../js/i18n.js']) {
  for (const m of readFileSync(new URL(f, import.meta.url), 'utf8').matchAll(/\bT\(\s*'((?:[^'\\]|\\.)*)'/g)) words.add(unescape(m[1]));
}
for (const page of ['../index.html', '../reference.html']) {
  const html = readFileSync(new URL(page, import.meta.url), 'utf8');
  for (const m of html.matchAll(/<[^>]*\sdata-t(?=[\s>])[^>]*>([^<]*)</g)) words.add(unescape(m[1].trim()));
  for (const m of html.matchAll(/<[^>]*data-t-attr="([^"]+)"[^>]*>/g)) for (const a of m[1].split(' ')) { const v = m[0].match(new RegExp(`\\s${a}="([^"]*)"`)); if (v) words.add(unescape(v[1])); }
}
for (const w of words) if (!(w in UI)) bad(`hindi: no interface word for “${w}”`);
for (const w of Object.keys(UI)) if (!words.has(w)) bad(`hindi: the interface word “${w}” is not used`);

const rulers = DYNASTIES.reduce((n, d) => n + d.rulers.length, 0);
console.log(`${DYNASTIES.length} dynasties, ${rulers} rulers, ${STYLES.length} styles, ${TERMS.length} terms, ${BATTLES.length} battles, ${ART.length} schools of art, ${COINS.length} coins, ${PORTRAITS.length} paintings of rulers, ${VIEWS.length} old views, ${TRAVELLERS.length} travellers, ${ROUTES.length} trade routes, ${TOURS.length} tours, ${sourceCount} sources, ${mapCount} era maps`);
// exitCode rather than exit(), so that a long report is not cut off when piped.
if (problems.length) {
  console.log(problems.map((p) => `  ${p}`).join('\n'));
  process.exitCode = 1;
} else console.log('all good');
