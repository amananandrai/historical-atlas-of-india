// Which dynasties each coloured territory of the maps stands for, so that a dynasty's own view and the
// tours can light its territory and grey the rest.
//
// A territory is named by its key: the shape id of an era map's `fills` (js/timeline-data.js), or
// '<plate>/<name>' for a territory of one of the plates traced from Joppen (data/plates/). Each key lists
// dynasty ids (js/atlas/dynasties.js). A map stands for many years, so a territory may list the houses
// that held it one after another: only those reigning in the chosen year are lit. An entry written
// [id, from, to] holds the territory only in those years.
//
// These are the atlas's own readings of maps that are themselves approximate. A territory that stands
// for a culture, a conqueror's march or a crowd of small chiefs lists nobody; and about half the
// dynasties never have a territory of their own on any map (their view marks their capitals instead).
// `node tools/check-atlas.mjs` checks every key and id.

const RAJPUTS = ['sisodia', 'rathore', 'kachwaha', 'bhati', 'bikaner'];
const MARATHAS = ['maratha', 'scindia', 'holkar', 'gaekwad', 'bhonsle-nagpur', 'kolhapur'];

export const POLITY = {
  // The older eras' own maps.
  'nanda-325bce': ['haryanka', 'shishunaga', 'nanda'],
  'maurya-250bce': ['maurya'],
  'kushan-150': ['kushan'],
  'satraps-150': ['western-satraps'],
  'satavahana-150': ['satavahana'],
  'gupta-400': ['gupta'],
  'vakataka-400': ['vakataka'],
  'pratihara-850': ['gurjara-pratihara'],
  'pala-850': ['pala'],
  'rashtrakuta-850': ['rashtrakuta'],
  'sultanate-1236': ['mamluk', 'khalji'],
  'mughal-1605': ['mughal'],
  'ahmadnagar-1605': ['ahmadnagar'],
  'bijapur-1605': ['bijapur'],
  'golconda-1605': ['golconda'],
  'company-1805': ['east-india-company'],
  'maratha-1805': MARATHAS,
  'hyderabad-1805': ['nizam'],
  'sikh-1805': ['sikh-empire'],

  // India in 1022.
  '1022/Ghaznavids': ['ghaznavid', 'ghurid'],
  '1022/Kashmir': ['lohara'],
  '1022/Chandelas (Jejakabhukti)': ['chandela'],
  '1022/Malwa (Paramaras)': ['paramara'],
  '1022/Gujarat (Chalukyas)': ['chaulukya'],
  '1022/Rajputs': ['chahamana', 'tomara-delhi', 'gahadavala', 'guhila', 'kachwaha', 'bhati'],
  '1022/Bihar (Palas)': ['pala'],
  '1022/Bengal': ['sena'],
  '1022/Kalinga and Orissa': ['somavamshi', 'eastern-ganga'],
  '1022/Chedi (Kalachuris)': ['kalachuri-tripuri'],
  '1022/Telingana': ['kakatiya'],
  '1022/Chalukyas of Kalyani': ['kalyani-chalukya'],
  '1022/Hoysalas': ['hoysala'],
  '1022/Cholas': ['chola'],
  '1022/Pandyas': ['pandya'],

  // India in 1318.
  '1318/Kashmir': ['kashmir-sultanate'],
  '1318/Kathiawar chiefs': ['chudasama'],
  '1318/Orissa': ['eastern-ganga'],
  '1318/Pandyas of Madurai': ['pandya'],
  '1318/Sultanate of Delhi (Khalji)': ['khalji', 'tughlaq'],

  // India in 1398.
  '1398/Kashmir': ['kashmir-sultanate'],
  '1398/Jaunpur': ['jaunpur'],
  '1398/Bengal': ['bengal-sultanate'],
  '1398/Malwa': ['malwa-sultanate'],
  '1398/Gujarat': ['gujarat-sultanate'],
  '1398/Kutch and Kathiawar chiefs': ['chudasama'],
  '1398/Orissa': ['eastern-ganga', 'gajapati'],
  '1398/Bahmani kingdom': ['bahmani'],
  '1398/Vijayanagara': ['vijayanagara'],
  '1398/Sultanate of Delhi (Tughlaq)': ['tughlaq', 'sayyid'],

  // India in 1525. The plate draws the five Deccan sultanates; until they broke away about 1490 their
  // lands together were the Bahmani kingdom.
  '1525/Kashmir': ['kashmir-sultanate'],
  '1525/Khandesh': ['khandesh'],
  '1525/Gujarat': ['gujarat-sultanate'],
  '1525/Malwa': ['malwa-sultanate'],
  '1525/Berar': [['bahmani', 1450, 1490], 'berar'],
  '1525/Ahmadnagar': [['bahmani', 1450, 1490], 'ahmadnagar'],
  '1525/Bidar': [['bahmani', 1450, 1492], 'bidar'],
  '1525/Bijapur': [['bahmani', 1450, 1490], 'bijapur'],
  '1525/Golconda': [['bahmani', 1450, 1518], 'golconda'],
  '1525/Orissa': ['gajapati'],
  '1525/Bengal': ['bengal-sultanate'],
  '1525/Gondwana': ['garha'],
  '1525/Rajput states': RAJPUTS,
  '1525/Vijayanagara': ['vijayanagara'],
  '1525/Sultanate of Delhi (Lodi)': ['sayyid', 'lodi'],

  // India in 1751. The Company took the revenues of Bengal in 1765.
  '1751/Durrani Afghans': ['durrani'],
  '1751/Mughal Empire': ['mughal'],
  '1751/Jats': ['bharatpur'],
  '1751/Oudh': ['awadh'],
  '1751/Bengal': [['bengal-nawabs', 1717, 1765], ['east-india-company', 1765, 1858]],
  '1751/Rajputs': RAJPUTS,
  '1751/The Nizam': ['nizam'],
  '1751/Carnatic': ['arcot'],
  '1751/Mysore': ['mysore'],
  '1751/Travancore': ['travancore'],
  '1751/Maratha Confederacy': MARATHAS,

  // India in 1795.
  '1795/Durrani Afghans': ['durrani'],
  '1795/East India Company': ['east-india-company'],
  '1795/Oudh': ['awadh'],
  '1795/Rajputs': RAJPUTS,
  '1795/The Nizam': ['nizam'],
  '1795/Carnatic': ['arcot'],
  '1795/Travancore': ['travancore'],
  '1795/Mysore': ['mysore'],
  '1795/Maratha Confederacy': MARATHAS,

  // India in 1823.
  '1823/Sikh kingdom': ['sikh-empire'],
  '1823/Sindh': ['talpur'],
  '1823/Sirhind states': ['patiala'],
  '1823/Oudh': ['awadh'],
  '1823/Rajputs': RAJPUTS,
  '1823/Gujarat states': ['gaekwad'],
  '1823/The Nizam': ['nizam'],
  '1823/Maratha and central states': ['scindia', 'holkar', 'bhonsle-nagpur', 'bhopal', 'jhansi', 'bundela'],
  '1823/Mysore': ['mysore'],
  '1823/Travancore and Cochin': ['travancore'],
  '1823/British territory': ['east-india-company'],

  // India in 1856.
  '1856/Kashmir': ['dogra'],
  '1856/Rajputs': RAJPUTS,
  '1856/Gujarat states': ['gaekwad'],
  '1856/Central India states': ['scindia', 'holkar', 'bhopal', 'jhansi', 'bundela'],
  '1856/The Nizam': ['nizam'],
  '1856/Mysore': ['mysore'],
  '1856/Travancore and Cochin': ['travancore'],
  '1856/British territory': ['east-india-company'],
};

// The provinces and states of 1939 onwards (data/units/) go by their colour class, not one by one.
// The princely states are drawn as a single territory, so no one house is lit by it.
export const UNIT_RULES = {
  1939: { a: ['british-raj'] },
  1947: { a: ['british-raj', 'republic-india'] },
  default: { a: ['republic-india'], b: ['republic-india'], c: ['republic-india'], d: ['republic-india'] },
};

const spans = new Map();
// Told the dynasties once, by the page and by the checker, so that this file need not load them itself.
export function setDynasties(dynasties) { for (const d of dynasties) spans.set(d.id, [d.start, d.end]); }

const held = (entry, year) => {
  const [id, from, to] = Array.isArray(entry) ? entry : [entry];
  const s = spans.get(id);
  return s && year >= Math.max(s[0], from ?? -Infinity) && year <= Math.min(s[1], to ?? Infinity) ? id : null;
};
// The key of a territory of a map: `shape` and `name` as the map draws it, `cls` its colour class.
export const keyOf = (map, shape, name) => (map.plate ? `${map.plate}/${name}` : shape);
// The dynasties a territory stands for in a year.
export function dynastiesOf(map, key, cls, year) {
  const list = map.units ? (UNIT_RULES[map.units] || UNIT_RULES.default)[cls] : POLITY[key];
  return (list || []).map((e) => held(e, year)).filter(Boolean);
}
// Whether a map has a territory for a dynasty in a year.
export function hasTerritory(map, id, year) {
  if (map.units) return Object.entries(UNIT_RULES[map.units] || UNIT_RULES.default).some(([cls]) => dynastiesOf(map, '', cls, year).includes(id));
  const keys = map.plate ? Object.keys(POLITY).filter((k) => k.startsWith(`${map.plate}/`)) : (map.fills || []).map(([s]) => s);
  return keys.some((k) => dynastiesOf(map, k, '', year).includes(id));
}
