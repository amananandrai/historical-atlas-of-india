// The reference pages (reference.html): the glossary, the sources and the note about the atlas, as one
// plain page with no map. Addresses: #glossary, #sources, #about, and #term-<id> for one term.
import { TERMS } from './atlas/styles.js';
import { SOURCES, NOT_YET, ISSUES } from './atlas/sources.js';
import { ABOUT } from './atlas/about.js';
import { MONUMENTS_SITE } from './monuments.js';
import { fold } from './atlas/search.js';
import { HI, T, localise, localisePage } from './i18n.js';

localise({ terms: TERMS, sources: SOURCES, about: ABOUT });
localisePage(document);

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GITHUB = 'https://github.com/amananandrai/historical-atlas-of-india';

const lang = $('ref-lang');
if (HI) Object.assign(lang, { textContent: 'English', lang: 'en', hreflang: 'en' });
lang.addEventListener('click', (ev) => { ev.preventDefault(); location.href = `${location.pathname}?lang=${HI ? 'en' : 'hi'}${location.hash}`; });

// The glossary, in the order of the alphabet, each term with its picture where there is one.
const termPic = (t) => (t.img ? `img/parts/${t.img}.jpg` : t.view ? `img/monuments/${t.view}.webp` : '');
const terms = [...TERMS].sort((a, b) => a.name.localeCompare(b.name, HI ? 'hi' : 'en'));
$('glossary-lede').innerHTML = T('{n} parts of a building that tell the styles apart. The pictures are from the 3D models of the {site}.', { n: TERMS.length, site: `<a href="${MONUMENTS_SITE}">${T('monuments site')}</a>` });
$('terms').innerHTML = terms.map((t) => { const pic = termPic(t); return `<div class="ref-term" id="term-${t.id}" data-key="${esc(fold(`${t.name} ${t.en || ''} ${t.def}`))}">${pic ? `<img src="${pic}" alt="" loading="lazy">` : ''}<dt>${esc(t.name)}</dt><dd>${esc(t.def)}</dd></div>`; }).join('');
$('term-q').addEventListener('input', (ev) => {
  const words = fold(ev.target.value).split(' ').filter(Boolean);
  let shown = 0;
  for (const n of $('terms').children) { n.hidden = !words.every((w) => n.dataset.key.includes(w)); if (!n.hidden) shown++; }
  $('terms-none').hidden = shown > 0;
});

// The sources. A link "seen at" goes to that place in the atlas.
const atHref = (h) => (h === 'glossary' || h === 'sources' ? `#${h}` : `index.html#${h}`);
const srcItem = (it) => `<li><p>${esc(it.cite)}${it.url ? ` <a href="${it.url}" rel="noopener" target="_blank">${T('Link')}</a>` : ''}</p>
  ${it.terms ? `<p class="ref-muted">${esc(it.terms)}</p>` : ''}${it.use ? `<p>${esc(it.use)}</p>` : ''}
  ${(it.at || []).length ? `<p class="ref-muted">${T('Seen at')} ${it.at.map(([h, t]) => `<a href="${atHref(h)}">${esc(t)}</a>`).join(', ')}</p>` : ''}</li>`;
$('source-groups').innerHTML = `${SOURCES.map((g) => `<h2>${esc(g.group)}</h2>${g.note ? `<p class="ref-muted">${esc(g.note)}</p>` : ''}<ul class="ref-sources">${g.items.map(srcItem).join('')}</ul>`).join('')}
  <h2>${T('Not yet consulted')}</h2><ul class="ref-sources">${NOT_YET.map((t) => `<li><p>${esc(t)}</p></li>`).join('')}</ul>`;

$('about-text').innerHTML = `${ABOUT.map((a) => `<h2 id="about-${a.id}">${esc(a.title)}</h2><p>${esc(a.text)}</p>`).join('')}
  <p class="ref-links"><a href="${ISSUES}" rel="noopener" target="_blank">${T('Issue tracker')}</a> · <a href="${GITHUB}" rel="noopener" target="_blank">GitHub</a> · <a href="${MONUMENTS_SITE}">${T('Monuments in 3D')}</a></p>`;

// #term-jali lights the term; the page's own sections are marked in the list as they are read.
function mark() {
  for (const n of document.querySelectorAll('.ref-term.lit')) n.classList.remove('lit');
  const t = location.hash.startsWith('#term-') && document.getElementById(location.hash.slice(1));
  if (t) { t.classList.add('lit'); t.scrollIntoView({ block: 'center' }); }
  else if (location.hash.length > 1) { const s = document.getElementById(location.hash.slice(1)); if (s) s.scrollIntoView(); }
}
addEventListener('hashchange', mark);
mark();
const links = [...document.querySelectorAll('.ref-toc a')];
new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) for (const a of links) { if (a.getAttribute('href') === `#${e.target.id}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
}, { rootMargin: '-20% 0px -70% 0px' }).observe($('glossary'));
for (const id of ['sources', 'about']) new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) for (const a of links) { if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
}, { rootMargin: '-20% 0px -70% 0px' }).observe($(id));
