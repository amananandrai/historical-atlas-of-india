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
| Monuments | 250, each on the map from the year it was built |
| Architecture | 40 styles in 10 families, and a glossary of 50 building parts |
| Battles | 56, from the Hydaspes to the Bangladesh war |
| Art | 26 schools of sculpture and painting, with 85 of their works |
| Pictures | works of art for 20 schools, 53 coins, 9 paintings of rulers and 12 old views of monuments, all openly licensed |
| Stories | 9 guided tours, 11 travellers' journeys and 8 trade routes |
| Sources | 34, each listed with what it is used for |

**Four parts.** The menu has *India through time* (one map of the whole subcontinent with the year
slider), *Dynasties* (one dynasty at a time, in a view of its own), *Tours* (stories told on the map
a step at a time) and *Explore* (the monuments, styles, battles, art, coins, travellers and trade
routes as lists). The glossary, the sources and a note about the atlas are apart, on a plain
**Reference** page (`reference.html`).

**The map.** Drag the slider and the borders change. Before 1800 they are drawn after C. Collin
Davies's historical atlas and the evidence of each era. Eight snapshots, from 1022 to 1856, are
traced from Joppen's atlas of 1914. Then come the provinces and princely states of 1939 and 1947,
and every reorganisation of the Republic's states down to today's 28 states and 8 union
territories. Layers show the monuments, capitals, battles, centres of art, travellers and trade
routes, and **Compare** puts two years side by side with what changed between them.

**Rulers and dynasties.** A dynasty opens in its own view. The map zooms to its territory, which
keeps its colour while every other power of the time is greyed and unnamed, and shows only its own
capitals, monuments, battles, art, travellers and roads; a bar under the map moves through the
dynasty's years. Which territory belongs to which dynasty is in `js/atlas/polities.js`. About half
the dynasties never have a border of their own on any map, and their view rings the capital
instead. Beside the map is the dynasty's card, with its capitals, its rulers on a reign
timeline and, where the atlas has them, its monuments, battles, art and coins. Each ruler has a card
with their reign and, where known, their title and a note, with any coins or paintings of their
reign. The era card lists who ruled in the chosen year,
region by region, and the **dynasty chart** sets every region's dynasties side by side.

**Monuments and architecture.** Every monument has a card with its style and, where known, the
ruler or government it was built under; ten have Thomas Daniell's views of them from about 1800. Every style has what to look for, illustrated from the glossary,
and opening a style shows only its monuments on the map.

**Art, coins and paintings.** Each school of art has its centres, what to look for and some of its
best-known works, with where they are now. The pictures come from the Cleveland Museum of Art,
the Metropolitan Museum of Art and the Smithsonian, and some coins from Wikimedia Commons, each
credited and linked to its record.

**Tours.** A tour fills the window. Each step zooms the map to its place and shows only what the
step is about (a monument and its builders' territory, a battle and the powers that fought it, a
journey with its places named, the states a reorganisation made), and lines draw themselves in. Nothing moves until the reader asks:
Next, Back, the dots, or the arrow keys. Readers who ask for reduced motion get no animation.

**Travellers and trade routes.** Each opens alone on the map with its places named. A line is a
smooth curve through the places an account names and through unnamed shaping points that keep a
road to its pass or valley and a sea lane off the land; `node tools/check-atlas.mjs` fails if a sea
leg crosses land. A port or a road appears from the year it was opened (the Cape route reaches
Madras in 1639 and Calcutta in 1690). The lines are the atlas's reading of the accounts, not
surveys, and the shaping points between named places have not each been checked against the texts.

**Hindi** (हिन्दी, the button in the header, or `?lang=hi`). The whole atlas is in Hindi, from the
interface and the eras to every name and description. Citations, licence terms and the place
names on the map stay as published. The Hindi is machine-written, and a Hindi reader's corrections are welcome.

**Search and links.** Search finds rulers, dynasties, places, styles, battles, works, monuments
and years (`1605`, `250 BCE`) in either script; press `/` to start. Everything has its own
address, such as `#1605`, `#ruler/akbar`, `#dynasty/chola` (or `#dynasty/chola/1025` for a year),
`#tour/first-empire/2`, `#traveller/xuanzang`, `#monument/taj-mahal` or `#compare/1605/1805`. The
older addresses `#glossary`, `#sources` and `#term/jali` lead on to the Reference page.

## Sources

The atlas's **Sources** (`reference.html#sources`) list every source with what it is used for. In short:

- **Borders:** C. Collin Davies, *An Historical Atlas of the Indian Peninsula* (1949), followed by
  eye, and C. Joppen, *Historical Atlas of India* (1914, public domain), traced. Each era's card
  says how certain its map is.
- **Provinces and states from 1939 on:** the [DataMeet](https://github.com/datameet/maps) 2011
  census districts ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- **Land, rivers and international borders:** [Natural Earth](https://www.naturalearthdata.com)
  (public domain), India point of view.
- **History:** the standard general histories, among them R. C. Majumdar's *History and Culture of
  the Indian People*, Romila Thapar's *Early India* and Satish Chandra's *Medieval India*, and the
  inscriptions and texts each era rests on. Most rulers' reigns and titles come from the BharatRajya
  list of kings.
- **Pictures:** the open-access collections of the Cleveland Museum of Art (CC0), the Metropolitan
  Museum of Art (public domain) and the Smithsonian (CC0), and the 3D models of the monuments site.

## Deploying

Vercel serves the repository as it is: framework preset "Other", no build command, output
directory `.` (the root). Every push to `main` deploys.

## Licence

The code is [MIT](LICENSE). Data and pictures keep their sources' terms: the DataMeet maps (CC BY
4.0) ask for the credit given above, and every museum picture is credited on the card that shows it.
