# Historical Atlas of India

A map of the Indian subcontinent with a year slider, from the Indus cities to the Republic: who held
power in each era, where their borders ran, and which monuments stood by that year. In English and
Hindi.

It began as the "India through time" page of
[Monuments of India](https://github.com/amananandrai/monuments-of-india), and every monument on the
map opens its 3D model on the [monuments site](https://monuments-of-india-nu.vercel.app).

## What's in it

| | |
| --- | --- |
| Eras | 13, each with a short history and its maps (39 in all) |
| Rulers | 132 dynasties and 1,821 rulers, 371 of them with a note |
| Monuments | 225, each on the map from the year it was built |
| Architecture | 40 styles in 10 families, and a glossary of 50 building parts |
| Battles | 56, from the Hydaspes to the Bangladesh war |
| Art | 26 schools of sculpture and painting, with 85 of their works |
| Pictures | works of art for 20 schools, 15 coins and 9 paintings of rulers, all openly licensed |
| Stories | 8 guided tours, 11 travellers' journeys and 8 trade routes |
| Sources | 34, each listed with what it is used for |

**The map.** Drag the slider and the borders change. Before 1800 they are drawn after C. Collin
Davies's historical atlas and the evidence of each era. Eight snapshots, from 1022 to 1856, are
traced from Joppen's atlas of 1914. Then come the provinces and princely states of 1939 and 1947,
and every reorganisation of the Republic's states down to today's 28 states and 8 union
territories. Layers show the monuments, capitals, battles, centres of art, travellers and trade
routes, and **Compare** puts two years side by side with what changed between them.

**Rulers and dynasties.** Each dynasty has a card with its capitals, its rulers on a reign
timeline and, where the atlas has them, its monuments, battles, art and coins. Each ruler has a card
with their reign and, where known, their title and a note, with any coins or paintings of their
reign. The era card lists who ruled in the chosen year,
region by region, and the **dynasty chart** sets every region's dynasties side by side.

**Monuments and architecture.** Every monument has a card with its style and, where known, the
ruler or government it was built under. Every style has what to look for, illustrated from the glossary,
and opening a style shows only its monuments on the map.

**Art, coins and paintings.** Each school of art has its centres, what to look for and some of its
best-known works, with where they are now. The pictures come from the Cleveland Museum of Art,
the Metropolitan Museum of Art and the Smithsonian, each credited and linked to the museum's
record.

**Hindi** (हिन्दी, the button in the header, or `?lang=hi`). The whole atlas is in Hindi, from the
interface and the eras to every name and description. Citations, licence terms and the place
names on the map stay as published. The Hindi is machine-written, and a Hindi reader's corrections are welcome.

**Search and links.** Search finds rulers, dynasties, places, styles, battles, works, monuments
and years (`1605`, `250 BCE`) in either script; press `/` to start. Everything has its own
address, such as `#1605`, `#ruler/akbar`, `#dynasty/chola`, `#monument/taj-mahal` or
`#compare/1605/1805`.

## How it is built

A static site with no build step: `index.html`, `css/` and ES modules in `js/`.

| Where | What |
| --- | --- |
| `js/timeline.js` | The page: the map, the slider, the cards and the section pages |
| `js/timeline-data.js` | The eras: their text, dates and what each map draws |
| `js/atlas/` | Dynasties and rulers, styles, battles, art, coins, paintings, travellers, trade routes, tours, sources and search |
| `js/i18n.js`, `js/i18n/` | The choice of language, and the Hindi, fetched only when it is chosen |
| `js/monuments.js`, `js/timeline-map.js`, `js/atlas/ruler-lists.js`, `data/` | Generated: the monuments, the land and rivers, the rulers from the list of kings, and the borders of each date |
| `img/` | The section icons, and the atlas's copies of the monuments' screenshots and the paintings |
| `tools/` | The scripts that make the generated files, and the checker ([tools/README.md](tools/README.md)) |

`node tools/check-atlas.mjs` checks the data before it is published: dates, places and links, that
every picture is openly licensed and credited, and that the Hindi covers everything the page shows.

## Sources

The atlas's **Sources** page (`#sources`) lists every source with what it is used for. In short:

- **Borders:** C. Collin Davies, *An Historical Atlas of the Indian Peninsula* (1949), followed by
  eye, and C. Joppen, *Historical Atlas of India* (1914, public domain), traced. Each shape names its
  sources in `tools/build-timeline-map.py`, and each era's card says how certain its map is.
- **Provinces and states from 1939 on:** the [DataMeet](https://github.com/datameet/maps) 2011
  census districts ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- **Land, rivers and international borders:** [Natural Earth](https://www.naturalearthdata.com)
  (public domain), India point of view.
- **History:** the standard general histories, among them R. C. Majumdar's *History and Culture of
  the Indian People*, Romila Thapar's *Early India* and Satish Chandra's *Medieval India*, and the
  inscriptions and texts each era rests on. Most rulers' reigns and titles come from the BharatRajya
  list of kings (`tools/import-rulers.py`).
- **Pictures:** the open-access collections of the Cleveland Museum of Art (CC0), the Metropolitan
  Museum of Art (public domain) and the Smithsonian (CC0), and the 3D models of the monuments site.

## Deploying

Vercel serves the repository as it is: framework preset "Other", no build command, output
directory `.` (the root). Every push to `main` deploys.

## Licence

The code is [MIT](LICENSE). Data and pictures keep their sources' terms: the DataMeet maps (CC BY
4.0) ask for the credit given above, and every museum picture is credited on the card that shows it.
