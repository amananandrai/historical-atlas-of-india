// Rulers in paintings, for their cards: portraits and court scenes from the Smithsonian's open-access
// collections (CC0), the National Museum of Asian Art and the Smithsonian American Art Museum, each linked
// to the museum's record. The title, date and painter are the museum's; a "?" is the museum's doubt.
// The atlas keeps its own copy of each picture (img/portraits/, made from `from` by
// tools/sync-smithsonian-images.py).
const IDS = (ids) => `https://ids.si.edu/ids/deliveryService?id=${ids}&max=1200`;
const NMAA = (acc, ids) => ({
  where: 'National Museum of Asian Art, Smithsonian Institution', from: IDS(ids),
  credit: `National Museum of Asian Art, ${acc}`, licence: 'CC0', record: `https://asia.si.edu/object/${acc}/`,
});
const SAAM = (acc, id, ids) => ({
  where: 'Smithsonian American Art Museum', from: IDS(ids),
  credit: `Smithsonian American Art Museum, ${acc}`, licence: 'CC0', record: `https://americanart.si.edu/collections/search/artwork/?id=${id}`,
});

export const PORTRAITS = [
  { id: 'babur-lodi-palace', img: 'img/portraits/babur-lodi-palace.webp', ruler: 'babur', name: 'Babur entertains in Sultan Ibrahim Lodi’s palace, from a Baburnama', date: 'c. 1585', artist: 'Farrukh Beg', ...NMAA('S1986.232', 'FS-7421_24') },
  { id: 'jahangir-books', img: 'img/portraits/jahangir-books.webp', ruler: 'jahangir', name: 'Jahangir giving books to shaykhs, from the St. Petersburg Album', date: 'c. 1620', artist: 'attributed to Lalchand', ...NMAA('F1931.20', 'FS-8184_03') },
  { id: 'jahangir-nur-jahan', img: 'img/portraits/jahangir-nur-jahan.webp', ruler: 'jahangir', name: 'Jahangir and Prince Khurram entertained by Nur Jahan', date: 'c. 1640–50', ...NMAA('F1907.258', 'FS-F1907.258_001') },
  { id: 'jahangir-portrait', img: 'img/portraits/jahangir-portrait.webp', ruler: 'jahangir', name: 'Portrait of Jahangir', date: 'c. 1620', ...SAAM('1929.8.353', 24790, 'SAAM-1929.8.353_1') },
  { id: 'shah-jahan-sundar-das', img: 'img/portraits/shah-jahan-sundar-das.webp', ruler: 'shah-jahan', name: 'The poet Sundar Das before Emperor Shah Jahan, from a Sundar Shringar', date: 'c. 1750–60', artist: 'attributed to Nainsukh', ...NMAA('F2017.13.4', 'FS-F2017.13.4_001crop') },
  { id: 'ibrahim-adil-shah-ii-portrait', img: 'img/portraits/ibrahim-adil-shah-ii-portrait.webp', ruler: 'ibrahim-adil-shah-ii', name: 'Portrait of Ibrahim Adil Shah II of Bijapur (?)', date: 'c. 1640', ...NMAA('F1924.5', 'FS-F1924.5_001') },
  { id: 'raj-singh-elephant-fight', img: 'img/portraits/raj-singh-elephant-fight.webp', ruler: 'maharana-raj-singh-i', name: 'Maharana Raj Singh I observing an elephant fight', date: 'c. 1670–75', ...NMAA('S2018.1.57', 'FS-S2018.1.57_001crop') },
  { id: 'gaj-singh-portrait', img: 'img/portraits/gaj-singh-portrait.webp', ruler: 'gaj-singh-i', name: 'Raja Gaj Singh of Marwar', date: '17th century', ...SAAM('1929.8.351', 24789, 'SAAM-1929.8.351_1') },
  { id: 'safdar-jang-portrait', img: 'img/portraits/safdar-jang-portrait.webp', ruler: 'safdar-jang', name: 'Portrait of Safdar Jang', date: 'early 18th century', ...NMAA('F1907.233', 'FS-F1907.233_001') },
];

export const portraitsOf = (ruler) => PORTRAITS.filter((p) => p.ruler === ruler);
