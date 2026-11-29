// Coins of the dynasties, for their cards and the coins page. Every picture is open: from the Cleveland
// Museum of Art (CC0) or the Metropolitan Museum of Art (public domain), linked to the museum's record;
// or from Wikimedia Commons under the licence its author chose (CC0, public domain, or CC BY or CC BY-SA,
// credited by name with a link to the licence), linked to the file's page. The museums' names and dates
// are theirs. `year` places a coin in time, for order and for the check that it falls in its dynasty's
// span; `ruler` is the ruler who struck it, where the atlas has that ruler.
const CMA = (acc) => ({
  where: 'Cleveland Museum of Art', img: `https://openaccess-cdn.clevelandart.org/${acc}/${acc}_web.jpg`,
  credit: `Cleveland Museum of Art, ${acc}`, licence: 'CC0', record: `https://clevelandart.org/art/${acc}`,
});
const MET = (id, acc, file) => ({
  where: 'The Metropolitan Museum of Art, New York', img: `https://images.metmuseum.org/CRDImages/${file}`,
  credit: `The Metropolitan Museum of Art, ${acc}`, licence: 'Public domain', record: `https://www.metmuseum.org/art/collection/search/${id}`,
});

// A picture from Wikimedia Commons, by its file name and the folder Commons keeps it in (the first one and
// two letters of the name's MD5): the file's page, its author as Commons credits them, and its licence,
// with a link to the licence where it asks for credit. The atlas shows its own copy, img/coins/<id>.webp,
// made from `from`, Commons' 500-pixel thumbnail, by tools/sync-commons-coins.py.
const LICENCES = {
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};
const WMC = (dir, file, author, licence) => {
  const f = encodeURIComponent(file);
  return {
    where: 'Wikimedia Commons', from: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${dir}/${f}/500px-${f}`,
    credit: `${author}, via Wikimedia Commons`, licence, ...(LICENCES[licence] ? { licenceUrl: LICENCES[licence] } : {}),
    record: `https://commons.wikimedia.org/wiki/File:${f}`,
  };
};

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
  { id: 'razia-jital', dynasty: 'mamluk', ruler: 'razia', name: 'Jital of Razia, billon', date: '1236–1240', year: 1238,
    about: 'It names Radiyya as sultan, “daughter of the sultan”; on the other side a horseman rides under the Nagari words “Sri Hamirah”.', ...WMC('0/04', 'Razia_Jital.JPG', 'Overlord12', 'Public domain') },
  { id: 'alauddin-khalji-tanka', dynasty: 'khalji', ruler: 'alauddin-khalji', name: 'Tanka of Alauddin Khalji, silver', date: '1296–1316', year: 1306,
    about: 'On his coins Alauddin took the title Sikandar al-Sani, “the second Alexander”.', ...WMC('6/68', 'Silver_Tanka_of_Ala_al_din_Khilji,_Sultan_of_Delhi,_photographed_from_a_personal_collection.jpg', 'Billjones94', 'CC0') },
  { id: 'muhammad-bin-tughluq-token', dynasty: 'tughlaq', ruler: 'muhammad-bin-tughluq', name: 'Token tanka of Muhammad bin Tughluq, brass', date: 'c. 1330–1332', year: 1331,
    about: 'The sultan ordered brass and copper to pass for silver. So many were forged that he withdrew them and paid for every one in real coin.', ...WMC('5/5e', 'Muhammad_Bin_Tughlaq.jpg', 'Mohammed Tariq', 'CC BY-SA 4.0') },
  { id: 'mubarak-shah-tanka', dynasty: 'sayyid', ruler: 'mubarak-shah', name: 'Tanka of Mubarak Shah, silver', date: 'c. 1430', year: 1430,
    about: 'His father Khizr Khan ruled as Timur’s deputy and struck coins in the names of the Tughlaq sultans; Mubarak Shah put his own name on his.', ...WMC('4/44', 'Coin_of_Mubarak_Shah_of_the_Delhi_Sultanate_(Sayyid_dynasty).jpg', 'Classical Numismatic Group', 'CC BY-SA 2.5') },
  { id: 'bahlul-lodi-bahloli', dynasty: 'lodi', ruler: 'bahlul-lodi', name: 'Bahloli of Bahlul Lodi, copper', date: '1451–1489', year: 1470,
    about: 'Bahlul’s heavy coin, the bahloli, set a standard that Babur still struck to after he took Delhi.', ...WMC('5/56', 'Coin_of_Bahlul_Lodi.jpg', 'Drnsreedhar1959', 'CC BY-SA 3.0') },
  { id: 'alauddin-husain-shah-tanka', dynasty: 'bengal-sultanate', ruler: 'alauddin-husain-shah', name: 'Tanka of Alauddin Husain Shah, silver', date: '1494–1519', year: 1505,
    about: 'Husain Shah’s reign, when Bengal held Kamrup and Chittagong, is remembered as the sultanate’s high point.', ...WMC('2/2d', 'Coin_of_Alauddin_Husain_Shah_(1493-1519).jpg', 'AlbeitPK', 'CC BY-SA 4.0') },
  { id: 'krishnadevaraya-jital', dynasty: 'vijayanagara', ruler: 'krishnadevaraya', name: 'Jital of Krishnadevaraya, copper', date: '1509–1529', year: 1519,
    about: 'The everyday copper of Vijayanagara, with Garuda, the eagle who carries Vishnu.', ...WMC('b/bf', 'Copper_Jital_coin_of_the_Vijayanagar_Empire,_struck_during_the_reign_of_Krishnadevaraya_(white_background).jpg', 'Billjones94', 'CC BY-SA 4.0') },
  { id: 'sher-shah-rupee', dynasty: 'sur', ruler: 'sher-shah-suri', name: 'Rupee of Sher Shah, silver', date: '1540–1545', year: 1542,
    about: 'Sher Shah’s silver rupiya, of about 11.5 grams, was kept by the Mughals and the Company: the forerunner of the rupee.', ...WMC('4/43', 'Silver_rupee_coin_of_Sher_Shah_Suri.jpg', 'Drnsreedhar1959', 'CC BY-SA 3.0') },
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
  { id: 'shivrai', dynasty: 'maratha', ruler: 'shivaji', name: 'Shivrai of Shivaji, copper', date: 'after 1674', year: 1675,
    about: 'Struck after his coronation in 1674, it reads “Shri Raja Shiv” on this side and “Chhatrapati” on the other.', ...WMC('f/fc', 'Shivrai_01.jpg', 'Pratishkhedekar', 'CC BY-SA 4.0') },
  { id: 'tipu-sultan-pagoda', dynasty: 'mysore', ruler: 'tipu-sultan', name: 'Pagoda of Tipu Sultan, gold', date: 'dated AM 1216 (1787 CE)', year: 1787,
    about: 'Struck at Nagar and dated in the Mauludi era, a calendar of Tipu’s own counted from the Prophet’s birth.', ...WMC('8/8e', 'Mysore_pagoda_1216AH_701201.jpg', 'Classical Numismatic Group', 'CC BY-SA 3.0') },
  { id: 'company-rupee-1835', dynasty: 'east-india-company', name: 'Rupee of the East India Company, silver', date: '1835', year: 1835,
    about: 'From 1835 one rupee served all the Company’s India, with the British king’s head where the Mughal emperor’s name had been.', ...WMC('e/ea', '1_Rupee_William_IV_-_1835.png', 'Windrain', 'CC0') },
  { id: 'victoria-twelfth-anna', dynasty: 'british-raj', ruler: 'queen-victoria', name: 'One-twelfth anna of Victoria, copper', date: '1889', year: 1889,
    about: 'Victoria became Empress of India in 1877, and from then her coins called her “Victoria Empress”.', ...WMC('4/40', 'India_-_British_1_12_anna_1889_-_obverse.jpg', '5snake5', 'CC0') },
  { id: 'osman-ali-khan-rupee', dynasty: 'nizam', ruler: 'mir-osman-ali-khan', name: 'Rupee of Mir Osman Ali Khan, silver', date: 'dated 1335 AH (1916–17 CE)', year: 1917,
    about: 'Hyderabad kept its own rupee, the Osmania sicca, with the Charminar’s gateway on it.', ...WMC('a/a9', 'Hyderabad_-_One_Rupee_-_Osman_Ali_Khan_-_1335_AH_Silver_-_Kolkata_2016-06-29_5351-5352.png', 'Biswarup Ganguly', 'CC BY 3.0') },
  { id: 'travancore-eight-cash', dynasty: 'travancore', ruler: 'chithira-thirunal-balarama-varma', name: 'Eight cash of Bala Rama Varma, copper', date: '1931–1949', year: 1938,
    about: 'Travancore’s coins carry the conch shell of Sri Padmanabha, the god in whose name its kings ruled.', ...WMC('1/14', 'Travancore_-_Eight_Cash_-_Bala_Rama_Varma_II_-_Copper_-_Kolkata_2016-06-28_5267-5269.png', 'Biswarup Ganguly', 'CC BY 3.0') },
  { id: 'george-vi-pice', dynasty: 'british-raj', ruler: 'george-vi', name: 'Pice of George VI, bronze', date: '1944', year: 1944,
    about: 'The wartime pice had a hole to save metal, and its name in English, Urdu and Hindi.', ...WMC('a/a8', 'India_-_British_1_pice_1944_-_obverse.jpg', '5snake5', 'CC0') },
].map((c) => (c.from ? { ...c, img: `img/coins/${c.id}.webp` } : c));

export const coinsOf = (key, id) => COINS.filter((c) => c[key] === id).sort((a, b) => a.year - b.year);
