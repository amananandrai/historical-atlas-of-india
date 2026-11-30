// The atlas page (index.html): a map of the subcontinent that changes with a year slider.
// Each era shows its borders, a short history, the dynasties ruling in the chosen year, its battles,
// its schools of art, travellers and trade routes, and a pin for every monument standing by that year
// (a pin opens the monument's 3D model on the monuments site). Rulers, dynasties, styles, battles,
// schools of art, travellers and routes open in the side card, each at its own address: #ruler/akbar,
// #dynasty/chola, #style/mughal, #battle/plassey, #art/pahari, #traveller/xuanzang, #route/silk-road,
// Guided tours step through the map at #tour/<id>/<step>. The homepage (#home) and the section pages
// (#dynasties, #styles, #monuments, #battles, #art, #tours, #glossary, #sources) fill the window in place
// of the map; see "the homepage and the section pages" below.
import { MONUMENTS, MONUMENTS_SITE } from './monuments.js';
import { icon } from './icons.js';
import { ERAS } from './timeline-data.js';
import { TMAP, project } from './timeline-map.js';
import { DYNASTIES, LANES, RULERS, reigningAt, capitalsAt, reignsOf, rulerAt } from './atlas/dynasties.js';
import { FAMILIES, STYLES, TERMS, styleOf } from './atlas/styles.js';
import { BATTLES } from './atlas/battles.js';
import { ART, ART_KINDS, artOf, artAt } from './atlas/art.js';
import { COINS, coinsOf } from './atlas/coins.js';
import { PORTRAITS, portraitsOf } from './atlas/portraits.js';
import { VIEWS, viewsOf } from './atlas/views.js';
import { TRAVELLERS, ROUTES, routesOf, pathsAt, pathsOf, stopAt, isStop, placesOf } from './atlas/routes.js';
import { smoothPath } from './map/geo.js';
import { TOURS } from './atlas/tours.js';
import { SOURCES, NOT_YET, ISSUES } from './atlas/sources.js';
import { buildIndex, search, parseYear } from './atlas/search.js';
import { HI, T, yearText as formatYear, localise, localisePage } from './i18n.js';

// In Hindi, the names, the eras' text and every description are put in place before anything is drawn.
localise({ monuments: MONUMENTS, dynasties: DYNASTIES, rulers: RULERS, styles: STYLES, families: FAMILIES, lanes: LANES, artKinds: ART_KINDS, eras: ERAS, mapsOf: (e) => e.maps || (e.map ? [e.map] : []),
  terms: TERMS, battles: BATTLES, art: ART, travellers: TRAVELLERS, routes: ROUTES, tours: TOURS, sources: SOURCES, coins: COINS, portraits: PORTRAITS, views: VIEWS });
localisePage(document);

const TYPES = { sacred: T('Temples & shrines'), fort: T('Forts & palaces'), memorial: T('Tombs & memorials'), civic: T('Civic & engineering') };
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text != null) e.textContent = text;
  return e;
};
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NOW = ERAS.at(-1).end;

// The title in the reader's language with the other below it, and the switch between English and Hindi,
// which goes to the same address in the other language.
const langLink = $('nav-lang');
if (HI) {
  $('atlas-title').textContent = T('Historical Atlas of India');
  Object.assign($('atlas-subtitle'), { textContent: 'Historical Atlas of India', lang: 'en' });
  Object.assign(langLink, { textContent: 'English', lang: 'en', hreflang: 'en' });
  langLink.setAttribute('aria-label', T('Read the atlas in English'));
}
langLink.addEventListener('click', (ev) => { ev.preventDefault(); location.href = `${location.pathname}?lang=${HI ? 'en' : 'hi'}${location.hash}`; });

// A span of years as a reader expects it: "321–185 BCE", "c. 320–550 CE", "1628–1658".
function spanText(a, b, c) {
  const p = c ? T('c. ') : '';
  if (a === b) return p + formatYear(a);
  if (b < 0) return `${p}${-a}–${-b} ${T('BCE')}`;
  if (a < 0) return `${p}${-a} ${T('BCE')} – ${b} ${T('CE')}`;
  if (b < 1000) return `${p}${a}–${b} ${T('CE')}`;
  return `${p}${a}–${b >= NOW ? T('today') : b}`;
}

/* ---------- indexes ---------- */
const byId = new Map(MONUMENTS.map((m) => [m.id, m]));
const dynastyById = new Map(DYNASTIES.map((d) => [d.id, d]));
const rulerById = new Map(RULERS.map((r) => [r.id, r]));
const styleById = new Map(STYLES.map((s) => [s.id, s]));
const termById = new Map(TERMS.map((t) => [t.id, t]));
const battleById = new Map(BATTLES.map((b) => [b.id, b]));
const artById = new Map(ART.map((a) => [a.id, a]));
const travellerById = new Map(TRAVELLERS.map((t) => [t.id, t]));
const routeById = new Map(ROUTES.map((r) => [r.id, r]));
const tourById = new Map(TOURS.map((t) => [t.id, t]));
// Who built each monument: the ruler in whose reign it rose, or else the dynasty.
const builder = new Map();
for (const d of DYNASTIES) {
  for (const id of d.built || []) if (!builder.has(id)) builder.set(id, { dynasty: d });
  for (const r of d.rulers) for (const id of r.built || []) builder.set(id, { ruler: r, dynasty: d });
}
// A ruler's reigns as text: "1966–1977, 1980–1984".
const reignText = (r) => reignsOf(r).map(([a, b]) => spanText(a, b, r.c)).join(', ');
// A dynasty's reigns as a strip of bars, one per reign, stacked where reigns overlap (a regent and a king,
// a viceroy under an empress); a ruler with a note is drawn darker, and each bar opens its ruler.
function reignChart(d, year) {
  const W = 320, rowH = 8, gap = 3, rs = [...d.rulers].sort((p, q) => p.start - q.start || p.end - q.end);
  if (rs.length < 2) return '';
  const a = Math.min(d.start, rs[0].start), b = Math.max(d.end, ...rs.map((r) => r.end));
  const x = (y) => (((y - a) / Math.max(1, b - a)) * W).toFixed(1);
  const ends = [], row = new Map();
  for (const r of rs) { let i = ends.findIndex((e) => e <= r.start); if (i < 0) i = ends.length; ends[i] = r.end; row.set(r, i); }
  const H = ends.length * (rowH + gap) + 14;
  const bars = rs.map((r) => `<a href="#ruler/${r.id}"><title>${esc(r.name)}, ${esc(reignText(r))}</title>${reignsOf(r).map(([s, e]) => `<rect class="${r.note ? 'noted' : ''}" x="${x(s)}" y="${row.get(r) * (rowH + gap)}" width="${Math.max(1.5, x(e) - x(s)).toFixed(1)}" height="${rowH}" rx="1.5"/>`).join('')}</a>`).join('');
  const now = year >= a && year <= b ? `<line class="now" x1="${x(year)}" x2="${x(year)}" y1="0" y2="${H - 12}"/>` : '';
  return `<figure class="reigns"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T('Reigns of the {dynasty}', { dynasty: d.name }))}">${bars}${now}
    <text x="0" y="${H - 2}">${esc(formatYear(a))}</text><text x="${W}" y="${H - 2}" text-anchor="end">${esc(formatYear(b))}</text></svg>
    <figcaption>${T('Each bar is a reign; the darker ones are rulers with a note.')}</figcaption></figure>`;
}
const rulerItem = (r) => `<li><a href="#ruler/${r.id}">${esc(r.name)}</a> <span>${esc(reignText(r))}</span></li>`;

/* ---------- the slider's scale ---------- */
// Every era gets an equal stretch of the slider, so three years of Partition are as easy to reach
// as eighteen centuries of the Indus cities. STEP positions to an era.
const STEP = 100, MAX = ERAS.length * STEP;
const eraAt = (pos) => Math.min(ERAS.length - 1, Math.floor(pos / STEP));
const yearAt = (pos) => {
  const i = eraAt(pos), e = ERAS[i];
  return Math.round(e.start + ((pos - i * STEP) / STEP) * (e.end - e.start));
};
const clampYear = (y) => Math.max(ERAS[0].start, Math.min(NOW, y));
const posOf = (year) => {
  const y = clampYear(year);
  let i = ERAS.findIndex((e) => y < e.end);
  if (i < 0) i = ERAS.length - 1;
  const e = ERAS[i];
  return Math.round(i * STEP + ((y - e.start) / (e.end - e.start)) * STEP);
};

/* ---------- layers ---------- */
const layers = { borders: true, monuments: true, capitals: false, battles: true, art: false, travellers: false, trade: false };
try { Object.assign(layers, JSON.parse(localStorage.getItem('atlas-layers') || '{}')); } catch (e) { /* private window */ }
let styleFilter = null;          // a style id: only its monuments are pinned

/* ---------- the map ---------- */
const svg = $('tl-map');
svg.setAttribute('viewBox', `0 0 ${TMAP.width} ${TMAP.height}`);
svg.innerHTML = `
  <defs>
    <pattern id="hatch-a" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch a" x1="0" y1="0" x2="0" y2="6"/></pattern>
    <pattern id="hatch-b" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line class="hatch b" x1="0" y1="0" x2="0" y2="6"/></pattern>
    <pattern id="hatch-c" width="6" height="6" patternUnits="userSpaceOnUse"><line class="hatch c" x1="0" y1="0" x2="6" y2="0"/></pattern>
    <pattern id="hatch-d" width="6" height="6" patternUnits="userSpaceOnUse"><line class="hatch d" x1="0" y1="0" x2="0" y2="6"/></pattern>
  </defs>
  <path class="land" d="${TMAP.land}"/>
  <g id="tl-fills"></g>
  <path class="rivers" d="${TMAP.rivers}"/>
  <path class="today" d="${TMAP.indiaToday}"><title>${T('India’s boundary today')}</title></path>
  <g id="tl-labels"></g>
  <g id="tl-routes"></g>
  <g id="tl-journeys"></g>
  <g id="tl-capitals"></g>
  <g id="tl-art"></g>
  <g id="tl-battles"></g>
  <g id="tl-pins"></g>`;
const fillsG = $('tl-fills'), labelsG = $('tl-labels'), pinsG = $('tl-pins'), capitalsG = $('tl-capitals'), battlesG = $('tl-battles'), artG = $('tl-art'), routesG = $('tl-routes'), journeysG = $('tl-journeys');
const todayPath = svg.querySelector('.today');
const tip = $('tl-tip');

function showTip(anchor, html) {
  tip.innerHTML = html;
  tip.hidden = false;
  const r = anchor.getBoundingClientRect(), host = tip.parentElement.getBoundingClientRect();
  const left = Math.min(host.width - tip.offsetWidth - 8, Math.max(8, r.left - host.left + 12));
  const top = r.top - host.top - tip.offsetHeight - 8;
  tip.style.left = `${left}px`;
  tip.style.top = `${top < 8 ? r.bottom - host.top + 8 : top}px`;
}
const hideTip = () => { tip.hidden = true; };
function withTip(node, html) {
  const on = () => showTip(node, html());
  node.addEventListener('pointerenter', on);
  node.addEventListener('pointerleave', hideTip);
  node.addEventListener('focus', on);
  node.addEventListener('blur', hideTip);
  return node;
}

const pins = MONUMENTS.map((m) => {
  const [x, y] = project(m.lat, m.lng);
  const a = el('a', { href: `${MONUMENTS_SITE}/#${m.id}`, class: `pin t-${m.type}`, 'aria-label': T('{name}, {place}, {built}. Open the 3D model', { name: m.name, place: m.place, built: m.built }) });
  a.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 3 }));
  const st = styleOf(m.id), by = builder.get(m.id);
  withTip(a, () => `<strong>${esc(m.name)}</strong><span>${esc(m.place)} · ${esc(m.built)}</span>`
    + `<span>${esc(st ? st.name : TYPES[m.type])}${by ? ` · ${esc(by.ruler ? T('under {ruler}', { ruler: by.ruler.name }) : by.dynasty.builtAs || by.dynasty.name)}` : ''}</span><span>${T('Open in 3D')}</span>`);
  return { m, a, circle: a.firstChild, style: st && st.id };
}).sort((p, q) => p.m.year - q.m.year);

// An era has one map, or several (`maps`), each from its year `from` on: the Republic is drawn as it
// was on Republic Day 1950, after the States Reorganisation Act of 1956, and today.
const mapsOf = (e) => e.maps || (e.map ? [e.map] : []);
const mapAt = (e, year) => mapsOf(e).reduce((cur, m) => ((m.from ?? e.start) <= year ? m : cur), null);
const keyG = $('tl-key');

// Shapes fetched the first time a map needs them: the older eras' borders (data/borders/; which file
// holds each shape is in TMAP.borderFiles), the provinces and states of 1939 onwards (`units`,
// data/units/) and the snapshots traced from Joppen's plates (`plate`, data/plates/).
const sets = {};
const setOf = (map) => (map.units ? `units/${map.units}` : map.plate ? `plates/${map.plate}` : null);
const filesOf = (map) => [...new Set([...(map.fills || []).map(([s]) => TMAP.borderFiles[s] && `borders/${TMAP.borderFiles[s]}`), setOf(map)].filter(Boolean))];
const whenLoaded = [];          // redraws to run when a set arrives
function fetchSets(map) {
  for (const path of filesOf(map)) {
    sets[path] ??= fetch(`data/${path}.json`).then((r) => r.json()).then((d) => {
      Object.assign(TMAP.shapes, d.shapes);
      sets[path] = d.units || [];
      for (const redraw of whenLoaded) redraw(path);
    }).catch(() => { delete sets[path]; });       // tried again the next time the map is drawn
  }
}

// Draws a map's borders, labels and key into a target: the main map, or one side of the compare view.
function paint(to, map) {
  to.fills.replaceChildren();
  to.labels.replaceChildren();
  if (to.key) { to.key.replaceChildren(); to.key.hidden = !(map && map.key); }
  // India's boundary today stays as a dashed reference, unless the map is drawn from it.
  to.today.style.display = map && (map.units || (map.fills || []).some(([s]) => s === 'india')) ? 'none' : '';
  if (!map) return;
  fetchSets(map);
  // `units` or `plate` names a set of shapes, each with its label point.
  const set = setOf(map), units = set && Array.isArray(sets[set]) ? sets[set] : [];
  const fills = [...(map.fills || []), ...units.map(([shape, cls, name, note]) => [shape, cls, note && note !== name && note !== 'main' ? `${name} (${note})` : name])];
  for (const [shape, cls, name] of fills) {
    if (!TMAP.shapes[shape]) continue;            // still on its way
    const g = el('g', { class: `polity ${cls}` });
    g.appendChild(el('path', { class: 'tint', d: TMAP.shapes[shape] }));
    g.appendChild(el('path', { class: 'hatched', d: TMAP.shapes[shape], fill: `url(#hatch-${cls})` }));
    g.appendChild(el('title', {}, name));
    to.fills.appendChild(g);
  }
  const unitLabels = units.filter((u) => u.length > 4 && !(map.unlabelled || []).includes(u[2]))
    .map(([, cls, name, note, lat, lng]) => [name, lat, lng, map.plate ? (note === 'main' ? 'main' : 'in') : (map.unitKinds || {})[cls] || 'unit']);
  for (const [name, lat, lng, kind] of [...unitLabels, ...(map.labels || [])]) {
    const [x, y] = project(lat, lng);
    if (kind.startsWith('city')) {
      const left = kind === 'city-left';
      to.labels.appendChild(el('rect', { class: 'city-dot', x: x - 2.2, y: y - 2.2, width: 4.4, height: 4.4 }));
      to.labels.appendChild(el('text', { class: 'lab city', x: x + (left ? -5.5 : 5.5), y: y + 3.4, 'text-anchor': left ? 'end' : 'start' }, name));
      continue;
    }
    // A long name breaks into two lines.
    const words = name.split(' '), two = words.length > 1 && name.length > (kind === 'main' ? 16 : 14);
    const t = el('text', { class: `lab ${kind}`, x, y, 'text-anchor': 'middle' });
    if (two) {
      const half = Math.ceil(words.length / 2);
      t.appendChild(el('tspan', { x, dy: '-0.55em' }, words.slice(0, half).join(' ')));
      t.appendChild(el('tspan', { x, dy: '1.15em' }, words.slice(half).join(' ')));
    } else t.textContent = name;
    to.labels.appendChild(t);
  }
  if (to.key) for (const [cls, text] of map.key || []) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="swatch ${cls}"></span>${esc(text)}`;
    to.key.appendChild(li);
  }
}

let shownMap;
const mainMap = { fills: fillsG, labels: labelsG, key: keyG, today: todayPath };
function drawMap(map) {
  if (map === shownMap) return;
  shownMap = map;
  paint(mainMap, map);
}
whenLoaded.push((path) => { if (shownMap && filesOf(shownMap).includes(path)) { const m = shownMap; shownMap = undefined; drawMap(m); } });

function drawPins(year, era) {
  const frag = document.createDocumentFragment();
  let standing = 0;
  for (const p of pins) {
    if (p.m.year > year) break;
    if (styleFilter && p.style !== styleFilter) continue;
    standing++;
    const fresh = p.m.year >= era.start;
    p.a.classList.toggle('fresh', fresh);
    p.circle.setAttribute('r', fresh ? 4.6 : 2.6);
    frag.appendChild(p.a);          // sorted by year, so the era's own pins are drawn on top
  }
  if (layers.monuments) pinsG.replaceChildren(frag); else pinsG.replaceChildren();
  return standing;
}

// A small star for each capital in use that year; it opens its dynasty.
function drawCapitals(year) {
  capitalsG.replaceChildren();
  if (!layers.capitals) return;
  const seen = new Set();
  for (const c of capitalsAt(year)) {
    const key = `${c.lat},${c.lng}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const [x, y] = project(c.lat, c.lng);
    const a = el('a', { href: `#dynasty/${c.dynasty.id}`, class: 'capital', 'aria-label': T('{name}, capital of the {dynasty}', { name: c.name, dynasty: c.dynasty.name }) });
    const pts = [...Array(10)].map((_, k) => { const r = k % 2 ? 2.4 : 5.6, t = (Math.PI / 5) * k - Math.PI / 2; return `${(x + r * Math.cos(t)).toFixed(1)},${(y + r * Math.sin(t)).toFixed(1)}`; }).join(' ');
    a.appendChild(el('polygon', { points: pts }));
    a.appendChild(el('text', { class: 'lab capital-name', x: x + 7, y: y + 3.5 }, c.name));
    withTip(a, () => `<strong>${esc(c.name)}</strong><span>${esc(T('Capital of the {dynasty}', { dynasty: c.dynasty.name }))}</span><span>${T('Open the dynasty')}</span>`);
    capitalsG.appendChild(a);
  }
}

// Battles of the era fought by the chosen year, each a crossed mark.
function drawBattles(year, era, focus) {
  battlesG.replaceChildren();
  if (!layers.battles) return;
  for (const b of BATTLES) {
    if (b.year < era.start || b.year > year || b.year > era.end) continue;
    const [x, y] = project(b.lat, b.lng);
    const a = el('a', { href: `#battle/${b.id}`, class: `battle${b.id === focus ? ' focus' : ''}`, 'aria-label': `${b.name}, ${formatYear(b.year)}` });
    a.appendChild(el('circle', { cx: x, cy: y, r: 6.5 }));
    a.appendChild(el('path', { d: `M${x - 3.3} ${y - 3.3}L${x + 3.3} ${y + 3.3}M${x + 3.3} ${y - 3.3}L${x - 3.3} ${y + 3.3}` }));
    withTip(a, () => `<strong>${esc(b.name)}</strong><span>${b.c ? T('c. ') : ''}${esc(formatYear(b.year))} · ${esc(b.sides)}</span><span>${T('Open the battle')}</span>`);
    battlesG.appendChild(a);
  }
}

// A diamond at each centre of the schools of art at work in the chosen year: filled for sculpture,
// open for painting. A centre shared by two schools gets one mark per school, side by side.
function drawArt(year, focus) {
  artG.replaceChildren();
  if (!layers.art) return;
  const used = new Map();
  for (const s of artAt(year)) {
    for (const [name, lat, lng] of s.centres) {
      const key = `${lat},${lng}`, n = used.get(key) || 0;
      used.set(key, n + 1);
      const [px, py] = project(lat, lng), x = px + n * 9, y = py;
      const a = el('a', { href: `#art/${s.id}`, class: `art k-${s.kind}${s.id === focus ? ' focus' : ''}`, 'aria-label': T('{place}: {school}, {kind}', { place: name, school: s.name, kind: kindName(s.kind) }) });
      a.appendChild(el('path', { d: `M${x} ${y - 5.5}L${x + 5.5} ${y}L${x} ${y + 5.5}L${x - 5.5} ${y}Z` }));
      withTip(a, () => `<strong>${esc(s.name)}</strong><span>${esc(ART_KINDS.find((k) => k.id === s.kind).name)} · ${esc(name)}</span><span>${esc(spanText(s.start, s.end, s.c))}</span><span>${T('Open the school')}</span>`);
      artG.appendChild(a);
    }
  }
}

// Trade routes in use in the chosen year, as lines: solid for roads, dashed for sea lanes.
// A line is one smooth curve through its points; the unnamed ones only shape it (js/atlas/routes.js).
const linePath = (pts) => smoothPath(pts.map(([, lat, lng]) => project(lat, lng)));
// A dot at each place of a line that is shown in the year, once each.
function stopDots(to, pts, year, r = 2.6) {
  const seen = new Set();
  for (const p of pts) {
    if (!isStop(p) || !stopAt(p, year) || seen.has(p[0])) continue;
    seen.add(p[0]);
    const [x, y] = project(p[1], p[2]);
    to.appendChild(el('circle', { class: 'stop', cx: x.toFixed(1), cy: y.toFixed(1), r }));
  }
}
function drawRoutes(year, focus) {
  routesG.replaceChildren();
  if (!layers.trade) return;
  for (const r of ROUTES) {
    if (year < r.start || year > r.end) continue;
    const a = el('a', { href: `#route/${r.id}`, class: `route k-${r.kind}${r.id === focus ? ' focus' : ''}`, 'aria-label': T('{name}, trade route', { name: r.name }) });
    for (const { pts } of pathsAt(r, year)) {
      const d = linePath(pts);
      a.appendChild(el('path', { class: 'hit', d }));
      a.appendChild(el('path', { class: 'line', d }));
    }
    // The places of a route are dotted only when it is the one opened: seven routes' worth would crowd the map.
    if (r.id === focus) for (const { pts } of pathsAt(r, year)) stopDots(a, pts, year, 2.2);
    withTip(a, () => `<strong>${esc(r.name)}</strong><span>${r.kind === 'sea' ? T('Sea route') : T('Road')} · ${esc(spanText(r.start, r.end, r.c))}</span><span>${esc(r.goods)}</span><span>${T('Open the route')}</span>`);
    routesG.appendChild(a);
  }
}

// Travellers in India in the chosen year, each a dotted line through the places they wrote about; a
// journey stays on the map, fainter, for 25 years after it ended.
const LINGER = 25;
function drawJourneys(year, focus) {
  journeysG.replaceChildren();
  if (!layers.travellers) return;
  for (const t of TRAVELLERS) {
    if (year < t.start || year > t.end + LINGER) continue;
    const past = year > t.end && t.id !== focus;
    const a = el('a', { href: `#traveller/${t.id}`, class: `journey${past ? ' past' : ''}${t.id === focus ? ' focus' : ''}`, 'aria-label': T('{name}, {from}, in India {span}', { name: t.name, from: t.from, span: spanText(t.start, t.end, t.c) }) });
    const d = linePath(t.stops);
    a.appendChild(el('path', { class: 'hit', d }));
    a.appendChild(el('path', { class: 'line', d }));
    stopDots(a, t.stops, year);
    const first = t.stops.find(isStop) || t.stops[0];
    const [lx, ly] = project(first[1], first[2]);
    a.appendChild(el('text', { class: 'lab journey-name', x: lx + 5, y: ly - 5 }, t.name));
    withTip(a, () => `<strong>${esc(t.name)}</strong><span>${esc(t.from)} · ${esc(T('in India {span}', { span: spanText(t.start, t.end, t.c) }))}</span><span>${esc(placesOf(t.stops).join(' → '))}</span><span>${T('Open the journey')}</span>`);
    journeysG.appendChild(a);
  }
}

/* ---------- compare two years ---------- */
// #compare/1605/1805: the main map, moved by the slider, shows the first year; a second map beside it
// stays at the other, with its borders and monuments, and the card says what changed between them.
const svgB = $('tl-map-b');
svgB.setAttribute('viewBox', `0 0 ${TMAP.width} ${TMAP.height}`);
svgB.innerHTML = `<path class="land" d="${TMAP.land}"/><g class="fills"></g><path class="rivers" d="${TMAP.rivers}"/>
  <path class="today" d="${TMAP.indiaToday}"><title>${T('India’s boundary today')}</title></path><g class="labels"></g><g class="pins"></g>`;
const mapB = { fills: svgB.querySelector('.fills'), labels: svgB.querySelector('.labels'), today: svgB.querySelector('.today') };
const pinsB = svgB.querySelector('.pins'), stage = svg.closest('.tl-stage');
let compareB = null, shownB, pinsBKey = '';
function startCompare(year) { compareB = year; shownB = undefined; pinsBKey = ''; stage.classList.add('comparing'); }
function endCompare() { if (compareB == null) return; compareB = null; shownB = undefined; stage.classList.remove('comparing'); }
function drawB() {
  const y = compareB, era = ERAS[eraAt(posOf(y))], map = mapAt(era, y);
  if (!layers.borders) { shownB = undefined; mapB.fills.replaceChildren(); mapB.labels.replaceChildren(); mapB.today.style.display = ''; }
  else if (map !== shownB) { shownB = map; paint(mapB, map); }
  // The pins are made afresh only when the year, the style filter or the layer changes.
  const key = `${y}|${styleFilter}|${layers.monuments}`;
  if (key === pinsBKey) return;
  pinsBKey = key;
  const frag = document.createDocumentFragment();
  let standing = 0;
  for (const p of pins) {
    if (p.m.year > y) break;
    if (styleFilter && p.style !== styleFilter) continue;
    standing++;
    const fresh = p.m.year >= era.start, [px, py] = project(p.m.lat, p.m.lng);
    const a = el('a', { href: `${MONUMENTS_SITE}/#${p.m.id}`, class: `pin t-${p.m.type}${fresh ? ' fresh' : ''}`, 'aria-label': T('{name}, {place}, {built}. Open the 3D model', { name: p.m.name, place: p.m.place, built: p.m.built }) });
    a.appendChild(el('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: fresh ? 4.6 : 2.6 }));
    withTip(a, () => `<strong>${esc(p.m.name)}</strong><span>${esc(p.m.place)} · ${esc(p.m.built)}</span><span>${T('Open in 3D')}</span>`);
    frag.appendChild(a);
  }
  if (layers.monuments) pinsB.replaceChildren(frag); else pinsB.replaceChildren();
  $('tl-year-b').textContent = formatYear(y);
  $('tl-era-b').textContent = era.name;
  $('tl-standing-b').textContent = `${standing === 1 ? T('1 monument standing') : T('{n} monuments standing', { n: standing })}${styleFilter ? `, ${styleById.get(styleFilter).name}` : ''}`;
}
whenLoaded.push((path) => { if (compareB != null && shownB && filesOf(shownB).includes(path)) { shownB = undefined; drawB(); } });

/* ---------- the dynasty chart ---------- */
// Lanes by region across the era's span (at least 150 years), each dynasty a bar; the line is the year.
const chart = $('tl-chart'), chartSvg = $('chart-svg'), navChart = $('nav-chart');
let chartOpen = false;
function drawChart(era, year) {
  if (!chartOpen) return;
  let a = era.start, b = era.end;
  if (b - a < 150) { const mid = (a + b) / 2; a = Math.round(mid - 75); b = Math.round(mid + 75); }
  // Each lane gets as many rows as its overlapping dynasties need.
  const lanes = LANES.map((lane) => {
    const ds = DYNASTIES.filter((d) => d.lane === lane.id && d.end >= a && d.start <= b).sort((p, q) => p.start - q.start);
    const ends = [], slots = new Map();
    for (const d of ds) {
      let slot = ends.findIndex((e) => e <= d.start);
      if (slot < 0) slot = ends.length;
      ends[slot] = d.end;
      slots.set(d, slot);
    }
    const n = Math.max(1, ends.length);
    return { lane, ds, slots, n, h: n === 1 ? 24 : n * 12 + 4 };
  });
  // Drawn at the panel's own width, so that its text keeps its size; a tall chart scrolls in the panel.
  const W = Math.max(640, Math.round(chart.clientWidth - 24) || 1000), L = 92, top = 22, H = top + lanes.reduce((t, l) => t + l.h, 0) + 4;
  const x = (yv) => L + ((yv - a) / (b - a)) * (W - L - 8);
  chartSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  chartSvg.setAttribute('width', W);
  chartSvg.setAttribute('height', H);
  chartSvg.replaceChildren();
  // Axis: a round step giving about six ticks.
  const raw = (b - a) / 6, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((s) => s * mag).find((s) => s >= raw);
  for (let tk = Math.ceil(a / step) * step; tk <= b; tk += step) {
    chartSvg.appendChild(el('line', { class: 'tick', x1: x(tk), x2: x(tk), y1: top - 4, y2: H }));
    chartSvg.appendChild(el('text', { class: 'axis', x: x(tk), y: 12, 'text-anchor': 'middle' }, tk < 0 ? `${-tk} ${T('BCE')}` : String(tk)));
  }
  let y = top;
  for (const { lane, ds, slots, n, h: laneH } of lanes) {
    chartSvg.appendChild(el('text', { class: 'lane', x: 4, y: y + Math.min(15, laneH / 2 + 4) }, lane.name));
    chartSvg.appendChild(el('line', { class: 'lane-rule', x1: L, x2: W, y1: y + laneH, y2: y + laneH }));
    for (const d of ds) {
      const thin = n > 1, h = thin ? 10 : 18, yy = y + 3 + (thin ? slots.get(d) * 12 : 0);
      const x0 = x(Math.max(a, d.start)), x1 = x(Math.min(b, d.end));
      const g = el('a', { href: `#dynasty/${d.id}`, class: `bar${d.start <= year && year <= d.end ? ' now' : ''}`, 'aria-label': `${d.name}, ${spanText(d.start, d.end, d.c)}` });
      g.appendChild(el('rect', { x: x0, y: yy, width: Math.max(2, x1 - x0), height: h, rx: 3 }));
      if (x1 - x0 > d.name.length * (thin ? 5 : 6.2) + 8) g.appendChild(el('text', { x: x0 + 5, y: yy + (thin ? 8 : 12.5), class: thin ? 'small' : '' }, d.name));
      g.appendChild(el('title', {}, `${d.name}, ${spanText(d.start, d.end, d.c)}`));
      chartSvg.appendChild(g);
    }
    y += laneH;
  }
  if (year >= a && year <= b) chartSvg.appendChild(el('line', { class: 'now-line', x1: x(year), x2: x(year), y1: top - 6, y2: H }));
  if (!DYNASTIES.some((d) => d.end >= a && d.start <= b)) chartSvg.appendChild(el('text', { class: 'axis', x: (L + W) / 2, y: top + 40, 'text-anchor': 'middle' }, T('No dynasties are known by name for this era.')));
}
function setChart(open) {
  chartOpen = open;
  chart.hidden = !open;
  navChart.setAttribute('aria-pressed', String(open));
  if (open) drawChart(ERAS[eraAt(+range.value)], current.year);
}
navChart.addEventListener('click', () => setChart(!chartOpen));
let chartWidth = 0;
new ResizeObserver(() => { if (chartOpen && chart.clientWidth !== chartWidth) { chartWidth = chart.clientWidth; drawChart(ERAS[eraAt(+range.value)], current.year); } }).observe(chart);

/* ---------- the era card ---------- */
const kindName = (k) => (k === 'sculpture' ? T('Sculpture') : T('Painting'));
const artItem = (a, kind = true) => `<li><a href="#art/${a.id}">${esc(a.name)}</a> <span>${kind ? `${kindName(a.kind)} · ` : ''}${esc(spanText(a.start, a.end, a.c))}</span></li>`;
const journeyList = ({ travellers, routes }, title) => (travellers.length || routes.length ? `<h3>${title}</h3><ul class="built">${[
  ...travellers.map((t) => `<li><a href="#traveller/${t.id}">${esc(t.name)}</a> <span>${esc(t.from)} · ${esc(spanText(t.start, t.end, t.c))}</span></li>`),
  ...routes.map((r) => `<li><a href="#route/${r.id}">${esc(r.name)}</a> <span>${r.kind === 'sea' ? T('Sea route') : T('Road')} · ${esc(spanText(r.start, r.end, r.c))}</span></li>`)].join('')}</ul>` : '');
const artList = (as, kind = true) => `<ul class="built">${as.map((a) => artItem(a, kind)).join('')}</ul>`;
const thumb = (m) => `<a class="thumb" href="${MONUMENTS_SITE}/#${m.id}"><img src="img/monuments/${m.id}.webp" alt="" width="800" height="450" loading="lazy"><span><strong>${esc(m.name)}</strong> ${esc(m.built)}</span></a>`;
let cardEra = -1;
function drawCard(i) {
  if (i === cardEra) return;
  cardEra = i;
  const e = ERAS[i];
  $('c-count').textContent = T('Era {n} of {total}', { n: i + 1, total: ERAS.length });
  $('c-name').textContent = e.name;
  $('c-span').textContent = e.span;
  $('c-powers').textContent = e.powers;
  $('c-change').textContent = e.change;
  $('c-dates').innerHTML = e.dates.map((d) => `<li>${esc(d)}</li>`).join('');
  const lead = e.lead && byId.get(e.lead);
  const leadStyle = lead && styleOf(lead.id);
  $('c-lead').innerHTML = lead
    ? `<a class="lead" href="${MONUMENTS_SITE}/#${lead.id}">
         <img src="img/monuments/${lead.id}.webp" alt="" width="800" height="450" loading="lazy">
         <span class="lead-text"><strong>${esc(lead.name)}</strong><span>${esc(lead.place)} · ${esc(lead.built)}</span><span class="go">${T('Open the 3D model →')}</span></span>
       </a>${leadStyle ? `<p class="lead-style">${T('Style:')} <a href="#style/${leadStyle.id}">${esc(leadStyle.name)}</a></p>` : ''}`
    : `<p class="lead-none">${esc(e.leadNote || '')}</p>`;
  const last = i === ERAS.length - 1;
  const built = MONUMENTS.filter((m) => m.year >= e.start && (m.year < e.end || (last && m.year === e.end)) && m.id !== e.lead).sort((a, b) => a.year - b.year);
  $('c-built-wrap').hidden = !built.length;
  $('c-built-title').textContent = T('Also built in this era ({n})', { n: built.length });
  $('c-built').innerHTML = built.map((m) => `<li><a href="${MONUMENTS_SITE}/#${m.id}">${esc(m.name)}</a> <span>${esc(m.built)}</span></li>`).join('');
  const battles = BATTLES.filter((b) => b.year >= e.start && b.year <= e.end);
  $('c-battles-wrap').hidden = !battles.length;
  $('c-battles').innerHTML = battles.map((b) => `<li><a href="#battle/${b.id}">${esc(b.name)}</a> <span>${b.c ? T('c. ') : ''}${esc(formatYear(b.year))}</span></li>`).join('');
  const art = ART.filter((a) => a.start < e.end && a.end >= e.start).sort((a, b) => a.start - b.start);
  $('c-art-wrap').hidden = !art.length;
  $('c-art').innerHTML = art.map((a) => artItem(a)).join('');
  const journeys = [
    ...TRAVELLERS.filter((t) => t.start <= e.end && t.end >= e.start).map((t) => `<li><a href="#traveller/${t.id}">${esc(t.name)}</a> <span>${esc(t.from)} · ${esc(spanText(t.start, t.end, t.c))}</span></li>`),
    ...ROUTES.filter((r) => r.start < e.end && r.end >= e.start).map((r) => `<li><a href="#route/${r.id}">${esc(r.name)}</a> <span>${r.kind === 'sea' ? T('Sea route') : T('Road')} · ${esc(spanText(r.start, r.end, r.c))}</span></li>`),
  ];
  $('c-journeys-wrap').hidden = !journeys.length;
  $('c-journeys').innerHTML = journeys.join('');
  $('tl-card').scrollTop = 0;
}

// Who ruled in the chosen year, region by region.
function drawRuling(year) {
  const ds = reigningAt(year);
  $('c-ruling-wrap').hidden = !ds.length;
  $('c-ruling-title').textContent = T('Ruling in {year}', { year: formatYear(year) });
  $('c-ruling').innerHTML = ds.map((d) => {
    const r = rulerAt(d, year);
    const lane = LANES.find((l) => l.id === d.lane).name;
    return `<li><span class="lane-tag">${esc(lane)}</span><span><a href="#dynasty/${d.id}">${esc(d.name)}</a>${r ? ` · <a href="#ruler/${r.id}">${esc(r.name)}</a>` : ''}</span></li>`;
  }).join('');
}

// The note under the era's history says what the map shows, and which other maps the era has.
let shownNote;
function drawMapNote(era, map) {
  if (map === shownNote && map) return;
  shownNote = map;
  const maps = mapsOf(era);
  const others = maps.length > 1
    ? ` <span class="more">${T('This era has {n} maps: {list}. Move the slider to change map.', { n: maps.length, list: maps.map((m) => `<a href="#${m.from ?? era.start}"${m === map ? ' aria-current="true"' : ''}>${m.from ?? era.start}</a>`).join(', ') })}</span>`
    : '';
  $('c-map').innerHTML = map
    ? `<strong>${esc(map.title)}${HI ? '।' : '.'}</strong> ${esc(map.certainty)}${others} <a class="src-link" href="#sources">${T('All sources →')}</a>`
    : `<strong>${T('Borders for this era are not drawn yet.')}</strong> ${T('The dashed line is India’s boundary today, for reference.')}`;
}

/* ---------- detail cards: rulers, dynasties, styles, battles, glossary ---------- */
const detail = $('c-detail'), eraCard = $('c-era');
const back = () => `<a class="back" href="#${current.year}">${T('← Back to {era}, {year}', { era: esc(ERAS[eraAt(+range.value)].name), year: esc(formatYear(current.year)) })}</a>`;
const builtList = (ids) => {
  const ms = ids.map((id) => byId.get(id)).filter(Boolean).sort((a, b) => a.year - b.year);
  return ms.length ? `<div class="thumbs">${ms.map(thumb).join('')}</div>` : '';
};
// Paintings of a ruler, or old views of a monument: each picture with its title, date and artist, credited
// and linked to its museum record.
const pictureList = (items) => `<ul class="works pictures">${items.map((p) => `<li class="work"><figure><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"><figcaption><a href="${esc(p.record)}" rel="noopener" target="_blank">${esc(p.credit)}</a> · ${esc(p.licence)}</figcaption></figure>
  <p><strong>${esc(p.name)}</strong> <span class="muted">${esc(p.date)}</span></p>${p.artist ? `<p class="muted">${esc(p.artist)}</p>` : ''}</li>`).join('')}</ul>`;
// Coins as a grid of pictures, each credited and linked to its museum record; `withRuler` names the
// ruler who struck each, for the coins page.
const coinGrid = (coins, withRuler = false) => `<ul class="coins">${coins.map((c) => {
  const r = c.ruler && rulerById.get(c.ruler);
  return `<li class="coin"><figure><img src="${esc(c.img)}" alt="${esc(c.name)}" loading="lazy"><figcaption><a href="${esc(c.record)}" rel="noopener" target="_blank">${esc(c.credit)}</a> · ${c.licenceUrl ? `<a href="${esc(c.licenceUrl)}" rel="noopener license" target="_blank">${esc(c.licence)}</a>` : esc(c.licence)}</figcaption></figure>
    <p><strong>${esc(c.name)}</strong> <span class="muted">${esc(c.date)}</span></p>${withRuler && r ? `<p><a href="#ruler/${r.id}">${esc(r.name)}</a></p>` : ''}<p>${esc(c.about)}</p></li>`;
}).join('')}</ul>`;
const capitalsText = (d) => d.capitals.map(([n, , , from, to]) => `${esc(n)}${from != null ? ` <span class="muted">(${esc(spanText(from, to))})</span>` : ''}`).join(', ');
// A glossary term's picture: one of the monuments site's 3D parts, or a screenshot of a monument that shows it.
const termPic = (t) => (t.img ? `img/parts/${t.img}.jpg` : t.view ? `img/monuments/${t.view}.webp` : '');
const termGrid = (terms) => `<div class="terms">${terms.map((t) => { const pic = termPic(t); return `<div class="term${pic ? '' : ' text-only'}" id="term-${t.id}">${pic ? `<img src="${pic}" alt="" loading="lazy">` : ''}<p><strong>${esc(t.name)}</strong> ${esc(t.def)}</p></div>`; }).join('')}</div>`;

const CARDS = {
  ruler(r) {
    const d = r.dynasty;
    // The rulers before and after, up to five each way; the dynasty's card lists them all.
    const i = d.rulers.findIndex((o) => o.id === r.id);
    const near = d.rulers.slice(Math.max(0, i - 5), i + 6).filter((o) => o.id !== r.id);
    return `${back()}<p class="eyebrow">${icon('crown')}${T('Ruler')} · <a href="#dynasty/${d.id}">${esc(d.name)}</a></p>
      <h2>${esc(r.name)}</h2><p class="span">${esc(T('Reigned {span}', { span: reignText(r) }))}</p>
      ${r.title ? `<p class="ruler-title">${esc(T(r.title))}</p>` : ''}
      ${r.note ? `<p>${esc(r.note)}</p>` : ''}${r.listed ? `<p class="muted">${r.title ? T('Reign and title from the BharatRajya list of kings.') : T('Reign from the BharatRajya list of kings.')} <a class="src-link" href="#sources">${T('All sources →')}</a></p>` : ''}
      ${portraitsOf(r.id).length ? `<h3>${T('In paintings')}</h3>${pictureList(portraitsOf(r.id))}` : ''}
      ${(r.built || []).length ? `<h3>${T('Built in this reign')}</h3>${builtList(r.built)}` : ''}
      ${coinsOf('ruler', r.id).length ? `<h3>${T('Coins of this reign')}</h3>${coinGrid(coinsOf('ruler', r.id))}` : ''}
      ${near.length ? `<h3>${esc(T('Other rulers of the {dynasty}', { dynasty: d.name }))}</h3><ul class="built">${near.map(rulerItem).join('')}</ul>
        ${near.length < d.rulers.length - 1 ? `<p><a href="#dynasty/${d.id}">${esc(T('All {n} rulers of the {dynasty} →', { n: d.rulers.length, dynasty: d.name }))}</a></p>` : ''}` : ''}`;
  },
  dynasty(d) {
    const lane = LANES.find((l) => l.id === d.lane);
    const built = [...new Set([...(d.built || []), ...d.rulers.flatMap((r) => r.built || [])])];
    const battles = BATTLES.filter((b) => (b.dynasties || []).includes(d.id));
    return `${back()}<p class="eyebrow">${icon('dynasty')}${T('Dynasty')} · ${esc(lane.name)}</p>
      <h2>${esc(d.name)}</h2><p class="span">${esc(spanText(d.start, d.end, d.c))}</p>
      <p>${esc(d.summary)}</p>
      <h3>${d.capitals.length > 1 ? T('Capitals') : T('Capital')}</h3><p>${capitalsText(d)}</p>
      <h3>${T('Rulers')}</h3>${reignChart(d, current.year)}<ul class="built">${d.rulers.map(rulerItem).join('')}</ul>
      ${built.length ? `<h3>${T('Monuments of the dynasty')}</h3>${builtList(built)}` : ''}
      ${coinsOf('dynasty', d.id).length ? `<h3>${T('Coins')}</h3>${coinGrid(coinsOf('dynasty', d.id))}<p class="muted"><a href="#coins">${T('All coins →')}</a></p>` : ''}
      ${battles.length ? `<h3>${T('Battles')}</h3><ul class="built">${battles.map((b) => `<li><a href="#battle/${b.id}">${esc(b.name)}</a> <span>${esc(formatYear(b.year))}</span></li>`).join('')}</ul>` : ''}
      ${artOf('dynasties', d.id).length ? `<h3>${esc(T('Art under the {dynasty}', { dynasty: d.name }))}</h3>${artList(artOf('dynasties', d.id))}` : ''}
      ${journeyList(routesOf(d.id), esc(T('Travellers and trade under the {dynasty}', { dynasty: d.name })))}`;
  },
  battle(b) {
    return `${back()}<p class="eyebrow">${icon('battle')}${T('Battle')}</p>
      <h2>${esc(b.name)}</h2><p class="span">${b.c ? T('c. ') : ''}${esc(formatYear(b.year))}</p>
      <h3>${T('Who fought')}</h3><p>${esc(b.sides)}</p>
      <h3>${T('What it decided')}</h3><p>${esc(b.result)}</p>
      ${(b.dynasties || []).length ? `<h3>${T('Dynasties')}</h3><p>${b.dynasties.map((id) => `<a href="#dynasty/${id}">${esc(dynastyById.get(id).name)}</a>`).join(', ')}</p>` : ''}`;
  },
  style(s) {
    const fam = FAMILIES.find((f) => f.id === s.family);
    const kin = STYLES.filter((o) => o.family === s.family && o !== s);
    return `${back()}<p class="eyebrow">${icon('styles')}${T('Architecture')} · ${esc(fam.name)}</p>
      <h2>${esc(s.name)}</h2><p class="span">${esc(spanText(s.start, s.end))}</p>
      <p>${esc(s.summary)}</p><p class="muted">${esc(s.region)}</p>
      <p class="filter-note">${T('The map shows only this style’s monuments.')} <button type="button" class="linkish" data-clear-style>${T('Show all')}</button></p>
      ${s.terms.length ? `<h3>${T('What to look for')}</h3>${termGrid(s.terms.map((t) => termById.get(t)))}` : ''}
      <h3>${T('Monuments ({n})', { n: s.monuments.length })}</h3>${builtList(s.monuments)}
      ${artOf('styles', s.id).length ? `<h3>${T('Sculpture and painting of the same world')}</h3>${artList(artOf('styles', s.id))}` : ''}
      ${kin.length ? `<h3>${T('Related styles')}</h3><p>${kin.map((o) => `<a href="#style/${o.id}">${esc(o.name)}</a>`).join(', ')}</p>` : ''}`;
  },
  traveller(t) {
    const places = placesOf(t.stops);
    const others = TRAVELLERS.filter((o) => o !== t).sort((p, q) => p.start - q.start);
    return `${back()}<p class="eyebrow">${icon('traveller')}${T('Traveller')} · ${esc(t.from)}</p>
      <h2>${esc(t.name)}</h2><p class="span">${esc(T('In India {span}', { span: spanText(t.start, t.end, t.c) }))}</p>
      <p>${esc(t.summary)}</p>
      <h3>${T('Account')}</h3><p>${esc(t.account)}</p>
      <h3>${T('The journey')}</h3><p>${places.map(esc).join(' → ')}</p>
      ${(t.dynasties || []).length ? `<h3>${T('Courts and kingdoms')}</h3><p>${t.dynasties.map((id) => `<a href="#dynasty/${id}">${esc(dynastyById.get(id).name)}</a>`).join(', ')}</p>` : ''}
      <h3>${T('Other travellers')}</h3><ul class="built">${others.map((o) => `<li><a href="#traveller/${o.id}">${esc(o.name)}</a> <span>${esc(spanText(o.start, o.end, o.c))}</span></li>`).join('')}</ul>`;
  },
  route(r) {
    const places = pathsOf(r).map((p) => `${placesOf(p.pts, true).map(esc).join(' → ')}${p.from != null || p.to != null ? ` <span class="muted">(${esc(spanText(p.from ?? r.start, p.to ?? r.end))})</span>` : ''}`);
    const kin = ROUTES.filter((o) => o !== r && o.start < r.end && o.end > r.start);
    return `${back()}<p class="eyebrow">${icon('trade')}${T('Trade route')} · ${r.kind === 'sea' ? T('By sea') : T('By land')}</p>
      <h2>${esc(r.name)}</h2><p class="span">${esc(T('In use {span}', { span: spanText(r.start, r.end, r.c) }))}</p>
      <p>${esc(r.summary)}</p>
      <h3>${T('Goods')}</h3><p>${esc(r.goods)}</p>
      <h3>${T('The way')}</h3>${places.map((p) => `<p>${p}</p>`).join('')}
      ${(r.dynasties || []).length ? `<h3>${T('Kingdoms on the route')}</h3><p>${r.dynasties.map((id) => `<a href="#dynasty/${id}">${esc(dynastyById.get(id).name)}</a>`).join(', ')}</p>` : ''}
      ${kin.length ? `<h3>${T('Routes of the same time')}</h3><p>${kin.map((o) => `<a href="#route/${o.id}">${esc(o.name)}</a>`).join(', ')}</p>` : ''}`;
  },
  tour(t, n) {
    const st = t.steps[n], last = n === t.steps.length - 1;
    const [k, id] = (st.open || '').split('/');
    const target = st.open && ({ ruler: rulerById, dynasty: dynastyById, battle: battleById, style: styleById, art: artById, traveller: travellerById, route: routeById, monument: byId }[k] || new Map()).get(id);
    return `<p class="eyebrow">${icon('tours')}${T('Tour')} · ${esc(t.name)} · ${T('{n} of {total}', { n: n + 1, total: t.steps.length })}</p>
      <h2>${esc(st.title)}</h2><p class="span">${esc(formatYear(st.year))}</p>
      <p>${esc(st.text)}</p>
      ${target ? `<p><a href="#${st.open}">${esc(T('More on {name} →', { name: target.name }))}</a></p>` : ''}
      <nav class="tour-nav" aria-label="${T('Tour steps')}">
        ${n ? `<a class="btn" href="#tour/${t.id}/${n}">${T('← Back')}</a>` : '<span></span>'}
        ${last ? `<a class="btn btn-go" href="#tours">${T('End of the tour')}</a>` : `<a class="btn btn-go" href="#tour/${t.id}/${n + 2}">${T('Next →')}</a>`}
      </nav>
      <ol class="tour-steps">${t.steps.map((s, i) => `<li${i === n ? ' aria-current="step"' : ''}><a href="#tour/${t.id}/${i + 1}">${esc(s.title)}</a> <span>${esc(formatYear(s.year))}</span></li>`).join('')}</ol>
      <p class="muted"><a href="#tours">${T('All tours')}</a></p>`;
  },
  art(a) {
    const kind = ART_KINDS.find((k) => k.id === a.kind);
    const kin = ART.filter((o) => o !== a && o.start < a.end && o.end > a.start).sort((p, q) => p.start - q.start);
    const work = (w) => `<li class="work">${w.img ? `<figure><img src="${esc(w.img)}" alt="${esc(w.name)}" loading="lazy"><figcaption>${w.record ? `<a href="${esc(w.record)}" rel="noopener" target="_blank">${esc(w.credit)}</a>` : esc(w.credit)} · ${esc(w.licence)}</figcaption></figure>` : ''}
      <p><strong>${esc(w.name)}</strong> <span class="muted">${esc(w.date)}</span></p><p class="muted">${esc(w.where)}</p></li>`;
    return `${back()}<p class="eyebrow">${icon('art')}${T('Art')} · ${esc(kind.name)}</p>
      <h2>${esc(a.name)}</h2><p class="span">${esc(spanText(a.start, a.end, a.c))}</p>
      <p>${esc(a.summary)}</p><p class="muted">${esc(a.region)}</p>
      <h3>${T('What to look for')}</h3><p>${esc(a.look)}</p>
      <h3>${T('Centres')}</h3><p>${a.centres.map(([n]) => esc(n)).join(', ')}</p>
      <h3>${T('Works')}</h3><ul class="works">${a.works.map(work).join('')}</ul>
      ${(a.dynasties || []).length ? `<h3>${T('Patrons')}</h3><p>${a.dynasties.map((id) => `<a href="#dynasty/${id}">${esc(dynastyById.get(id).name)}</a>`).join(', ')}</p>` : ''}
      ${(a.styles || []).length ? `<h3>${T('Architecture of the same world')}</h3><p>${a.styles.map((id) => `<a href="#style/${id}">${esc(styleById.get(id).name)}</a>`).join(', ')}</p>` : ''}
      ${(a.monuments || []).length ? `<h3>${T('Monuments')}</h3>${builtList(a.monuments)}` : ''}
      ${kin.length ? `<h3>${T('At work at the same time')}</h3>${artList(kin)}` : ''}`;
  },
};
CARDS.monument = (m) => {
  const st = styleOf(m.id), by = builder.get(m.id);
  return `${back()}<p class="eyebrow">${icon('monument')}${T('Monument')} · ${esc(TYPES[m.type])}</p>
    <h2>${esc(m.name)}</h2><p class="span">${esc(m.built)}</p><p class="muted">${esc(m.place)}</p>
    <a class="lead" href="${MONUMENTS_SITE}/#${m.id}"><img src="img/monuments/${m.id}.webp" alt="" width="800" height="450" loading="lazy"><span class="lead-text"><span class="go">${T('Open the 3D model →')}</span></span></a>
    ${viewsOf(m.id).length ? `<h3>${T('In old views')}</h3>${pictureList(viewsOf(m.id))}` : ''}
    ${st ? `<h3>${T('Style')}</h3><p><a href="#style/${st.id}">${esc(st.name)}</a></p>` : ''}
    ${by ? `<h3>${T('Built under')}</h3><p>${by.ruler ? `<a href="#ruler/${by.ruler.id}">${esc(by.ruler.name)}</a>, ` : ''}<a href="#dynasty/${by.dynasty.id}">${esc(by.dynasty.builtAs || by.dynasty.name)}</a></p>` : ''}`;
};

// Pairs of years worth comparing, for the compare card.
const COMPARE_PAIRS = [
  [-250, 400, T('The Mauryas and the Guptas')],
  [1022, 1318, T('Mahmud of Ghazni and the Sultanate at its widest')],
  [1525, 1605, T('Before Panipat, and Akbar’s empire')],
  [1605, 1805, T('The Mughals and the Company')],
  [1856, 1947, T('On the eve of the revolt, and at independence')],
  [1950, NOW, T('The Republic in 1950 and today')],
];
CARDS.compare = (a, b) => {
  const lo = Math.min(a, b), hi = Math.max(a, b), y = (v) => esc(formatYear(v));
  const side = (v) => {
    const era = ERAS[eraAt(posOf(v))], map = mapAt(era, v);
    return `<li><strong>${y(v)}</strong><span>${esc(era.name)}${map && map.title ? ` · ${esc(map.title)}` : ''}</span></li>`;
  };
  const then = reigningAt(lo), later = reigningAt(hi);
  const was = new Set(then.map((d) => d.id)), is = new Set(later.map((d) => d.id));
  const names = (ds) => (ds.length ? `<p>${ds.map((d) => `<a href="#dynasty/${d.id}">${esc(d.name)}</a>`).join(', ')}</p>` : `<p class="muted">${T('None.')}</p>`);
  const CAP = 30;
  const built = MONUMENTS.filter((m) => m.year > lo && m.year <= hi).sort((p, q) => p.year - q.year);
  const fought = BATTLES.filter((x) => x.year > lo && x.year <= hi).sort((p, q) => p.year - q.year);
  return `<p class="eyebrow">${icon('compare')}${T('Compare two years')}</p>
    <h2>${T('{a} and {b}', { a: y(a), b: y(b) })}</h2>
    <p class="muted">${T('The left map is {a}: move the slider to change it. The right map stays at {b}.', { a: y(a), b: y(b) })}</p>
    <form class="compare-form">
      <label>${T('Left')} <input name="a" value="${y(a)}" inputmode="text" autocomplete="off"></label>
      <label>${T('Right')} <input name="b" value="${y(b)}" inputmode="text" autocomplete="off"></label>
      <button class="btn btn-go" type="submit">${T('Compare')}</button>
      <button class="btn" type="button" data-swap>${T('Swap')}</button>
    </form>
    <p class="compare-error" hidden>${T('Give two years, such as 1605 or 250 BCE.')}</p>
    <p><button type="button" class="linkish" data-end-compare>${T('End the comparison')}</button></p>
    <h3>${T('The two maps')}</h3><ul class="compare-maps">${side(a)}${side(b)}</ul>
    ${lo === hi ? `<p class="muted">${T('The two years are the same.')}</p>` : `
    <h3>${T('Ruling in {lo}, gone by {hi}', { lo: y(lo), hi: y(hi) })}</h3>${names(then.filter((d) => !is.has(d.id)))}
    <h3>${T('Ruling in {hi}, not yet in {lo}', { lo: y(lo), hi: y(hi) })}</h3>${names(later.filter((d) => !was.has(d.id)))}
    <h3>${T('Ruling in both')}</h3>${names(later.filter((d) => was.has(d.id)))}
    <h3>${T('Built in between ({n})', { n: built.length })}</h3>${built.length ? `<ul class="built">${built.slice(0, CAP).map((m) => `<li><a href="#monument/${m.id}">${esc(m.name)}</a> <span>${esc(m.built)}</span></li>`).join('')}</ul>${built.length > CAP ? `<p class="muted">${T('And {n} more.', { n: built.length - CAP })}</p>` : ''}` : `<p class="muted">${T('None.')}</p>`}
    <h3>${T('Battles in between ({n})', { n: fought.length })}</h3>${fought.length ? `<ul class="built">${fought.map((x) => `<li><a href="#battle/${x.id}">${esc(x.name)}</a> <span>${y(x.year)}</span></li>`).join('')}</ul>` : `<p class="muted">${T('None.')}</p>`}`}
    <h3>${T('Try')}</h3><ul class="built">${COMPARE_PAIRS.map(([p, q, label]) => `<li><a href="#compare/${p}/${q}">${esc(label)}</a> <span>${y(p)} · ${y(q)}</span></li>`).join('')}</ul>`;
};
// Shows the compare card. Unlike the other cards it never scrolls into view on a phone, where the
// two maps come first; while the slider moves it is redrawn in place.
function compareCard(fresh) {
  detail.innerHTML = CARDS.compare(current.year, compareB);
  detail.hidden = false;
  eraCard.hidden = true;
  if (fresh) $('tl-card').scrollTop = 0;
}
detail.addEventListener('submit', (ev) => {
  const f = ev.target.closest('.compare-form');
  if (!f) return;
  ev.preventDefault();
  const a = parseYear(f.elements.a.value), b = parseYear(f.elements.b.value);
  if (a == null || b == null) { detail.querySelector('.compare-error').hidden = false; return; }
  location.hash = `compare/${clampYear(a)}/${clampYear(b)}`;
});
detail.addEventListener('click', (ev) => {
  if (ev.target.closest('[data-swap]')) location.hash = `compare/${compareB}/${current.year}`;
  else if (ev.target.closest('[data-end-compare]')) location.hash = String(current.year);
});
const srcItem = (it) => `<li class="source"><p>${esc(it.cite)}${it.url ? ` <a href="${it.url}" rel="noopener" target="_blank">${T('Link')}</a>` : ''}</p>
  ${it.terms ? `<p class="muted">${esc(it.terms)}</p>` : ''}${it.use ? `<p>${esc(it.use)}</p>` : ''}
  ${(it.at || []).length ? `<p class="src-at">${T('Seen at')} ${it.at.map(([h, t]) => `<a href="#${h}">${esc(t)}</a>`).join(', ')}</p>` : ''}</li>`;
/* ---------- the homepage and the section pages ---------- */
// #home (or no address) is the homepage; #dynasties, #styles, #monuments, #battles, #art, #tours,
// #glossary and #sources are full pages. Everything on them that has a time and a place opens on the
// map (#map), with its card beside it.
const GITHUB = 'https://github.com/amananandrai/historical-atlas-of-india';
const eraYear = (e) => Math.min(e.end, e.start + Math.round((e.end - e.start) * 0.6));
const inEra = (e, y) => y >= e.start && (y < e.end || e === ERAS.at(-1));
const pageHead = (ic, eyebrow, title, lede = '') => `<header class="page-head">
    <p class="eyebrow">${icon(ic)}${eyebrow}</p><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;
const pageFoot = () => `<footer class="page-foot">
    <p><strong>${T('Historical Atlas of India')}</strong> · <a href="#sources">${T('Sources')}</a> · <a href="${GITHUB}" rel="noopener" target="_blank">GitHub</a> · <a href="${MONUMENTS_SITE}">${T('Monuments in 3D')}</a></p>
    <p class="muted">${T('Every border is approximate, and each map says how it was drawn and how sure it is.')}</p></footer>`;
const page = (body) => `<div class="page-in">${body}</div>${pageFoot()}`;
// A monument as a picture card: it opens on the map, at the year it was built.
const monCard = (m) => `<a class="thumb mon" href="#monument/${m.id}" data-type="${m.type}"><img src="img/monuments/${m.id}.webp" alt="" width="800" height="450" loading="lazy"><span><strong>${esc(m.name)}</strong> ${esc(m.built)}</span></a>`;
// A monument of the day, the same for everyone on a given day.
const ofTheDay = (list) => list[Math.floor(Date.now() / 864e5) % list.length];

const SECTIONS = () => [
  ['#map', 'map', T('Map'), T('Drag the slider from the Indus cities to the Republic and watch the borders move.'), T('{n} eras', { n: ERAS.length })],
  ['#dynasties', 'dynasty', T('Dynasties'), T('Who ruled where and when, region by region, with each ruler’s reign.'), T('{n} dynasties · {r} rulers', { n: DYNASTIES.length, r: RULERS.length.toLocaleString('en-IN') })],
  ['#styles', 'styles', T('Styles'), T('From stupas and Nagara temples to Mughal domes and Indo-Saracenic towers.'), T('{n} styles', { n: STYLES.length })],
  ['#monuments', 'monument', T('Monuments'), T('Every monument on the map, each with its own 3D model.'), T('{n} monuments', { n: MONUMENTS.length })],
  ['#battles', 'battle', T('Battles'), T('The battles that redrew the map, and what each one decided.'), T('{n} battles', { n: BATTLES.length })],
  ['#art', 'art', T('Art'), T('Schools of sculpture and painting, their centres and their best-known works.'), T('{n} schools', { n: ART.length })],
  ['#tours', 'tours', T('Tours'), T('Guided stories, travellers’ journeys and the trade routes they followed.'), T('{n} tours', { n: TOURS.length })],
  ['#glossary', 'book', T('Glossary'), T('The parts of a building that tell the styles apart.'), T('{n} terms', { n: TERMS.length })],
  ['#compare', 'compare', T('Compare'), T('Two years side by side, and what changed between them.'), ''],
  ['#sources', 'sources', T('Sources'), T('The maps, inscriptions and histories the atlas rests on.'), T('{n} sources', { n: SOURCES.reduce((n, g) => n + g.items.length, 0) })],
];

const PAGES = {
  home: () => {
    const m = ofTheDay(MONUMENTS), tour = TOURS[0];
    const stats = [[ERAS.length, T('eras')], [DYNASTIES.length, T('dynasties')], [RULERS.length.toLocaleString('en-IN'), T('rulers')], [MONUMENTS.length, T('monuments')], [BATTLES.length, T('battles')], [ART.length, T('schools of art')]];
    const pic = PORTRAITS.find((p) => p.id === 'jahangir-books');
    return page(`
    <section class="hero${pic ? ' with-pic' : ''}">
      <img class="hero-mark" src="img/logo/mark.svg" alt="" width="132" height="132">
      <div>
        <h1>${T('Historical Atlas of India')}</h1>
        <p class="hero-other" lang="${HI ? 'en' : 'hi'}">${HI ? 'Historical Atlas of India' : 'भारत का ऐतिहासिक एटलस'}</p>
        <p class="lede">${T('Five thousand years of the subcontinent on one map: who held power in each era, where their borders ran, and which monuments stood.')}</p>
        <p class="cta"><a class="btn btn-go" href="#map">${icon('map')}<span>${T('Open the map')}</span></a><a class="btn" href="#tour/${tour.id}/1">${icon('tours')}<span>${T('Take a guided tour')}</span></a></p>
      </div>
      ${pic ? `<figure class="hero-pic"><img src="${pic.img}" alt="${esc(pic.name)}" width="621" height="900"><figcaption><a href="#ruler/${pic.ruler}">${esc(pic.name)}</a>, ${esc(pic.date)} · <a href="${esc(pic.record)}" rel="noopener" target="_blank">${esc(pic.credit)}</a> · ${esc(pic.licence)}</figcaption></figure>` : ''}
    </section>
    <ul class="stats">${stats.map(([n, w]) => `<li><strong>${n}</strong><span>${w}</span></li>`).join('')}</ul>
    <section class="home-block">
      <h2>${T('Travel through the eras')}</h2>
      <ol class="era-strip">${ERAS.map((e, i) => `<li><a href="#${eraYear(e)}"><span class="n">${i + 1}</span><strong>${esc(e.short)}</strong><span>${esc(e.span)}</span></a></li>`).join('')}</ol>
    </section>
    <section class="home-block">
      <h2>${T('Explore the atlas')}</h2>
      <div class="cards sections">${SECTIONS().map(([href, ic, name, text, count]) => `<a class="card" href="${href}">${icon(ic)}<strong>${name}</strong><span>${text}</span>${count ? `<em>${count}</em>` : ''}</a>`).join('')}</div>
    </section>
    <section class="home-block two">
      <div>
        <h2>${T('Monument of the day')}</h2>
        <a class="lead" href="#monument/${m.id}"><img src="img/monuments/${m.id}.webp" alt="" width="800" height="450" loading="lazy"><span class="lead-text"><strong>${esc(m.name)}</strong><span>${esc(m.place)} · ${esc(m.built)}</span><span class="go">${T('See it on the map →')}</span></span></a>
      </div>
      <div>
        <h2>${T('Guided tours')}</h2>
        <ul class="tour-cards">${TOURS.slice(0, 4).map((t) => `<li><a class="card" href="#tour/${t.id}/1">${icon('tours')}<strong>${esc(t.name)}</strong><span>${esc(t.summary)}</span><em>${T('{n} steps · {a} to {b}', { n: t.steps.length, a: esc(formatYear(t.steps[0].year)), b: esc(formatYear(t.steps.at(-1).year)) })}</em></a></li>`).join('')}</ul>
        <p><a href="#tours">${T('All tours, travellers and trade routes →')}</a></p>
      </div>
    </section>`);
  },
  dynasties: () => page(`${pageHead('dynasty', T('Rulers'), T('Dynasties'), T('{n} dynasties and {r} rulers, region by region. Each opens on the map at its time, with its rulers, capitals, monuments and battles.', { n: DYNASTIES.length, r: RULERS.length.toLocaleString('en-IN') }))}
    <p class="page-tools"><a class="btn" href="#chart">${icon('dynasty')}<span>${T('See them on the dynasty chart')}</span></a> <a class="btn" href="#coins">${icon('coin')}<span>${T('Coins of the dynasties')}</span></a></p>
    ${LANES.map((lane) => {
      const ds = DYNASTIES.filter((d) => d.lane === lane.id).sort((p, q) => p.start - q.start);
      return ds.length ? `<section class="page-block"><h2>${esc(lane.name)}</h2>${lane.note ? `<p class="muted">${esc(lane.note)}</p>` : ''}
        <div class="cards">${ds.map((d) => `<a class="card" href="#dynasty/${d.id}"><strong>${esc(d.name)}</strong><span class="span">${esc(spanText(d.start, d.end, d.c))}</span><span>${d.capitals.length ? esc(d.capitals.map(([n]) => n).slice(0, 3).join(', ')) : ''}</span><em>${d.rulers.length === 1 ? T('1 ruler') : T('{n} rulers', { n: d.rulers.length })}</em></a>`).join('')}</div></section>` : '';
    }).join('')}`),
  coins: () => {
    const ds = DYNASTIES.filter((d) => coinsOf('dynasty', d.id).length).sort((p, q) => p.start - q.start);
    return page(`${pageHead('coin', T('Rulers'), T('Coins of the dynasties'), T('{n} coins of {d} dynasties, from Mauryan punch-marked silver to the Republic’s first quarter rupee. The pictures are from the open-access collections of the Cleveland Museum of Art and the Metropolitan Museum of Art, and from Wikimedia Commons; each is credited and links to its record.', { n: COINS.length, d: ds.length }))}
    ${ds.map((d) => `<section class="page-block"><h2><a href="#dynasty/${d.id}">${esc(d.name)}</a> <span class="muted">${esc(spanText(d.start, d.end, d.c))}</span></h2>${coinGrid(coinsOf('dynasty', d.id), true)}</section>`).join('')}`);
  },
  styles: () => page(`${pageHead('styles', T('Architecture'), T('Styles'), T('Every monument on the map belongs to one style. A style opens with what to look for and its monuments, and the map then shows only those. See also the {glossary} of building parts.', { glossary: `<a href="#glossary">${T('glossary')}</a>` }))}
    ${FAMILIES.map((f) => `<section class="page-block"><h2>${esc(f.name)}</h2><div class="cards pics">${STYLES.filter((s) => s.family === f.id).map((s) => `<a class="card pic" href="#style/${s.id}">${s.monuments[0] ? `<img src="img/monuments/${s.monuments[0]}.webp" alt="" width="800" height="450" loading="lazy">` : ''}<strong>${esc(s.name)}</strong><span class="span">${esc(spanText(s.start, s.end))}</span><span>${esc(s.region)}</span><em>${s.monuments.length === 1 ? T('1 monument') : T('{n} monuments', { n: s.monuments.length })}</em></a>`).join('')}</div></section>`).join('')}`),
  monuments: () => {
    const kinds = Object.entries(TYPES);
    return page(`${pageHead('monument', T('Architecture'), T('Monuments'), T('{n} monuments, era by era. Each opens on the map at the year it was built, with a link to its 3D model on the {site}.', { n: MONUMENTS.length, site: `<a href="${MONUMENTS_SITE}">${T('monuments site')}</a>` }))}
    <p class="chips" role="group" aria-label="${T('Show')}"><button type="button" class="chip on" data-type="">${T('All')}</button>${kinds.map(([k, name]) => `<button type="button" class="chip" data-type="${k}"><span class="dot t-${k}"></span>${esc(name)}</button>`).join('')}</p>
    ${ERAS.map((e) => {
      const ms = MONUMENTS.filter((m) => inEra(e, m.year)).sort((p, q) => p.year - q.year);
      return ms.length ? `<section class="page-block mon-era"><h2>${esc(e.name)} <span class="muted">${esc(e.span)}</span></h2><div class="thumbs grid">${ms.map(monCard).join('')}</div></section>` : '';
    }).join('')}`);
  },
  battles: () => page(`${pageHead('battle', T('Wars'), T('Battles'), T('{n} battles that changed the map, era by era. Each opens on the map in its year.', { n: BATTLES.length }))}
    ${ERAS.map((e) => {
      const bs = BATTLES.filter((b) => inEra(e, b.year)).sort((p, q) => p.year - q.year);
      return bs.length ? `<section class="page-block"><h2>${esc(e.name)} <span class="muted">${esc(e.span)}</span></h2>
        <ul class="battle-list">${bs.map((b) => `<li><a href="#battle/${b.id}"><span class="when">${b.c ? T('c. ') : ''}${esc(formatYear(b.year))}</span><strong>${esc(b.name)}</strong><span class="sides">${esc(b.sides)}</span>${b.result ? `<span class="muted">${esc(b.result)}</span>` : ''}</a></li>`).join('')}</ul></section>` : '';
    }).join('')}`),
  art: () => page(`${pageHead('art', T('Art'), T('Sculpture and painting'), T('{n} schools of Indian art, from the Indus seals to the Progressive Artists of 1947. Each opens with what to look for, its centres and some of its best-known works and where to see them. Switch on the {layer} layer to see the centres at work in the chosen year.', { n: ART.length, layer: `<strong>${T('Art')}</strong>` }))}
    ${ART_KINDS.map((k) => `<section class="page-block"><h2>${esc(k.name)}</h2><div class="cards">${ART.filter((a) => a.kind === k.id).sort((p, q) => p.start - q.start).map((a) => `<a class="card" href="#art/${a.id}">${icon('art')}<strong>${esc(a.name)}</strong><span class="span">${esc(spanText(a.start, a.end, a.c))}</span><span>${esc(a.region)}</span></a>`).join('')}</div></section>`).join('')}`),
  tours: () => page(`${pageHead('tours', T('Stories'), T('Tours and journeys'))}
    <section class="page-block"><h2>${T('Guided tours')}</h2><div class="cards">${TOURS.map((t) => `<a class="card" href="#tour/${t.id}/1">${icon('tours')}<strong>${esc(t.name)}</strong><span>${esc(t.summary)}</span><em>${T('{n} steps · {a} to {b}', { n: t.steps.length, a: esc(formatYear(t.steps[0].year)), b: esc(formatYear(t.steps.at(-1).year)) })}</em></a>`).join('')}</div></section>
    <div class="page-cols">
      <section class="page-block"><h2>${icon('traveller')}${T('Travellers')}</h2><p class="muted">${T('Switch on the {layer} layer to see who was on the road in the chosen year.', { layer: `<strong>${T('Travellers')}</strong>` })}</p>
        <ul class="built">${[...TRAVELLERS].sort((p, q) => p.start - q.start).map((t) => `<li><a href="#traveller/${t.id}">${esc(t.name)}</a> <span>${esc(t.from)} · ${esc(spanText(t.start, t.end, t.c))}</span></li>`).join('')}</ul></section>
      <section class="page-block"><h2>${icon('trade')}${T('Trade routes')}</h2><p class="muted">${T('Switch on the {layer} layer to see the roads and sea lanes in use.', { layer: `<strong>${T('Trade routes')}</strong>` })}</p>
        <ul class="built">${[...ROUTES].sort((p, q) => p.start - q.start).map((r) => `<li><a href="#route/${r.id}">${esc(r.name)}</a> <span>${r.kind === 'sea' ? T('Sea') : T('Land')} · ${esc(spanText(r.start, r.end, r.c))}</span></li>`).join('')}</ul></section>
    </div>`),
  glossary: () => page(`${pageHead('book', T('Architecture'), T('Glossary'), T('The parts of a building that tell the styles apart. The pictures are from the 3D models of the {site}.', { site: `<a href="${MONUMENTS_SITE}">${T('monuments site')}</a>` }))}
    ${termGrid(TERMS)}`),
  sources: () => page(`${pageHead('sources', T('About the atlas'), T('Sources'), T('Every border on the atlas is approximate, and each map’s note says how it was drawn and how sure it is. These are the works it rests on.'))}
    ${SOURCES.map((g) => `<section class="page-block"><h2>${esc(g.group)}</h2>${g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}<ul class="sources">${g.items.map(srcItem).join('')}</ul></section>`).join('')}
    <section class="page-block"><h2>${T('Not yet consulted')}</h2><ul class="sources">${NOT_YET.map((t) => `<li class="source"><p>${esc(t)}</p></li>`).join('')}</ul></section>
    <section class="page-block"><h2>${T('Found a mistake?')}</h2><p>${T('Tell us in the atlas’s {tracker}, with the source that says otherwise.', { tracker: `<a href="${ISSUES}" rel="noopener" target="_blank">${T('issue tracker')}</a>` })}</p></section>`),
};
// Each page's name, for the window's title.
const PAGE_TITLES = { dynasties: 'Dynasties', coins: 'Coins of the dynasties', styles: 'Styles', monuments: 'Monuments', battles: 'Battles', art: 'Art', tours: 'Tours', glossary: 'Glossary', sources: 'Sources' };
// Which section of the menu an address on the map belongs to.
const SECTION_OF = { ruler: 'dynasties', dynasty: 'dynasties', chart: 'dynasties', style: 'styles', monument: 'monuments', battle: 'battles', art: 'art', tour: 'tours', traveller: 'tours', route: 'tours' };

const pageEl = $('page');
const baseTitle = document.title;
function setView(view, section) {
  document.body.dataset.view = view;
  pageEl.hidden = view === 'map';
  for (const a of document.querySelectorAll('.tl-nav [data-section]')) {
    if (a.dataset.section === section) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}
function openPage(name) {
  stop();
  endCompare();
  pageEl.innerHTML = PAGES[name]();
  // The glossary sits under Styles in the menu, and the coins under Dynasties.
  setView(name === 'home' ? 'home' : 'page', { glossary: 'styles', coins: 'dynasties' }[name] || name);
  document.title = PAGE_TITLES[name] ? `${T(PAGE_TITLES[name])} · ${baseTitle}` : baseTitle;
  pageEl.scrollTop = 0;
  scrollTo(0, 0);
}
// The monuments page's filter by kind.
pageEl.addEventListener('click', (ev) => {
  const chip = ev.target.closest('.chip');
  if (!chip) return;
  for (const c of pageEl.querySelectorAll('.chip')) c.classList.toggle('on', c === chip);
  const t = chip.dataset.type;
  for (const a of pageEl.querySelectorAll('.thumb.mon')) a.hidden = !!t && a.dataset.type !== t;
  for (const s of pageEl.querySelectorAll('.mon-era')) s.hidden = ![...s.querySelectorAll('.thumb.mon')].some((a) => !a.hidden);
});

const narrow = matchMedia('(max-width: 900px)');
function openDetail(html) {
  detail.innerHTML = html;
  detail.hidden = false;
  eraCard.hidden = true;
  $('tl-card').scrollTop = 0;
  // On a phone the card sits below the map: bring it into view.
  if (narrow.matches) detail.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}
function closeDetail() {
  detail.hidden = true;
  eraCard.hidden = false;
}

function setStyleFilter(id) {
  styleFilter = id;
  const f = $('tl-filter');
  f.hidden = !id;
  f.innerHTML = id ? `${T('Only {style}', { style: `<a href="#style/${id}">${esc(styleById.get(id).name)}</a>` })} <button type="button" class="linkish" aria-label="${T('Show all monuments')}">✕</button>` : '';
  const note = detail.querySelector('.filter-note');
  if (note) note.hidden = !id;
  render();
}
detail.addEventListener('click', (ev) => { if (ev.target.closest('[data-clear-style]')) setStyleFilter(null); });
$('tl-filter').addEventListener('click', (ev) => { if (ev.target.closest('button')) setStyleFilter(null); });

/* ---------- the slider ---------- */
const range = $('tl-range'), bands = $('tl-bands');
range.max = MAX;
bands.innerHTML = ERAS.map((e, i) => `<button type="button" class="band" data-i="${i}" title="${esc(e.name)}, ${esc(e.span)}"><span>${esc(e.short)}</span></button>`).join('');
const bandEls = [...bands.children];

const current = { year: -250, focus: null };
function render() {
  const i = eraAt(+range.value), era = ERAS[i], year = current.year;
  const map = mapAt(era, year);
  if (layers.borders) drawMap(map);
  else { shownMap = undefined; fillsG.replaceChildren(); labelsG.replaceChildren(); keyG.hidden = true; todayPath.style.display = ''; }
  drawMapNote(era, map);
  const standing = drawPins(year, era);
  drawCapitals(year);
  drawBattles(year, era, current.focus);
  drawArt(year, current.focus);
  drawRoutes(year, current.focus);
  drawJourneys(year, current.focus);
  if (compareB != null) drawB();
  $('tl-standing').textContent = `${standing === 1 ? T('1 monument standing') : T('{n} monuments standing', { n: standing })}${styleFilter ? `, ${styleById.get(styleFilter).name}` : ''}`;
  drawChart(era, year);
}

function show(pos, { url = true, exact, keep = false, focus = null } = {}) {
  pos = Math.max(0, Math.min(MAX, Math.round(pos)));
  if (+range.value !== pos) range.value = pos;
  // `exact` is a year asked for by address: shown as given, where the slider's step would round it.
  const i = eraAt(pos), era = ERAS[i], year = exact ?? yearAt(pos);
  current.year = year;
  current.focus = focus;
  $('tl-year').textContent = formatYear(year);
  $('tl-era').textContent = era.name;
  range.setAttribute('aria-valuetext', `${formatYear(year)}, ${era.name}`);
  bandEls.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
  drawCard(i);
  drawRuling(year);
  render();
  // While two years are compared, the slider moves the first and the card follows it.
  if (!keep) { if (compareB != null) compareCard(false); else closeDetail(); }
  $('tl-prev').disabled = i === 0;
  $('tl-next').disabled = i === ERAS.length - 1;
  if (url) history.replaceState(null, '', compareB != null ? `#compare/${year}/${compareB}` : `#${year}`);
}

// A band or the arrows open an era at its last year, so all of the era's monuments are on the map.
// The last era runs to this year, which is the very end of the slider.
const openEra = (i) => show(i === ERAS.length - 1 ? MAX : i * STEP + STEP - 1);

range.addEventListener('input', () => { stop(); pinFocus(null); show(+range.value); });
bands.addEventListener('click', (ev) => {
  const b = ev.target.closest('.band');
  if (b) { stop(); openEra(+b.dataset.i); }
});
$('tl-prev').addEventListener('click', () => { stop(); openEra(Math.max(0, eraAt(+range.value) - 1)); });
$('tl-next').addEventListener('click', () => { stop(); openEra(Math.min(ERAS.length - 1, eraAt(+range.value) + 1)); });

/* ---------- layer switches ---------- */
for (const box of document.querySelectorAll('[data-layer]')) {
  box.checked = layers[box.dataset.layer];
  box.addEventListener('change', () => {
    layers[box.dataset.layer] = box.checked;
    try { localStorage.setItem('atlas-layers', JSON.stringify(layers)); } catch (e) { /* private window */ }
    shownMap = undefined;
    render();
  });
}
// Opening a traveller, a route, a school of art or a tour step switches its layer on.
function setLayer(name, on) {
  if (layers[name] === on) return;
  layers[name] = on;
  const box = document.querySelector(`[data-layer="${name}"]`);
  if (box) box.checked = on;
}
// On a phone the layers start folded away.
if (narrow.matches) $('tl-layers').open = false;

/* ---------- play ---------- */
const playBtn = $('tl-play');
let timer = 0;
function stop() {
  if (!timer) return;
  clearInterval(timer);
  timer = 0;
  playBtn.setAttribute('aria-pressed', 'false');
  playBtn.querySelector('.tl-label').textContent = T('Play');
}
playBtn.addEventListener('click', () => {
  if (timer) return stop();
  if (+range.value >= MAX) show(0);
  playBtn.setAttribute('aria-pressed', 'true');
  playBtn.querySelector('.tl-label').textContent = T('Pause');
  // With reduced motion, step an era at a time instead of sweeping through the years.
  const tick = reduceMotion
    ? () => { const i = eraAt(+range.value); if (i >= ERAS.length - 1) return stop(); openEra(i + 1); }
    : () => { const p = +range.value + 2; show(p); if (p >= MAX) stop(); };
  timer = setInterval(tick, reduceMotion ? 2500 : 60);
});

// A monument found by search: its pin is ringed until the year changes.
function pinFocus(id) {
  for (const p of pins) p.a.classList.toggle('found', p.m.id === id);
}

/* ---------- search ---------- */
const q = $('q'), qList = $('q-list');
const INDEX = buildIndex({ monuments: MONUMENTS, eras: ERAS, formatYear, spanText });
let results = [], sel = -1;
function drawResults() {
  const text = q.value.trim();
  const y = parseYear(text);
  results = search(INDEX, text);
  if (y != null) results.unshift({ kind: T('Year'), label: formatYear(clampYear(y)), detail: ERAS[eraAt(posOf(y))].name, href: `#${clampYear(y)}` });
  sel = results.length ? 0 : -1;
  qList.innerHTML = results.length
    ? results.map((r, i) => `<li role="option" id="q-${i}" aria-selected="${i === sel}"><a href="${r.href}" tabindex="-1"><span class="q-kind">${icon(r.icon)}${esc(r.kind)}</span><span class="q-label">${esc(r.label)}</span><span class="q-detail">${esc(r.detail)}</span></a></li>`).join('')
    : (text ? `<li class="q-none">${T('Nothing found. Try a ruler, a place, a style or a year such as 1605 or 250 BCE.')}</li>` : '');
  const open = !!text;
  qList.hidden = !open;
  q.setAttribute('aria-expanded', String(open && results.length > 0));
  q.setAttribute('aria-activedescendant', sel >= 0 ? `q-${sel}` : '');
}
function choose(i) {
  const r = results[i];
  if (!r) return;
  qList.hidden = true;
  q.setAttribute('aria-expanded', 'false');
  q.blur();
  if (location.hash === r.href) fromHash(); else location.hash = r.href;
}
q.addEventListener('input', drawResults);
q.addEventListener('focus', () => { if (q.value.trim()) drawResults(); });
q.addEventListener('keydown', (ev) => {
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    if (!results.length) return;
    ev.preventDefault();
    sel = (sel + (ev.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
    [...qList.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === sel)));
    q.setAttribute('aria-activedescendant', `q-${sel}`);
    qList.children[sel].scrollIntoView({ block: 'nearest' });
  } else if (ev.key === 'Enter') {
    ev.preventDefault();
    choose(sel);
  } else if (ev.key === 'Escape') {
    q.value = '';
    qList.hidden = true;
    q.setAttribute('aria-expanded', 'false');
  }
});
qList.addEventListener('mousedown', (ev) => {
  const li = ev.target.closest('li[role="option"]');
  if (!li) return;
  ev.preventDefault();
  choose(+li.id.slice(2));
});
q.addEventListener('blur', () => setTimeout(() => { qList.hidden = true; q.setAttribute('aria-expanded', 'false'); }, 120));
// "/" focuses the search, as on many sites.
addEventListener('keydown', (ev) => {
  if (ev.key === '/' && document.activeElement !== q && !/input|textarea|select/i.test(document.activeElement.tagName)) { ev.preventDefault(); q.focus(); }
});

/* ---------- addresses ---------- */
// #1605 opens that year; #ruler/akbar, #dynasty/chola, #battle/plassey, #art/pahari, #traveller/xuanzang and
// #route/silk-road open the item at its year; #tour/first-empire/2 opens a step of a tour;
// #style/mughal filters the map to the style; #monument/taj-mahal opens a monument at its year;
// #term/jali opens the glossary at a term; #compare/1605/1805 sets two years side by side; #chart opens the
// dynasty chart under the map, and #map the map at the year last shown (the Mauryas at first).
// #home, or no address, is the homepage; #dynasties, #styles, #monuments, #battles, #art, #tours,
// #glossary and #sources are full pages.
const at = (year, opts) => show(posOf(clampYear(year)), { url: false, exact: clampYear(year), keep: true, ...opts });
const dynastyYear = (d) => (current.year >= d.start && current.year <= d.end ? current.year : Math.round(d.start + Math.min(60, (d.end - d.start) / 2)));
function fromHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [kind, id, step] = h.split('/');
  // The homepage, and the section pages.
  if (h === '' || h === 'home') return openPage('home');
  if (PAGES[kind] && !id) return openPage(kind);
  if (kind === 'term') {
    openPage('glossary');
    const t = termById.has(id) && document.getElementById(`term-${id}`);
    if (t) { t.classList.add('lit'); t.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); }
    return;
  }
  // Everything else is on the map.
  const wasMap = document.body.dataset.view === 'map';
  setView('map', SECTION_OF[kind] || 'map');
  document.title = baseTitle;
  if (!wasMap) shownMap = undefined;
  if (kind !== 'compare') endCompare();
  else {
    // #compare/<year>/<year>; a year left out is the one on the map, and two hundred years on.
    const a = clampYear(parseYear(id ?? '') ?? current.year);
    const b = clampYear(parseYear(step ?? '') ?? (a + 200 <= NOW ? a + 200 : 1947));
    startCompare(b);
    at(a);
    history.replaceState(null, '', `#compare/${a}/${b}`);
    return compareCard(true);
  }
  if (kind === 'ruler' && rulerById.has(id)) { const r = rulerById.get(id); at(r.start); return openDetail(CARDS.ruler(r)); }
  if (kind === 'dynasty' && dynastyById.has(id)) { const d = dynastyById.get(id); at(dynastyYear(d)); return openDetail(CARDS.dynasty(d)); }
  if (kind === 'battle' && battleById.has(id)) { const b = battleById.get(id); at(b.year, { focus: b.id }); return openDetail(CARDS.battle(b)); }
  if (kind === 'traveller' && travellerById.has(id)) {
    const t = travellerById.get(id);
    setLayer('travellers', true);
    at(current.year >= t.start && current.year <= t.end ? current.year : Math.round((t.start + t.end) / 2), { focus: t.id });
    return openDetail(CARDS.traveller(t));
  }
  if (kind === 'route' && routeById.has(id)) {
    const r = routeById.get(id);
    setLayer('trade', true);
    at(current.year >= r.start && current.year <= r.end ? current.year : Math.round(r.start + Math.min(100, (r.end - r.start) / 2)), { focus: r.id });
    return openDetail(CARDS.route(r));
  }
  if (kind === 'tour' && tourById.has(id)) {
    const t = tourById.get(id), n = Math.max(0, Math.min(t.steps.length - 1, (parseInt(step, 10) || 1) - 1)), st = t.steps[n];
    for (const l of st.layers || []) setLayer(l, true);
    // A step about a monument shows every monument and rings its pin.
    const [ok, oid] = (st.open || '').split('/');
    if (ok === 'monument') { setLayer('monuments', true); if (styleFilter) setStyleFilter(null); }
    at(st.year, { focus: st.open ? oid : null });
    pinFocus(ok === 'monument' ? oid : null);
    return openDetail(CARDS.tour(t, n));
  }
  if (kind === 'art' && artById.has(id)) {
    const a = artById.get(id);
    // Opening a school switches the art layer on, so its centres show.
    setLayer('art', true);
    at(current.year >= a.start && current.year <= a.end ? current.year : Math.round((a.start + a.end) / 2), { focus: a.id });
    return openDetail(CARDS.art(a));
  }
  if (kind === 'style' && styleById.has(id)) {
    const s = styleById.get(id);
    styleFilter = s.id;
    at(Math.min(s.end, NOW));
    openDetail(CARDS.style(s));
    return setStyleFilter(s.id);
  }
  if (kind === 'monument' && byId.has(id)) {
    const m = byId.get(id);
    at(m.year);
    pinFocus(m.id);
    return openDetail(CARDS.monument(m));
  }
  if (kind === 'chart') { setChart(true); return at(current.year); }
  const y = parseInt(h, 10);
  show(posOf(Number.isFinite(y) ? clampYear(y) : current.year), { url: Number.isFinite(y), exact: Number.isFinite(y) ? clampYear(y) : current.year });
}
addEventListener('hashchange', fromHash);
fromHash();
