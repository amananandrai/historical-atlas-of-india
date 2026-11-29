// Old views of the monuments, for their cards: Thomas Daniell's aquatints from "Oriental Scenery"
// (1795–1803), from Cooper Hewitt, Smithsonian Design Museum (CC0), each linked to the museum's record.
// The titles are Daniell's own, with his spellings; the date and artist are the museum's. The atlas
// keeps its own copy of each picture (img/views/, made from `from` by tools/sync-smithsonian-images.py).
const DANIELL = (id, monument, name, record, acc, ids) => ({
  id, monument, name, date: '1795–1803', artist: 'Thomas Daniell', img: `img/views/${id}.webp`,
  from: `https://ids.si.edu/ids/deliveryService?id=${ids}&max=1600`, where: 'Cooper Hewitt, Smithsonian Design Museum',
  credit: `Cooper Hewitt, Smithsonian Design Museum, ${acc}`, licence: 'CC0', record: `https://collection.cooperhewitt.org/view/objects/asitem/id/${record}`,
});

export const VIEWS = [
  DANIELL('jama-masjid-daniell', 'jama-masjid', 'The Jummah Musjed, Delhi', 109593, '1953-78-80', 'CHSDM-67877A1AE9802-000001'),
  DANIELL('humayuns-tomb-daniell', 'humayuns-tomb', 'View at Delhi, near the Mausoleum of Humanioon', 109588, '1953-78-76', 'CHSDM-6018A46BBA992-000001'),
  DANIELL('purana-qila-daniell', 'purana-qila', 'The Western Entrance of Shere Shah’s Fort, Delhi', 109527, '1953-78-20', 'CHSDM-3F81732DFA832-000001'),
  DANIELL('akbars-tomb-daniell', 'akbars-tomb', 'Gate of the Tomb of the Emperor Akbar, at Secundra, near Agra', 109560, '1953-78-50', 'CHSDM-CD9A92278A6B2-000001'),
  DANIELL('brihadeeswara-daniell', 'brihadeeswara-temple', 'The Great Pagoda, Tanjore', 109543, '1953-78-35', 'CHSDM-22CC1BB401A52-000001'),
  DANIELL('brihadeeswara-nandi-daniell', 'brihadeeswara-temple', 'The Great Bull, an Hindoo Idol, at Tanjore', 109534, '1953-78-27', 'CHSDM-E0218FCBE4042-000001'),
  DANIELL('meenakshi-daniell', 'meenakshi-temple', 'An Hindoo Temple, at Madura', 109541, '1953-78-33', 'CHSDM-09B5CE98F40C2-000001'),
  DANIELL('pancha-rathas-daniell', 'pancha-rathas', 'Sculptured Rocks, at Mavalipuram, on the Coast of Coromandel', 109544, '1953-78-36', 'CHSDM-43327E5E4D202-000001'),
  DANIELL('elephanta-entrance-daniell', 'elephanta-caves', 'The Entrance to the Elephanta Cave', 109571, '1953-78-60', 'CHSDM-D2D718E6F36C2-000001'),
  DANIELL('elephanta-interior-daniell', 'elephanta-caves', 'Part of the Interior of the Elephanta', 109569, '1953-78-59', 'CHSDM-1F8E00C5C2C62-000001'),
  DANIELL('fort-st-george-daniell', 'fort-st-george', 'Western Entrance of Fort St. George', 109525, '1953-78-19', 'CHSDM-7746ED82EBBC2-000001'),
  DANIELL('writers-building-daniell', 'writers-building', 'The Writer’s Buildings, Calcutta', 109594, '1953-78-9', 'CHSDM-DAE7F1D81ED62-000001'),
];

export const viewsOf = (monument) => VIEWS.filter((v) => v.monument === monument);
