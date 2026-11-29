# Tools

Scripts that generate the atlas's data. Their output is committed, so the site itself needs none of them.

| Script | What it makes |
| --- | --- |
| `node tools/sync-monuments.mjs [monuments checkout]` | `js/monuments.js`: the monuments pinned on the map, from the monuments site's `js/data.js` (from GitHub, or a local checkout). Run it when monuments are added there. |
| `python3 tools/sync-monument-images.py <monuments checkout>` | `img/monuments/<id>.webp` and `img/parts/<name>.jpg`: each monument's screenshot and the glossary's part pictures, copied from a local checkout of the monuments site (which no longer deploys them). Run it after `sync-monuments.mjs`, or when the screenshots there change. Needs Pillow. |
| `python3 tools/trace-princely-states.py <scan.png> <natural-earth>` | `tools/data/princely-states-1914.geojson`: the princely states traced from plate 33 of Joppen's *Historical Atlas of India* (1914). How to get the scan is in the script. |
| `python3 tools/build-state-maps.py <datameet-districts> <natural-earth>` | `tools/data/state-snapshots.geojson`: the provinces and states of 1939, 1947 and every reorganisation of the Republic's states from 1950 to today, from the DataMeet 2011 districts (`Districts/Census_2011/2011_Dist.*`). |
| `tools/plates/scan.py`, `fit.py`, `check.py` | Cut a plate of Joppen's atlas from the scan, fit its printed grid, and draw a tracing back on it. See [plates/README.md](plates/README.md). |
| `python3 tools/build-timeline-map.py <natural-earth>` | `js/timeline-map.js`: land, rivers and India's boundary today; `data/borders/<date>.json`: the borders drawn for the older eras, one file per date; `data/plates/<date>.json` from the traced plates in `tools/plates/`; and `data/units/<date>.json`: the two files above as shapes with label points, one file per date. |
| `python3 tools/sync-smithsonian-images.py` | `img/portraits/<id>.webp` and `img/views/<id>.webp`: a copy of each painting of a ruler in `js/atlas/portraits.js` and each old view of a monument in `js/atlas/views.js`, from the Smithsonian's open-access images (CC0), at most 900 and 1200 pixels on a side. The atlas keeps its own copies because the Smithsonian's image server answers browsers with a check page. Needs Pillow. |
| `python3 tools/sync-commons-coins.py` | `img/coins/<id>.webp`: a copy of each coin picture in `js/atlas/coins.js` that comes from Wikimedia Commons, from the file's 500-pixel thumbnail. The atlas keeps its own copies so its pages don't depend on Commons' servers. Needs Pillow. |
| `python3 tools/import-rulers.py <List of Kings.xlsx>` | `js/atlas/ruler-lists.js`: the rulers of the atlas's dynasties from the BharatRajya "List of Kings" spreadsheet, beside those written up in `js/atlas/dynasties.js`. It leaves out the rows that are the atlas's own rulers, that are not one person, or whose reigns fall outside the dynasty's span, and reports each with its reason. New rulers need their Hindi names in `js/i18n/hi-ruler-lists.js`; the check below lists any that are missing. Needs openpyxl. |
| `node tools/check-atlas.mjs` | Checks `js/atlas/`: every date within its dynasty, every capital, battle, art centre, journey and trade route on the map, every tour step linked to something real, every monument link real, every monument in exactly one style, every monument screenshot, glossary picture and painting of a ruler and old view of a monument in `img/`, any picture of a work of art CC0 or public domain with its museum record, every coin picture openly licensed and credited (a Commons one with its copy in `img/coins/`), every coin within its dynasty and linked to its ruler, every era map's shapes in their files, and the Hindi covering every name, era and word of the interface and description. Exits 1 on a problem. |

The Python scripts need shapely, plus pyshp for the districts and Pillow and numpy for the trace.
The Natural Earth folder holds `ne_50m_land`, `ne_50m_rivers_lake_centerlines`,
`ne_10m_admin_0_countries_ind` and `ne_10m_admin_1_states_provinces`, as GeoJSON from
https://github.com/nvkelso/natural-earth-vector/tree/master/geojson.
