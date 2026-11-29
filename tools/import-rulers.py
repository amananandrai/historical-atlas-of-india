#!/usr/bin/env python3
"""Writes js/atlas/ruler-lists.js: the rulers of the atlas's dynasties from the BharatRajya "List of
Kings" spreadsheet (its sheet "Rulers": kingdom or dynasty, ruler, title, reign from, reign to).

The rulers written up in js/atlas/dynasties.js, with their notes and the monuments built in their
reigns, stay as they are: the spreadsheet adds the rest. A row is left out when it is one of the
atlas's own rulers (by name, or by the SAME list below), when it is not a person (a placeholder or a
regency council), when its reign falls outside the dynasty's span in the atlas, or when SKIP names it.
Everything left out is reported.

  python3 tools/import-rulers.py <BharatRajya List of Kings.xlsx>

Needs openpyxl, and node (to read the atlas's dynasties).
"""
import json, os, re, subprocess, sys, unicodedata
from openpyxl import load_workbook

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'js', 'atlas', 'ruler-lists.js')
IMPORT_YEAR = 2026          # the spreadsheet's "today": a reign that runs to it is still going on

# The spreadsheet's kingdoms for each of the atlas's dynasties. The Delhi Sultanate is one kingdom
# there and five dynasties here, told apart by the year a reign began.
KINGDOMS = {
    'western-satraps': ['Western Kshatrapas'], 'gupta': ['Gupta Empire'], 'vakataka': ['Vakataka dynasty'],
    'kalachuri': ['Kalachuri of Mahishmati'], 'pallava': ['Pallava dynasty'], 'badami-chalukya': ['Chalukya (Badami)'],
    'pushyabhuti': ['Pushyabhuti (Vardhana) dynasty'], 'panduvamshi': ['Panduvamshi dynasty'], 'karkota': ['Karkota dynasty of Kashmir'],
    'rashtrakuta': ['Rashtrakuta Empire'], 'gurjara-pratihara': ['Gurjara-Pratihara Empire'], 'pala': ['Pala Empire'],
    'somavamshi': ['Somavamshi dynasty'], 'western-ganga': ['Western Ganga dynasty'], 'chandela': ['Chandela dynasty'],
    'chola': ['Chola dynasty'], 'kalyani-chalukya': ['Western Chalukya Empire'], 'paramara': ['Paramara (Malwa)'],
    'chaulukya': ['Chaulukya (Solanki)'], 'ghaznavid': ['Ghaznavid Empire'], 'ghurid': ['Ghurid Empire'],
    'chahamana': ['Chahamana (Chauhan) of Shakambhari'], 'eastern-ganga': ['Eastern Ganga dynasty'], 'kakatiya': ['Kakatiya dynasty'],
    'hoysala': ['Hoysala Kingdom', 'Hoysala Empire'], 'yadava': ['Seuna (Yadava)'], 'vijayanagara': ['Vijayanagara Empire'],
    'bahmani': ['Bahmani Sultanate'], 'bengal-sultanate': ['Bengal Sultanate'], 'gujarat-sultanate': ['Gujarat Sultanate'],
    'malwa-sultanate': ['Malwa Sultanate'], 'sisodia': ['Udaipur (Mewar)'], 'rathore': ['Rathores of Marwar', 'Jodhpur (Marwar)'],
    'bhati': ['Jaisalmer State'], 'kachwaha': ['Jaipur'], 'tomar-gwalior': ['Tomara dynasty of Gwalior'], 'bundela': ['Bundela dynasty'],
    'namgyal': ['Ladakh (Namgyal)'], 'ahom': ['Ahom Kingdom'], 'koch': ['Cooch Behar'], 'manikya': ['Tripura'], 'meitei': ['Manipur'],
    'malla-bishnupur': ['Mallabhum (Bishnupur)'], 'ahmadnagar': ['Ahmadnagar Sultanate'], 'berar': ['Berar Sultanate'],
    'bidar': ['Bidar Sultanate'], 'bijapur': ['Bijapur (Adil Shahi)'], 'golconda': ['Golconda (Qutb Shahi)'],
    'keladi': ['Ikkeri (Keladi) Nayak'], 'madurai-nayak': ['Madurai Nayak'], 'mughal': ['Mughal Empire'], 'sur': ['Sur Empire'],
    'maratha': ['Maratha Empire'], 'awadh': ['Awadh'], 'nizam': ['Hyderabad'], 'mysore': ['Mysore', 'Mysore Sultanate (Hyder Ali & Tipu)'],
    'travancore': ['Travancore'], 'gaekwad': ['Baroda (Gaekwad)'], 'bengal-nawabs': ['Bengal (Nawab)'], 'scindia': ['Gwalior (Scindia)'],
    'bhopal': ['Bhopal'], 'sikh-empire': ['Sikh Empire'], 'portuguese-india': ['Portuguese India'], 'french-india': ['French India'],
    'east-india-company': ['East India Company'], 'british-raj': ['British Raj'],
    # the dynasties added with this list
    'kadamba': ['Kadamba dynasty (Banavasi)'], 'aulikara': ['Aulikara dynasty (Dasapura)'], 'alchon': ['Alchon Huns'],
    'maitraka': ['Maitraka of Valabhi'], 'later-gupta': ['Later Gupta dynasty'], 'vishnukundin': ['Vishnukundin dynasty'],
    'maukhari': ['Maukhari dynasty'], 'kamarupa': ['Kamarupa'], 'pandya': ['Pandya dynasty'], 'gauda': ['Gauda kingdom (Shashanka)'],
    'eastern-chalukya': ['Eastern Chalukya dynasty'], 'sindh-chach': ['Brahmin dynasty of Sindh'], 'guhila': ['Guhila'],
    'tomara-delhi': ['Tomara dynasty of Delhi'], 'bhauma-kara': ['Bhauma-Kara dynasty'], 'hindu-shahi': ['Hindu Shahi kingdom'],
    'kalachuri-tripuri': ['Kalachuri of Tripuri (Chedi)'], 'chera-perumal': ['Chera Perumal kingdom'], 'utpala': ['Utpala dynasty of Kashmir'],
    'chudasama': ['Chudasama'], 'lohara': ['Lohara dynasty of Kashmir'], 'sena': ['Sena dynasty'], 'gahadavala': ['Gahadavala (Kannauj)'],
    'chutia': ['Chutia (Sadiya) Kingdom'], 'ranthambhor': ['Chahamanas of Ranthambhor'], 'vaghela': ['Vaghela Gujarat'],
    'reddy': ['Reddy kingdom'], 'kashmir-sultanate': ['Kashmir Sultanate'], 'khandesh': ['Khandesh Sultanate'],
    'jaunpur': ['Jaunpur Sultanate'], 'gajapati': ['Gajapati Empire'], 'kumaon-chand': ['Kumaon Chand'], 'bikaner': ['Bikaner'],
    'garha': ['Garha-Katanga'], 'garhwal': ['Garhwal Kingdom'], 'kachari': ['Kachari Kingdom'], 'thanjavur-nayak': ['Tanjore (Thanjavur) Nayak'],
    'sikkim': ['Kingdom of Sikkim (Namgyal)'], 'thanjavur-maratha': ['Thanjavur (Maratha)'], 'bharatpur': ['Bharatpur'],
    'kolhapur': ['Kolhapur'], 'arcot': ['Carnatic (Arcot Nawab)'], 'patiala': ['Patiala'], 'holkar': ['Holkar (Indore State)'],
    'bhonsle-nagpur': ['Nagpur (Bhonsle)'], 'durrani': ['Durrani (Afghan) Empire'], 'jhansi': ['Jhansi'], 'talpur': ['Sindh (Talpur Amirs)'],
    'dogra': ['Dogra J&K'], 'republic-india': ['India'],
}
DELHI = [(1290, 'mamluk'), (1320, 'khalji'), (1414, 'tughlaq'), (1451, 'sayyid'), (9999, 'lodi')]

# The spreadsheet's names for the atlas's own rulers, where they differ too much to be matched.
SAME = {
    ('vakataka', 'Prabhavatigupta (regent)'): 'prabhavatigupta', ('pallava', 'Narasimhavarman II Rajasimha'): 'narasimhavarman-ii',
    ('chola', 'Sundara/Parantaka II'): None, ('mughal', 'Humayun (first reign)'): 'humayun', ('mughal', 'Humayun (restored)'): 'humayun',
    ('maratha', 'Shivaji (Leader)'): 'shivaji', ('maratha', 'Shivaji (Chhatrapati)'): 'shivaji',
    ('mughal', 'Bahadur Shah II / Zafar'): 'bahadur-shah-ii', ('mamluk', 'Ghiyas-ud-din Balban'): 'balban',
    ('tughlaq', 'Ghiyath al-Din Tughlaq'): 'ghiyas-ud-din-tughlaq', ('tughlaq', 'Muhammad bin Tughlaq'): 'muhammad-bin-tughluq',
    ('khalji', 'Ala-ud-din Khalji'): 'alauddin-khalji', ('mamluk', 'Qutb-ud-din Aibak'): 'qutb-ud-din-aibak',
    ('mysore', 'Hyder Ali'): 'haidar-ali',
    ('badami-chalukya', 'Pulakesin II'): 'pulakeshin-ii', ('pushyabhuti', 'Harshavardhana'): 'harsha',
    ('chandela', 'Yasovarman'): 'yashovarman', ('ghurid', "Mu'izz ad-Din Muhammad (Muhammad of Ghor)"): 'muhammad-of-ghor',
    ('chahamana', 'Prithviraja III (Prithviraj Chauhan)'): 'prithviraj-chauhan', ('eastern-ganga', 'Narasimha Deva I'): 'narasimhadeva-i',
    ('kakatiya', 'Ganapati Deva'): 'ganapatideva', ('kakatiya', 'Rudrama Devi'): 'rudramadevi',
    ('bahmani', 'Ala-ud-Din Bahman Shah'): 'alauddin-bahman-shah', ('bengal-sultanate', 'Alauddin Hussain Shah'): 'alauddin-husain-shah',
    ('tomar-gwalior', 'Manasimha Tomar'): 'man-singh-tomar', ('bundela', 'Bir Singh Deo'): 'vir-singh-deo',
    ('malla-bishnupur', 'Raghunath Singha'): 'raghunath-singha', ('madurai-nayak', 'Tirumala Nayaka'): 'thirumalai-nayak',
    ('nizam', 'Asaf Jah VII (Osman Ali Khan)'): 'mir-osman-ali-khan', ('mysore', 'Krishnaraja Wodeyar IV'): 'krishnaraja-wadiyar-iv',
    ('bengal-nawabs', 'Siraj ud-Daulah'): 'siraj-ud-daula', ('bengal-nawabs', 'Mubarak Ali Khan II'): 'humayun-jah',
    ('maratha', 'Baji Rao I'): 'bajirao-i', ('maratha', 'Balaji Baji Rao'): 'balaji-bajirao',
}
# Rows that are not rulers to list, and why.
SKIP = {
    ('sindh-chach', 'Raja Dahir'): 'the same king as "Dahar" above it',
}
# Dynasties whose rows are all left out: the list's dates for the Panduvamshis of Sirpur follow a later
# chronology (Balarjuna in 730–790) than the atlas's (595–655), and the two cannot be mixed.
SKIP_ALL = {'panduvamshi': 'its chronology differs from the atlas\'s'}
# Rows that are not one person: placeholders, interregnums, occupations, and councils of several.
NOT_A_PERSON = re.compile(r'not individually recorded|^unrecorded|^regency council|interregnum|occupation$|^\(| & ', re.I)
# Rows whose title marks them as not rulers of the atlas's dynasty.
SKIP_TITLES = {('east-india-company', 'British Monarch'): "the Company's India is listed by its governors-general"}
# Words after a name that say which of a ruler's reigns a row is; the reigns of one ruler are joined.
QUALIFIER = re.compile(r'\s*\((?:(?:first|second) reign(?:, [^)]*)?|restored|first rule|rebellion rule|regency and claim|Nawab|King)\)$')
# Rulers of the same name in one dynasty who were different people, and are not joined.
DIFFERENT = {('portuguese-india', 'António de Noronha')}
JOIN_GAP = 30               # reigns of one name further apart than this are taken as different people
# The spreadsheet's titles, made consistent.
TITLES = {
    'Governor General': 'Governor-General', 'Governador-General': 'Governor-General',
    'Governor-General (de-facto)': 'Governor-General', 'Governor of Bengal (de-facto)': 'Governor of Bengal',
    'Governor and  Captain-General': 'Governor and Captain-General of India',
    'Government Council': 'Head of the governing council', 'Provisional Junta': 'Head of the provisional junta',
    'Chogyal (regent from 1963)': 'Chogyal',
    'Paramabhattarika Maharajadhiraja Paramesvari; also styled Prithvi Mahadevi': 'Paramabhattarika Maharajadhiraja Paramesvari',
}

def people(did, name, title):
    """The rulers a row names, with their titles. The Maratha rows name the Peshwa and the Chhatrapati of
    their years together ("Baji Rao I / Shahu I (Chhatrapati)"): they are listed apart."""
    name, title = QUALIFIER.sub('', name), TITLES.get(title, title)
    if did == 'maratha':
        m = re.match(r'^(.*) / (.*) \(Chhatrapati\)$', name)
        if m:
            return [(m[1], 'Peshwa'), (m[2], 'Chhatrapati')]
        if name == 'Shivaji II under Regent Tarabai':
            return [('Shivaji II', 'Chhatrapati'), ('Tarabai', 'Regent')]
        return [(name, title or 'Chhatrapati')]
    if name.startswith('Rani Lakshmibai'):
        return [('Rani Lakshmibai', title)]
    return [(name, title)]

def key(s):
    """A name as a set of words: lower case, without accents, brackets, titles or punctuation."""
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'\(.*?\)', ' ', s)
    s = re.sub(r'[^a-z0-9 ]', ' ', s)
    drop = {'the', 'of', 'sultan', 'rana', 'raja', 'rao', 'maharaja', 'maharana', 'lord', 'sawai', 'peshwa', 'shah', 'khan', 'nawab', 'regent', 'minister'}
    return set(w for w in s.split() if w not in drop)
NUMERAL = re.compile(r'^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)$')
def same_person(a, b, a_start, b_start):
    ka, kb = key(a), key(b)
    if not ka or not kb or abs(a_start - b_start) > 30:
        return False
    if {w for w in ka if NUMERAL.match(w)} != {w for w in kb if NUMERAL.match(w)}:
        return False
    return ka <= kb or kb <= ka

def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'\(.*?\)|\[.*?\]', ' ', s)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def main(xlsx):
    atlas = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { DYNASTIES } from './js/atlas/dynasties.js';
console.log(JSON.stringify(DYNASTIES.map((d) => ({ id: d.id, start: d.start, end: d.end,
  rulers: d.rulers.filter((r) => !r.listed).map((r) => ({ id: r.id, name: r.name, start: r.start })) }))));
"""], cwd=ROOT))
    dyn = {d['id']: d for d in atlas}
    used = {r['id'] for d in atlas for r in d['rulers']}
    rows = list(load_workbook(xlsx, read_only=True, data_only=True)['Rulers'].iter_rows(values_only=True))
    head = rows[0]
    rows = [dict(zip(head, r)) for r in rows[1:] if r[0]]
    by_kingdom = {}
    for r in rows:
        by_kingdom.setdefault(r['Kingdom / dynasty'], []).append(r)
    for ks in KINGDOMS.values():
        for k in ks:
            assert k in by_kingdom or k == 'Hoysala Empire', f'no kingdom {k} in the spreadsheet'

    groups = {d: [r for k in ks for r in by_kingdom.get(k, [])] for d, ks in KINGDOMS.items()}
    for r in by_kingdom['Delhi Sultanate']:
        groups.setdefault(next(d for y, d in DELHI if r['Reign from'] < y), []).append(r)

    kept, report, seen = {}, [], set()
    for did, rs in groups.items():
        d = dyn[did]
        rows = [(name, r['Reign from'], r['Reign to'], title, r['Ruler'].strip(), (r['Title'] or '').strip())
                for r in sorted(rs, key=lambda r: (r['Reign from'], r['Reign to']))
                for name, title in people(did, r['Ruler'].strip(), (r['Title'] or '').strip())]
        for name, start, end, title, row_name, row_title in rows:
            why = None
            if did in SKIP_ALL:
                why = SKIP_ALL[did]
            elif (did, row_name) in SKIP:
                why = SKIP[(did, row_name)]
            elif (did, row_title) in SKIP_TITLES:
                why = SKIP_TITLES[(did, row_title)]
            elif NOT_A_PERSON.search(row_name) or NOT_A_PERSON.search(row_title):
                why = 'not one person'
            elif (did, name) in SAME or (did, row_name) in SAME:
                own = SAME.get((did, name)) or SAME.get((did, row_name))
                why = f'the atlas has it as {own}' if own else None
            if why is None:
                own = next((a for a in d['rulers'] if same_person(a['name'], name, a['start'], start)), None)
                if own:
                    why = f"the atlas has it as {own['id']}"
            if why is None and (start < d['start'] - 30 or end > d['end']):
                why = f"its reign {start}–{end} is outside the dynasty's {d['start']}–{d['end']}"
            if why is None and (did, slug(name), start) in seen:
                why = 'listed twice'
            if why:
                report.append(f'  {did}: {name} {start}–{end}: {why}')
                continue
            seen.add((did, slug(name), start))
            # A later reign of a ruler already listed (restored, or a second term) joins the first.
            same = next((p for p in reversed(kept.get(did, [])) if p['name'] == name and (did, name) not in DIFFERENT
                         and start - p['reigns'][-1][1] <= JOIN_GAP), None)
            if same:
                if start <= same['reigns'][-1][1] + 1:
                    same['reigns'][-1][1] = max(end, same['reigns'][-1][1])
                else:
                    same['reigns'].append([start, end])
                same['title'] = title or same['title']
                continue
            kept.setdefault(did, []).append({'name': name, 'reigns': [[start, end]], 'title': title})

    out = {}
    for did, rs in kept.items():
        for p in rs:
            rid = slug(p['name'])
            if rid in used:
                rid = f'{rid}-{did}' if not any(slug(q['name']) == rid for q in rs if q is not p) else f'{rid}-2'
            n = 3
            while rid in used:
                rid, n = f'{slug(p["name"])}-{n}', n + 1
            used.add(rid)
            reigns = [[s, 'NOW' if e >= IMPORT_YEAR else e] for s, e in p['reigns']]
            t = [rid, p['name'], reigns[0][0], reigns[-1][1]]
            if p['title'] or len(reigns) > 1:
                t.append(p['title'] or None)
            if len(reigns) > 1:
                t.append(reigns)
            out.setdefault(did, []).append(t)

    def tup(t):
        if isinstance(t, list):
            return '[' + ', '.join(tup(x) for x in t) + ']'
        return t if t == 'NOW' else json.dumps(t, ensure_ascii=False)
    with open(OUT, 'w') as f:
        f.write('// The rulers of the atlas\'s dynasties from the BharatRajya "List of Kings" spreadsheet, beside the\n'
                '// ones written up in dynasties.js: [id, name, reign from, reign to, title, reigns]. The reigns are\n'
                '// given only for a ruler who reigned more than once. Generated by tools/import-rulers.py; do not\n'
                '// edit by hand.\n'
                'const NOW = new Date().getFullYear();\n\n'
                'export const LISTED = {\n')
        for did in [d['id'] for d in atlas if d['id'] in out]:
            f.write(f"  '{did}': [\n" + ''.join(f'    {tup(t)},\n' for t in out[did]) + '  ],\n')
        f.write('};\n')
    total = sum(len(v) for v in out.values())
    print(f'wrote js/atlas/ruler-lists.js: {total} rulers for {len(out)} dynasties; left out {len(report)}:')
    print('\n'.join(report))

if __name__ == '__main__':
    main(sys.argv[1])
