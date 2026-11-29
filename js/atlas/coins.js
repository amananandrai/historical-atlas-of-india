// Coins of the dynasties, for their cards and the coins page. Every picture is open: from the Cleveland
// Museum of Art (CC0) or the Metropolitan Museum of Art (public domain), linked to the museum's record;
// or from Wikimedia Commons under the licence its author chose (CC BY or CC BY-SA, credited by name with a
// link to the licence, or public domain), linked to the file's page. The museums' names and dates are theirs. `year` places a coin in
// time, for order and for the check that it falls in its dynasty's span; `ruler` is the ruler who
// struck it, where the atlas has that ruler.
const CMA = (acc) => ({
  where: 'Cleveland Museum of Art', img: `https://openaccess-cdn.clevelandart.org/${acc}/${acc}_web.jpg`,
  credit: `Cleveland Museum of Art, ${acc}`, licence: 'CC0', record: `https://clevelandart.org/art/${acc}`,
});
const MET = (id, acc, file) => ({
  where: 'The Metropolitan Museum of Art, New York', img: `https://images.metmuseum.org/CRDImages/${file}`,
  credit: `The Metropolitan Museum of Art, ${acc}`, licence: 'Public domain', record: `https://www.metmuseum.org/art/collection/search/${id}`,
});

// A picture from Wikimedia Commons: its file page, its author as Commons credits them, and its licence.
const WMC = (img, page, credit, licence, licenceUrl) => ({ where: 'Wikimedia Commons', img, credit, licence, ...(licenceUrl ? { licenceUrl } : {}), record: page });

export const COINS = [
  { id: 'maurya-punch-marked', dynasty: 'maurya', name: 'Punch-marked coin, silver', date: '400–300 BCE', year: -300,
    about: 'Silver stamped with punches of symbols: the money of the Ganga kingdoms and of the Maurya empire.', ...CMA('1967.242') },
  { id: 'demetrius-i-tetradrachm', dynasty: 'indo-greek', ruler: 'demetrius-i', name: 'Tetradrachm of Demetrius I, silver', date: '200–190 BCE', year: -195,
    about: 'The king wears the scalp of an elephant, for his conquests in India; Herakles is on the back.', ...CMA('1999.318') },
  { id: 'eukratides-i-coin', dynasty: 'indo-greek', ruler: 'eukratides-i', name: 'Coin of Eukratides I, silver', date: '170–145 BCE', year: -158,
    about: 'The king in a crested cavalry helmet; on the back ride the twin horsemen, the Dioscuri.', ...CMA('1999.319') },
  { id: 'vima-kadphises-coin', dynasty: 'kushan', ruler: 'vima-kadphises', name: 'Coin of Vima Kadphises, gold', date: '100–200s CE', year: 120,
    about: 'Vima Kadphises was the first Kushan king to strike coins in gold.', ...CMA('1999.225') },
  { id: 'kanishka-coin', dynasty: 'kushan', ruler: 'kanishka', name: 'Coin of Kanishka, gold', date: 'c. 130 CE', year: 130,
    about: 'Kanishka’s coins name gods of many faiths, Greek, Iranian and Indian, and a few show the Buddha.', ...MET(39385, '99.35.3024', 'as/web-large/DP123353.jpg') },
  { id: 'huvishka-coin', dynasty: 'kushan', ruler: 'huvishka', name: 'Coin of Huvishka, gold', date: '150–180 CE', year: 165,
    about: 'The king’s bust. Huvishka’s coins show more gods than any other Kushan king’s.', ...MET(39386, '99.35.3022', 'as/web-large/99_35_3022.jpg') },
  { id: 'vasudeva-i-coin', dynasty: 'kushan', ruler: 'vasudeva-i', name: 'Coin of Vasudeva I, gold', date: '185–220 CE', year: 200,
    about: 'Shiva with his bull Nandi, the god of nearly all of Vasudeva’s coins.', ...MET(39387, '99.35.3023', 'as/web-large/99_35_3023.jpg') },
  { id: 'vasudeva-ii-dinar', dynasty: 'kushan', ruler: 'vasudeva-ii', name: 'Dinar of Vasudeva II, gold', date: '200s CE', year: 285,
    about: 'A late Kushan dinar, from when the empire had shrunk to the north-west.', ...CMA('2011.212') },
  { id: 'chandragupta-ii-archer', dynasty: 'gupta', ruler: 'chandragupta-ii', name: 'Archer coin of Chandragupta II, gold', date: 'c. 400 CE', year: 400,
    about: 'The king with a bow, and Lakshmi seated on a lotus on the back: the Guptas’ commonest gold type.', ...CMA('1977.62') },
  { id: 'kumaragupta-i-archer', dynasty: 'gupta', ruler: 'kumaragupta-i', name: 'Archer coin of Kumaragupta I, gold', date: '415–455 CE', year: 435,
    about: 'Kumaragupta kept his father’s archer type among many new ones.', ...MET(39405, '1990.319.1', 'as/web-large/1990_319_1.jpg') },
  { id: 'akbar-hawk', dynasty: 'mughal', ruler: 'akbar', name: 'Hawk coin of Akbar, gold', date: 'dated 963 AH (1556 CE)', year: 1556,
    about: 'A hawk, on a coin struck at Asir in the Deccan.', ...MET(444864, '99.35.7400', 'is/web-large/LC-99_35_7400.jpg') },
  { id: 'jahangir-portrait', dynasty: 'mughal', ruler: 'jahangir', name: 'Portrait coin of Jahangir, gold', date: 'dated 1023 AH (1614 CE)', year: 1614,
    about: 'Jahangir’s own likeness, struck at Ajmer: an emperor’s portrait on a coin broke with Islamic custom.', ...MET(444854, '99.35.2375', 'is/web-large/DP-46765-001.jpg') },
  { id: 'jahangir-cancer', dynasty: 'mughal', ruler: 'jahangir', name: 'Zodiac coin of Jahangir with Cancer, silver', date: 'probably 1032 AH (1622–23 CE)', year: 1622,
    about: 'From 1618 Jahangir’s coins showed the sign of the month in place of its name; here the crab.', ...MET(444861, '99.35.2397', 'is/web-large/LC-99_35_2397.jpg') },
  { id: 'jahangir-leo', dynasty: 'mughal', ruler: 'jahangir', name: 'Zodiac coin of Jahangir with Leo, gold', date: 'dated 1033 AH (1624 CE)', year: 1624,
    about: 'The lion of Leo before the sun, struck at Agra.', ...MET(444867, '99.35.7403', 'is/web-large/DP33.jpg') },
  { id: 'jahangir-libra', dynasty: 'mughal', ruler: 'jahangir', name: 'Zodiac coin of Jahangir with Libra, gold', date: 'dated 1034 AH (1625 CE)', year: 1625,
    about: 'The scales of Libra, from the same series, struck at Agra.', ...MET(444863, '99.35.6552', 'is/web-large/DP27.jpg') },
];

export const coinsOf = (key, id) => COINS.filter((c) => c[key] === id).sort((a, b) => a.year - b.year);
