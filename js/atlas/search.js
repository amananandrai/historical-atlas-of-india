// The atlas's search: one index of rulers, dynasties, capitals, styles, building parts, battles,
// schools of art and their works, travellers, trade routes, tours, monuments and eras, each with the address it opens. Years are understood too: "1605", "250 BCE",
// "250 bc", "-250".
import { DYNASTIES, RULERS, reignsOf } from './dynasties.js';
import { FAMILIES, STYLES, TERMS } from './styles.js';
import { BATTLES } from './battles.js';
import { ART } from './art.js';
import { COINS } from './coins.js';
import { TRAVELLERS, ROUTES, pathsOf } from './routes.js';
import { TOURS } from './tours.js';
import { T } from '../i18n.js';

// Lower case, without accents or punctuation, so "Rajendra" finds "Rājendra" and "Asoka" finds "Ashoka".
// Devanagari is kept, without the nukta and with candrabindu as anusvara, so "कुतुब" finds "क़ुतुब".
export const fold = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f\u093c]/g, '').replace(/\u0901/g, '\u0902').toLowerCase()
  .replace(/[’'`]/g, '').replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').trim();
// Common alternative spellings of Indian names.
const variants = (s) => [s, s.replace(/sh/g, 's'), s.replace(/ph/g, 'p'), s.replace(/aa/g, 'a'), s.replace(/w/g, 'v')];

export function buildIndex({ monuments, eras, formatYear, spanText }) {
  const items = [];
  // `icon` names the item's kind in img/icons.svg.
  const add = (icon, kind, label, detail, href, extra = '') => {
    const keys = [...new Set(variants(fold(`${label} ${extra}`)))];
    items.push({ icon, kind, label, detail, href, keys, name: fold(label) });
  };
  for (const d of DYNASTIES) add('dynasty', T('Dynasty'), d.name, spanText(d.start, d.end, d.c), `#dynasty/${d.id}`, d.en);
  for (const r of RULERS) add('crown', T('Ruler'), r.name, `${r.dynasty.name}, ${reignsOf(r).map(([a, b]) => spanText(a, b, r.c)).join(', ')}`, `#ruler/${r.id}`, r.en);
  const dynastyName = new Map(DYNASTIES.map((d) => [d.id, d]));
  for (const c of COINS) { const d = dynastyName.get(c.dynasty); add('coin', T('Coin'), c.name, `${d.name}, ${c.date}`, c.ruler ? `#ruler/${c.ruler}` : `#dynasty/${c.dynasty}`, `coin ${T('Coin')} ${T('Coins')} ${c.en || ''} ${d.en || ''} ${c.about}`); }
  const capitals = new Map();
  for (const d of DYNASTIES) for (const [name] of d.capitals) {
    if (!capitals.has(name)) capitals.set(name, []);
    capitals.get(name).push(d);
  }
  for (const [name, ds] of capitals) {
    add('capital', T('Capital'), name, T('of the {list}', { list: ds.map((d) => d.name).join(', ') }), `#dynasty/${ds[0].id}`);
  }
  for (const s of STYLES) add('styles', T('Style'), s.name, `${spanText(s.start, s.end)} · ${s.region}`, `#style/${s.id}`, `${FAMILIES.find((f) => f.id === s.family).name} ${s.en || ''}`);
  for (const f of FAMILIES) add('styles', T('Styles'), f.name, STYLES.filter((s) => s.family === f.id).map((s) => s.name).join(', '), '#styles');
  for (const t of TERMS) add('book', T('Glossary'), t.name, t.def, `reference.html#term-${t.id}`, t.en || '');
  for (const b of BATTLES) add('battle', T('Battle'), b.name, `${b.c ? T('c. ') : ''}${formatYear(b.year)} · ${b.sides}`, `#battle/${b.id}`, b.en || '');
  for (const a of ART) {
    add('art', T('Art'), a.name, `${a.kind === 'sculpture' ? T('Sculpture') : T('Painting')}, ${spanText(a.start, a.end, a.c)} · ${a.region}`, `#art/${a.id}`, `${a.kind} ${a.en || ''} ${a.centres.map(([n]) => n).join(' ')}`);
    for (const w of a.works) add('art', T('Artwork'), w.name, `${a.name} · ${w.date} · ${w.where}`, `#art/${a.id}`, w.en || '');
  }
  add('art', T('Art'), T('Sculpture and painting'), T('{n} schools of Indian art', { n: ART.length }), '#art', 'art painting sculpture bronze');
  for (const t of TRAVELLERS) add('traveller', T('Traveller'), t.name, `${t.from}, ${T('in India {span}', { span: spanText(t.start, t.end, t.c) })}`, `#traveller/${t.id}`, `${t.en || ''} ${t.account} ${t.stops.map(([n]) => n || '').join(' ')}`);
  for (const r of ROUTES) add('trade', T('Trade route'), r.name, `${r.kind === 'sea' ? T('By sea') : T('By land')}, ${spanText(r.start, r.end, r.c)}`, `#route/${r.id}`, `trade ${r.en || ''} ${r.goods} ${pathsOf(r).flatMap((p) => p.pts).map(([n]) => n || '').join(' ')}`);
  for (const t of TOURS) add('tours', T('Tour'), t.name, t.summary, `#tour/${t.id}/1`, `tour ${t.en || ''}`);
  add('tours', T('Tours'), T('Tours'), T('Short stories told on the map'), '#tours', 'tour tours guided');
  add('traveller', T('Travellers'), T('Travellers'), T('{n} travellers', { n: TRAVELLERS.length }), '#travellers', 'travellers journeys');
  add('trade', T('Trade routes'), T('Trade routes'), T('{n} routes', { n: ROUTES.length }), '#routes', 'trade routes roads sea lanes');
  add('book', T('Glossary'), T('Glossary'), T('The parts of a building that tell the styles apart.'), 'reference.html#glossary', 'glossary terms');
  add('sources', T('Sources'), T('Sources'), T('The maps, inscriptions and histories the atlas rests on.'), 'reference.html#sources', 'sources references bibliography about');
  for (const m of monuments) add('monument', T('Monument'), m.name, `${m.place} · ${m.built}`, `#monument/${m.id}`, `${m.place} ${m.enPlace || ''} ${m.en || ''}`);
  for (const e of eras) add('era', T('Era'), e.name, e.span, `#${Math.min(e.end, e.start + Math.round((e.end - e.start) * 0.6))}`, `${e.short} ${e.en || ''}`);
  return items;
}

// A year typed as a number, with BCE/BC/CE/AD or a minus sign.
export function parseYear(q) {
  // Hindi years too: Devanagari digits, and ई.पू. (BCE) or ई. (CE) after the number.
  const raw = String(q).trim().replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
    .replace(/ईसा\s*पूर्व|ई\.?\s*पू\.?/g, ' bce').replace(/ईस्वी|ई\./g, ' ce');
  if (/^-\d{1,4}$/.test(raw)) return parseInt(raw, 10);
  const m = fold(raw).match(/^(\d{1,4})\s*(bce|bc|ce|ad)?$/);
  if (!m) return null;
  const y = parseInt(m[1], 10);
  return m[2] === 'bce' || m[2] === 'bc' ? -y : y;
}

// Results for a query, best first: whole-name prefix, then a word prefix, then anywhere.
export function search(items, q, limit = 8) {
  const f = fold(q);
  if (!f) return [];
  const words = f.split(' ');
  const scored = [];
  for (const it of items) {
    let score = 0;
    for (const k of it.keys) {
      if (!words.every((w) => k.includes(w))) continue;
      let s = 1;
      if (it.name.startsWith(f) || k.startsWith(f)) s = 4;
      else if (words.every((w) => k.split(' ').some((kw) => kw.startsWith(w)))) s = 3;
      score = Math.max(score, s);
    }
    if (score) scored.push([score, it]);
  }
  scored.sort((a, b) => b[0] - a[0] || a[1].label.length - b[1].label.length);
  return scored.slice(0, limit).map(([, it]) => it);
}
