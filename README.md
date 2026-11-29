# Historical Atlas of India

A map of the Indian subcontinent with a year slider, from the Indus cities to the Republic: who
held power in each era, where their borders ran, and which monuments stood by that year.

It began as the "India through time" page of
[Monuments of India](https://github.com/amananandrai/monuments-of-india) and is now its own site.
Every monument pin opens that monument's 3D model on the
[monuments site](https://monuments-of-india-nu.vercel.app).

## What it shows

- **A homepage** (`#home`, or no address) with the eras, a card for each section, the monument of the day
  and the guided tours; and **a page for each section**: dynasties (`#dynasties`), styles (`#styles`),
  monuments (`#monuments`), battles (`#battles`), art (`#art`), tours (`#tours`), the glossary
  (`#glossary`) and sources (`#sources`). Anything with a time and a place opens on **the map** (`#map`),
  with its card beside it.
- **Thirteen eras**, each with a short history: who held power, what changed on the map, and key dates.
- **A border map for every era.** Rival powers of the same date are drawn beside the main one:
  - the Harappan world and the lands of the Vedic texts
  - the Nandas and Alexander (c. 325 BCE)
  - the Mauryas (250 BCE)
  - the Kushans, Western Satraps and Satavahanas (c. 150)
  - the Guptas and Vakatakas (c. 400)
  - the struggle for Kannauj (c. 850)
  - the Delhi Sultanate (1236)
  - the Mughals and the Deccan sultanates (1605)
  - the Company, the Marathas and the Nizam (c. 1805)
- **Snapshots traced from Joppen's 1914 atlas:** India in 1022 (Mahmud of Ghazni's time), 1318
  (the Sultanate at its widest), 1398 (when Timur came), 1525 (on the eve of Panipat), 1751, 1795
  (the Marathas at their widest), 1823 (after the Maratha wars) and 1856 (on the eve of the
  revolt), each fitted to the plate's printed grid and traced to within about 20–30 km.
- **The provinces and princely states** of 1939 and of 15 August 1947.
- **The Republic, change by change:** a map for every reorganisation of the states, with the names
  of its day: Republic Day 1950 (Part A, B, C and D states), Andhra State (1953), the States
  Reorganisation Act (1956), Gujarat and Maharashtra (1960), Goa (1961), Nagaland (1963), the
  Punjab (1966), Tamil Nadu (1969), Himachal Pradesh (1971), the North-East (1972), Karnataka
  (1973), Sikkim (1975), Mizoram, Arunachal and Goa as states (1987), Chhattisgarh, Uttaranchal and
  Jharkhand (2000), Uttarakhand and Puducherry (2007), Odisha (2011), Telangana (2014), Jammu and
  Kashmir and Ladakh (2019), and today's 28 states and 8 union territories.
- **A pin for every monument standing by the chosen year**, with its style and the ruler it was built under:
  all 225 monuments of the monuments site, from Dholavira and Lothal to the New Pamban Bridge.
- **Rulers and dynasties:** 132 dynasties and 1,821 rulers, from the Haryankas to the Prime Ministers
  of the Republic, each with a card (reign, capitals, the monuments built in their time, their battles).
  Most reigns and titles come from the BharatRajya list of kings (`tools/import-rulers.py`), the rest
  from the standard histories, and 371 rulers have a note. The era card lists who ruled in the chosen year,
  region by region, and a **dynasty chart** shows every region's dynasties across the era.
- **Rulers in paintings:** nine Mughal, Deccani and Rajput paintings of seven rulers on their cards,
  from Babur in Ibrahim Lodi's palace and Jahangir giving books to shaykhs to Maharana Raj Singh I at an
  elephant fight, from the Smithsonian's National Museum of Asian Art and American Art Museum (CC0), each
  linked to the museum's record.
- **Coins** (`#coins`): 15 coins of the Mauryas, Indo-Greeks, Kushans, Guptas and Mughals, from
  punch-marked silver to Jahangir's zodiac coins, on their dynasties' and rulers' cards. Each picture is
  from the open-access collection of the Cleveland Museum of Art (CC0) or the Metropolitan Museum of
  Art (public domain) and linked to the museum's record.
- **Architecture styles:** 40 styles in 10 families, from the Harappan cities, stupas and Nagara temples
  to Mughal, Gothic Revival and Indo-Saracenic, each with what to look for and its monuments; opening a style shows only its
  monuments on the map. A **glossary** of 50 building parts, 47 of them illustrated with the
  monuments site's 3D models (a part, or a monument that shows it), gives every style its "what to look for".
- **Sculpture and painting:** 26 schools of Indian art, from the Harappan seals, Gandhara and Mathura to
  Chola bronzes, Mughal, Rajasthani and Pahari painting, the Bengal School and the Progressive Artists
  of 1947. Each has its centres, what to look for, some of its best-known works and where they are
  now, and links to its patrons, the architecture of the same world and its monuments. Twenty schools
  show a picture of a work, each from the open-access collection of the Cleveland Museum of Art (CC0)
  or the Metropolitan Museum of Art (public domain) and linked to the museum's record. The **art
  layer** marks the centres at work in the chosen year.
- **Travellers and trade:** 11 travellers' journeys, from Megasthenes, Faxian and Xuanzang to Ibn
  Battuta, Roe and Bernier, each through the places they wrote about; and 8 trade routes by land and
  sea, from the Uttarapatha and the monsoon route to Rome to the Grand Trunk Road.
- **Guided tours** (`#tours`): eight stories told a step at a time, moving the map as they go and
  ringing the monuments they visit: cities, caves and pillars; the first empire; pilgrims' India;
  houses of many faiths; the temple builders of the south; the kingdoms of the North-East; the
  Mughals to the Company; and the cities of the Raj.
- **Compare two years** (`#compare/1605/1805`): two maps side by side, the slider moving the first,
  and a card of what changed between them: the dynasties gone, new and lasting, and the monuments
  built and battles fought in between.
- **Map layers** to switch on and off: borders, monuments, capitals, 56 battles, the schools of art,
  travellers and trade routes.
- **Search** across rulers, dynasties, capitals, styles, glossary terms, battles, schools of art and
  their works, travellers, trade routes, tours, monuments, eras and
  years (`1605`, `250 BCE`); press `/` to start typing.
- **In Hindi** (हिन्दी, the button in the header, or `?lang=hi`): the interface, the thirteen eras with
  their maps' notes, the names of the monuments, dynasties, rulers and styles, and every description:
  rulers' and dynasties' notes, styles and the glossary, battles, schools of art and their works, travellers,
  trade routes, tours, monuments' places and dates, coins, and the sources (whose citations stay as published).
  Search finds names in either script, and years such as `250 ई.पू.`. The Hindi is in `js/i18n/hi.js` (the
  interface, eras and names) and `js/i18n/hi-text.js` (the descriptions), for a Hindi reader to review.
- **A sources page** (`#sources`) listing every map, inscription and history the atlas rests on, what
  each is used for and under what terms, with links to where it shows; each map's note links to it.
- **Direct links** to everything: a year (`#1605`), a ruler (`#ruler/akbar`), a dynasty
  (`#dynasty/chola`), a style (`#style/mughal`), a battle (`#battle/plassey`), a school of art
  (`#art/pahari`), a traveller (`#traveller/xuanzang`), a trade route (`#route/silk-road`), a tour
  step (`#tour/first-empire/3`), a monument (`#monument/taj-mahal`), a glossary term (`#term/jali`),
  two years compared (`#compare/1605/1805`), the dynasty chart (`#chart`), the coins (`#coins`), the map (`#map`), the homepage
  (`#home`) and the section pages above.

## How it is built

A static site with no build step: `index.html`, `css/` and ES modules in `js/`.

| File | What it holds |
| --- | --- |
| `js/timeline-data.js` | The eras: their text, dates and what each map draws |
| `js/timeline.js` | The page: map, slider, era card, pins |
| `js/atlas/dynasties.js`, `styles.js`, `battles.js`, `art.js`, `coins.js`, `portraits.js` | Rulers and dynasties, architecture styles and the glossary, battles, schools of sculpture and painting, coins, rulers in paintings |
| `img/portraits/*.webp` | Made by `tools/sync-portrait-images.py`: the atlas's copies of the paintings of rulers |
| `js/atlas/ruler-lists.js` | Generated: the rest of each dynasty's rulers, from the BharatRajya list of kings |
| `js/atlas/routes.js`, `tours.js` | Travellers and trade routes; the guided tours |
| `js/atlas/sources.js`, `search.js` | The sources page, and the search index |
| `js/i18n.js`, `js/i18n/hi.js`, `hi-ruler-lists.js`, `hi-text.js` | The choice of English or Hindi; the Hindi interface, eras and names, and the Hindi descriptions (fetched only when Hindi is chosen) |
| `img/icons.svg`, `js/icons.js` | The section icons (rulers, dynasties, styles, glossary, art, tours, battles, capitals, travellers, trade, monuments, sources…), one SVG sprite drawn in `currentColor`, and the helper that places them |
| `js/timeline-map.js` | Generated: land, rivers, India's boundary today, and which file holds each older border |
| `data/borders/*.json` | Generated: the borders drawn for the eras before 1939, one file per date, fetched when needed |
| `data/units/*.json` | Generated: the provinces and states of 1939, 1947 and every date of the Republic, fetched when needed |
| `data/plates/*.json` | Generated: the snapshots traced from Joppen's plates, fetched when needed |
| `tools/plates/` | The traced plates and the tools that fit and check them ([how](tools/plates/README.md)) |
| `js/monuments.js` | Generated: the monuments pinned on the map |
| `img/monuments/`, `img/parts/` | Copied: each monument's screenshot (WebP) and the glossary's pictures of 3D parts, from the monuments site's repository (`tools/sync-monument-images.py`) |
| `css/base.css`, `css/timeline.css` | The shared look (matching the monuments site) and the page layout |

The generated files are made by the scripts in [`tools/`](tools/README.md); `node tools/check-atlas.mjs`
checks the dynasties, styles, battles, schools of art, travellers, trade routes, tours and era maps (dates, places, links, that any picture of a work or a coin is CC0 or public domain, and that the Hindi covers everything the page asks for).

## Sources

- **Borders before 1800:** drawn by eye after C. Collin Davies, *An Historical Atlas of the Indian
  Peninsula* (1949), and the evidence each era rests on (excavated sites, inscriptions, treaties).
  They were checked against C. Joppen, *Historical Atlas of India* (1914, public domain,
  [archive.org](https://archive.org/details/historicalatlaso00jopprich)). Each shape names its
  sources in `tools/build-timeline-map.py`, and each era's card says how certain its map is.
- **Princely states:** traced from plate 33 of Joppen's atlas, "The Indian Empire in 1914"
  (`tools/trace-princely-states.py`).
- **Provinces and states from 1939 on:** 2011 census districts by the
  [DataMeet India community](https://github.com/datameet/maps)
  ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), joined into the units of each date
  (`tools/build-state-maps.py`).
- **Land, rivers, and the borders of Pakistan, Bangladesh and Kashmir:**
  [Natural Earth](https://www.naturalearthdata.com) (public domain), India point of view.

## Deploying

Vercel serves the repository as it is: framework preset "Other", no build command, output
directory `.` (the root). Every push to `main` deploys.

## Licence

Code: [MIT](LICENSE). Derived map data keeps its sources' terms: DataMeet's CC BY 4.0 asks for the
credit given above.
