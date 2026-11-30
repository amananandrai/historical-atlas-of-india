// Travellers' journeys and trade routes, for the travellers and trade layers. Years below zero are BCE;
// `c: true` marks rough dates.
//
// A line is a list of points, [name, lat, lng, opts?], drawn as one smooth curve through all of them.
//   - A point with a name is a place: it gets a dot and is listed on the card. A name starting "to " is
//     where the line leaves the map; it is listed but gets no dot.
//   - A point without a name (made with `via` or `sea` below) only shapes the line, so that a road keeps
//     to its pass or river valley and a sea lane keeps off the land. It is never shown or listed.
//   - `sea(lat, lng)` is a shaping point on the water. A leg with such a point at either end is a sea
//     leg, and `node tools/check-atlas.mjs` fails if it crosses land; every other leg is by land or river.
//   - opts.from / opts.to are the years a place's dot is shown (Calcutta from 1690).
// A traveller's `stops` are in the order of the journey as far as it is known; `start` and `end` are the
// years spent in India. A trade route's `paths` are lines; a path may also be { from, to, pts }, shown
// only in those years (the Cape route reached Madras in 1639). `dynasties` link to js/atlas/dynasties.js.
//
// The lines are the atlas's reading of the sources, not surveys: between two named places a road is
// taken along the pass, river or coast that the journey is known or generally held to have followed.
// The named places and their order follow the accounts as they are generally summarised; the unnamed
// shaping points were placed by hand and have not each been checked against the translations below.
//
// Sources: the travellers' own accounts in standard translations (J. W. McCrindle, Ancient India as
// Described by Megasthenes and Arrian, 1877; James Legge, A Record of Buddhistic Kingdoms, 1886;
// Samuel Beal, Si-Yu-Ki, 1884, and The Life of Hiuen-Tsiang, 1888; E. C. Sachau, Alberuni's India, 1888;
// Henry Yule, The Book of Ser Marco Polo, 1871; H. A. R. Gibb, The Travels of Ibn Battuta, 1958–2000;
// R. H. Major, India in the Fifteenth Century, 1857; Robert Sewell, A Forgotten Empire, 1900; William
// Foster, The Embassy of Sir Thomas Roe, 1899; Archibald Constable, Bernier's Travels, 1891); and for
// the routes, the Periplus of the Erythraean Sea (trans. Lionel Casson, 1989) and the general histories
// named in dynasties.js.

const via = (lat, lng) => [null, lat, lng];
const sea = (lat, lng) => [null, lat, lng, { sea: 1 }];
const back = (pts) => [...pts].reverse();

// Stretches that several lines share, so that they run together on the map.
// Kabul down its river to Peshawar by Jalalabad and the Khyber pass.
const KABUL_VALLEY = [via(34.55, 69.75), via(34.43, 70.45), via(34.2, 71.0), via(34.08, 71.2)];
// Taxila to the Yamuna across the Punjab rivers, by Jhelum, Sialkot and Jalandhar.
const PUNJAB_ROAD = [via(33.3, 73.3), via(32.93, 73.73), via(32.49, 74.53), via(31.33, 75.58), via(30.64, 76.38), via(29.97, 76.83)];
// The Arabian Sea coast from the mouth of the Gulf of Khambhat down to Kerala, a little offshore.
const KONKAN_LANE = [sea(19.7, 72.3), sea(18.6, 72.5), sea(17.4, 72.9), sea(16.2, 73.2)];
const KANARA_LANE = [sea(14.9, 73.75), sea(13.6, 74.25), sea(12.6, 74.55)];
const MALABAR_LANE = [sea(10.6, 75.7), sea(9.6, 76.0)];
// From Hormuz along the Makran coast and round Saurashtra into the Gulf of Khambhat.
const HORMUZ = ['to Hormuz', 24.7, 58.3];
const ROUND_SAURASHTRA = [sea(24.2, 62.5), sea(23.2, 66.3), sea(22.2, 68.5), sea(21.2, 69.4), sea(20.4, 70.6), sea(20.3, 71.5), sea(20.6, 72.0)];
const GULF_OF_KHAMBHAT = [sea(21.1, 72.35), sea(21.8, 72.4)];
// Round Cape Comorin and the south of Sri Lanka into the Bay of Bengal.
const ROUND_COMORIN = [sea(8.2, 76.7), sea(7.7, 77.5)];
const ROUND_SRI_LANKA = [sea(6.4, 79.2), sea(5.6, 80.6), sea(6.2, 82.0), sea(7.6, 82.4)];
// The mouth of the Hooghly, below Tamralipti and Calcutta.
const HOOGHLY_MOUTH = via(21.6, 88.05);
const CAPE = ['to the Cape', 4.7, 58.3];

export const TRAVELLERS = [
  {
    id: 'megasthenes', name: 'Megasthenes', from: 'Greek envoy of Seleucus I', start: -302, end: -288, c: true,
    account: 'Indica (lost; known from quotations in Arrian, Strabo and Diodorus)',
    summary: 'Sent by Seleucus to the court of Chandragupta Maurya, he described Pataliputra’s timber walls, the king’s officials and the “seven castes” of Indian society.',
    // From the satrap's court in Arachosia by the Kabul valley, and then down the royal road whose stages
    // he gave: Taxila, the Punjab rivers, the Yamuna, the Ganga and the meeting of the two rivers.
    stops: [['Arachosia (Kandahar)', 31.61, 65.71], via(32.6, 67.3), via(33.55, 68.42), via(34.53, 69.17), ...KABUL_VALLEY, via(34.15, 71.73), via(33.95, 72.4),
      ['Taxila', 33.75, 72.82], ...PUNJAB_ROAD, via(28.61, 77.24), ['Mathura', 27.49, 77.67], via(27.05, 79.92), via(25.44, 81.85), via(25.32, 83.0), ['Pataliputra', 25.61, 85.14]],
    dynasties: ['maurya'],
  },
  {
    id: 'faxian', name: 'Faxian', from: 'Chinese Buddhist monk', start: 402, end: 411, c: true,
    account: 'Foguoji, A Record of Buddhist Kingdoms',
    summary: 'Walked from China to find complete copies of the monastic rules; he found the Gupta lands peaceful and prosperous, and sailed home by way of Sri Lanka.',
    // Legge, chapters 8–40: Udyana and Gandhara, south across the Indus to Mathura, the Buddhist sites of
    // the middle Ganga, three years at Pataliputra, down the river to Tamralipti and by ship to Sri Lanka.
    stops: [['Udyana (Swat)', 34.77, 72.36], ['Taxila', 33.75, 72.82], ['Peshawar', 34.01, 71.58], ['Nagarahara', 34.43, 70.45], via(33.5, 70.4), via(32.99, 70.6), via(32.3, 71.4), via(30.9, 73.6), via(29.0, 76.2),
      ['Mathura', 27.49, 77.67], ['Sankisa', 27.33, 79.27], ['Kannauj', 27.05, 79.92], via(26.8, 82.2), ['Shravasti', 27.52, 82.05], ['Kapilavastu', 27.54, 83.06], ['Kushinagar', 26.74, 83.89], ['Vaishali', 25.99, 85.13], ['Pataliputra', 25.61, 85.14],
      ['Rajagriha', 25.03, 85.42], ['Bodh Gaya', 24.7, 84.99], via(25.2, 84.8), ['Pataliputra', 25.61, 85.14], via(25.55, 84.0), ['Sarnath', 25.38, 83.02], via(25.7, 84.1), ['Pataliputra', 25.61, 85.14], via(25.37, 86.47), ['Champa', 25.25, 87.0], via(25.05, 87.83), via(24.1, 88.25), via(23.2, 88.35),
      ['Tamralipti', 22.3, 87.92], HOOGHLY_MOUTH, sea(20.3, 87.9), sea(17.0, 85.3), sea(13.0, 82.6), sea(10.2, 81.9), via(8.75, 81.35), ['Anuradhapura', 8.31, 80.4]],
    dynasties: ['gupta'],
  },
  {
    id: 'xuanzang', name: 'Xuanzang', from: 'Chinese Buddhist monk', start: 630, end: 643,
    account: 'Da Tang Xiyu Ji, the Great Tang Records of the Western Regions (646)',
    summary: 'Spent some fourteen years in India, studied at Nalanda, and was honoured by Harsha at Kannauj; his record describes over a hundred kingdoms and is still used to find lost sites.',
    // Beal's Records and Life: in by Kapisa and Gandhara, two years in Kashmir, the Ganga plain to Nalanda,
    // then round the peninsula by land (Odra, Kalinga, Kosala, Andhra, Kanchi, Maharashtra, Valabhi) and
    // back to Nalanda; to Kamarupa at its king's call, with Harsha to Kannauj and Prayag, and home by the
    // north-west.
    stops: [['Kapisa', 34.95, 69.27], ...KABUL_VALLEY, ['Peshawar', 34.01, 71.58], via(33.95, 72.4), ['Taxila', 33.75, 72.82], via(34.15, 73.5), ['Kashmir', 34.08, 74.8], via(33.3, 74.4), via(32.49, 74.53), ['Jalandhara', 31.33, 75.58], via(29.97, 76.83),
      ['Mathura', 27.49, 77.67], ['Kannauj', 27.05, 79.92], ['Prayag', 25.44, 81.85], ['Sarnath', 25.38, 83.02], ['Vaishali', 25.99, 85.13], via(25.61, 85.14), ['Bodh Gaya', 24.7, 84.99], ['Nalanda', 25.14, 85.44], ['Champa', 25.25, 87.0], via(24.3, 88.2),
      ['Tamralipti', 22.3, 87.92], ['Odra', 20.85, 86.33], via(19.8, 85.2), ['Kalinga', 18.6, 83.97], ['Kosala', 21.35, 82.18], via(18.8, 80.9), ['Dhanyakataka', 16.57, 80.36], via(14.6, 79.9), ['Kanchipuram', 12.83, 79.7], via(13.6, 77.6), via(15.4, 75.6), via(17.4, 75.2),
      ['Maharashtra (Pulakeshin II)', 19.9, 75.3], via(21.0, 74.2), ['Bharuch', 21.7, 72.98], via(22.3, 72.6), ['Valabhi', 21.89, 71.88], via(22.7, 73.4), via(23.18, 75.78), via(24.2, 79.0), via(24.7, 82.5),
      ['Nalanda', 25.14, 85.44], via(25.3, 87.6), via(25.8, 89.6), ['Kamarupa', 26.14, 91.74], via(25.9, 89.5), via(25.4, 87.0), via(25.55, 84.6), via(26.3, 81.0), ['Kannauj', 27.05, 79.92], via(26.2, 80.9), ['Prayag', 25.44, 81.85], via(26.6, 80.2), via(29.4, 77.0),
      ['Jalandhara', 31.33, 75.58], via(32.6, 74.0), ['Taxila', 33.75, 72.82], via(34.05, 72.2), ...back(KABUL_VALLEY), ['Kapisa', 34.95, 69.27]],
    dynasties: ['pushyabhuti', 'badami-chalukya', 'pallava'],
  },
  {
    id: 'al-biruni', name: 'Al-Biruni', from: 'Khwarazmian scholar', start: 1017, end: 1030, c: true,
    account: 'Kitab al-Hind, the Book of India (1030)',
    summary: 'Came with Mahmud of Ghazni’s armies, learned Sanskrit, and wrote the first great study of Indian science, religion and society; at Nandana he measured the size of the Earth.',
    stops: [['Ghazni', 33.55, 68.42], via(34.53, 69.17), ...KABUL_VALLEY, ['Peshawar', 34.01, 71.58], via(33.9, 72.3), via(33.2, 73.0), ['Nandana', 32.72, 73.27], via(32.3, 73.8), ['Lahore', 31.55, 74.34], via(30.9, 73.2), ['Multan', 30.2, 71.47]],
    dynasties: ['ghaznavid'],
  },
  {
    id: 'marco-polo', name: 'Marco Polo', from: 'Venetian merchant', start: 1292, end: 1293, c: true,
    account: 'The Travels (Il Milione, c. 1300)',
    summary: 'Sailed home from China along the coasts of India, and described the pearl fisheries of the Pandya coast, the pepper of Malabar and the horses shipped in from Arabia.',
    // Yule, book 3: Ceylon, Maabar and Cail, Coilum, Comari, Eli, Melibar, Tana, Cambaet, Semenat and Kesmacoran.
    stops: [['to Sumatra', 5.9, 95.1], sea(6.3, 91.0), sea(5.7, 85.0), sea(5.55, 81.2), ['Sri Lanka', 6.03, 80.22], sea(6.8, 79.2), sea(8.1, 78.5), ['Kayal (Pandya coast)', 8.64, 78.12], sea(8.0, 78.1), ...back(ROUND_COMORIN),
      ['Kollam', 8.89, 76.61], ...back(MALABAR_LANE), sea(11.3, 75.35), ['Mount Eli', 12.03, 75.2], ...back(KANARA_LANE), ...back(KONKAN_LANE), ['Thane', 19.2, 72.97], sea(19.9, 72.3), sea(20.6, 72.0), ...GULF_OF_KHAMBHAT,
      ['Khambhat', 22.31, 72.62], ...back(GULF_OF_KHAMBHAT), sea(20.5, 71.9), sea(20.4, 71.0), ['Somnath', 20.89, 70.4], sea(21.1, 69.5), sea(22.2, 68.5), sea(23.2, 66.3), sea(24.2, 62.5), HORMUZ],
  },
  {
    id: 'ibn-battuta', name: 'Ibn Battuta', from: 'Moroccan traveller', start: 1333, end: 1347,
    account: 'The Rihla (1355)',
    summary: 'Served Muhammad bin Tughluq as a judge at Delhi for seven years, was sent as his envoy to China, lost everything off the Malabar coast, and went on by the Maldives, Sri Lanka and Bengal.',
    // Gibb: up the Indus by Sehwan and Uch to Multan, and by Ajodhan to Delhi; as envoy by Gwalior, Chanderi
    // and Daulatabad to Khambhat, and by ship down the coast to Calicut; then the Maldives, Sri Lanka
    // (landing at Puttalam), Madurai, and by sea to Bengal.
    stops: [['Sehwan', 26.42, 67.86], via(27.7, 68.9), ['Uch', 29.24, 71.06], ['Multan', 30.2, 71.47], ['Ajodhan', 30.35, 73.39], via(29.53, 75.02), via(29.1, 75.96), ['Delhi', 28.65, 77.23], via(27.88, 78.08), via(27.05, 79.92),
      ['Gwalior', 26.23, 78.17], ['Chanderi', 24.72, 78.14], via(23.18, 75.78), via(22.6, 75.3), via(21.3, 75.6), ['Daulatabad', 19.94, 75.21], via(21.37, 74.24), via(22.0, 73.3), ['Khambhat', 22.31, 72.62], ...back(GULF_OF_KHAMBHAT), sea(20.6, 72.0),
      ...KONKAN_LANE, sea(14.9, 73.75), ['Honavar', 14.28, 74.44], sea(13.6, 74.25), sea(12.6, 74.55), sea(11.6, 75.2), ['Calicut', 11.25, 75.78], sea(9.5, 75.2), sea(6.5, 73.9), ['to the Maldives', 4.7, 73.5], sea(6.0, 76.5), sea(7.6, 78.9),
      ['Puttalam', 8.03, 79.83], sea(8.4, 79.4), sea(8.9, 78.7), via(9.15, 78.45), ['Madurai', 9.92, 78.12], via(9.2, 78.5), sea(8.3, 78.7), ...ROUND_SRI_LANKA, sea(11.5, 83.5), sea(16.5, 87.5), sea(20.3, 90.6),
      ['Chittagong', 22.34, 91.81], via(23.5, 91.3), ['Sylhet', 24.9, 91.87], via(24.2, 91.0), ['Sonargaon', 23.65, 90.6]],
    dynasties: ['tughlaq', 'bengal-sultanate'],
  },
  {
    id: 'abdur-razzaq', name: 'Abdur Razzaq', from: 'Persian envoy of Shah Rukh', start: 1442, end: 1444,
    account: 'Matla-us-Sadain',
    summary: 'Envoy from Herat to the Zamorin of Calicut and then to Deva Raya II at Vijayanagara, whose city he thought the like of which “the eye has not seen”.',
    // Major: by sea from Hormuz to Calicut, by sea to Mangalore, and up the ghats by Belur to Vijayanagara.
    stops: [HORMUZ, sea(21.5, 64.5), sea(16.0, 70.5), sea(12.3, 74.3), sea(11.4, 75.3), ['Calicut', 11.25, 75.78], sea(11.7, 75.1), sea(12.5, 74.6), ['Mangalore', 12.87, 74.84], via(13.0, 75.4), ['Belur', 13.16, 75.86], via(14.2, 76.4), ['Vijayanagara', 15.33, 76.46]],
    dynasties: ['vijayanagara'],
  },
  {
    id: 'vasco-da-gama', name: 'Vasco da Gama', from: 'Portuguese navigator', start: 1498, end: 1498,
    account: 'Roteiro, the anonymous journal of the first voyage',
    summary: 'Guided across the Arabian Sea from Malindi, he reached Calicut in May 1498: the first European to sail to India round Africa.',
    // The landfall was near Mount Eli, north of Calicut; the fleet left by the coast and refitted at Anjediva.
    stops: [['to Malindi', 4.7, 58.3], sea(8.0, 66.5), sea(11.3, 73.5), sea(11.7, 75.0), ['Calicut', 11.25, 75.78], sea(11.9, 74.85), ...back(KANARA_LANE), ['Anjediva', 14.76, 74.11], sea(13.8, 72.0), sea(9.5, 65.0), ['to Malindi', 5.6, 58.3]],
  },
  {
    id: 'domingo-paes', name: 'Domingo Paes', from: 'Portuguese merchant', start: 1520, end: 1522, c: true,
    account: 'Chronicle, in Robert Sewell, A Forgotten Empire',
    summary: 'Saw Vijayanagara at its height under Krishnadevaraya: its markets, the Mahanavami festival and a city “as large as Rome”.',
    stops: [['Goa', 15.5, 73.83], sea(14.9, 73.85), sea(14.3, 74.1), ['Bhatkal', 13.99, 74.56], via(14.2, 75.0), via(14.8, 75.7), ['Vijayanagara', 15.33, 76.46]],
    dynasties: ['vijayanagara'],
  },
  {
    id: 'thomas-roe', name: 'Sir Thomas Roe', from: 'English ambassador of James I', start: 1615, end: 1619,
    account: 'Journal of the Embassy',
    summary: 'Followed Jahangir’s court for three years to win trading rights for the East India Company at Surat.',
    // Foster: Surat up the Tapti to Burhanpur, by Chittor to the court at Ajmer; with the court to Mandu
    // and on to Ahmedabad, and back to Surat.
    stops: [['Surat', 21.17, 72.83], via(21.2, 74.3), ['Burhanpur', 21.31, 76.23], via(22.6, 75.6), via(24.0, 75.1), ['Chittor', 24.89, 74.65], ['Ajmer', 26.45, 74.64], via(25.9, 75.8), via(24.6, 76.2), via(23.18, 75.78),
      ['Mandu', 22.36, 75.39], via(22.84, 74.26), ['Ahmedabad', 23.03, 72.58], via(22.31, 73.18), via(21.7, 73.0), ['Surat', 21.17, 72.83]],
    dynasties: ['mughal', 'east-india-company'],
  },
  {
    id: 'bernier', name: 'François Bernier', from: 'French physician', start: 1658, end: 1669,
    account: 'Travels in the Mogul Empire (1670)',
    summary: 'Arrived as Shah Jahan’s sons fought for the throne, served a Mughal noble, travelled with Aurangzeb to Kashmir, and wrote an account of the empire read across Europe.',
    // Constable: Surat and Ahmedabad to Delhi and Agra; with the court by Lahore and the Pir Panjal to
    // Kashmir; down the Ganga with Tavernier to Bengal; and by Golconda back to Surat.
    stops: [['Surat', 21.17, 72.83], via(22.2, 73.1), ['Ahmedabad', 23.03, 72.58], via(24.9, 73.4), via(26.45, 74.64), via(27.6, 76.2), ['Delhi', 28.65, 77.23], via(30.3, 76.6), ['Lahore', 31.55, 74.34], via(32.5, 74.1), via(32.97, 74.08), via(33.6, 74.5),
      ['Kashmir', 34.08, 74.8], via(33.4, 74.25), via(32.4, 74.3), via(31.4, 74.6), via(29.9, 76.6), ['Delhi', 28.65, 77.23], ['Agra', 27.18, 78.02], via(26.45, 80.33), via(25.44, 81.85), via(25.32, 83.0), ['Patna', 25.61, 85.14], via(25.37, 86.47), ['Rajmahal', 25.05, 87.83],
      ['Kasimbazar', 24.12, 88.27], via(22.4, 87.3), via(20.5, 85.9), via(18.3, 83.9), via(17.4, 82.4), via(16.9, 81.7), ['Masulipatnam', 16.18, 81.13], ['Golconda', 17.38, 78.4], via(18.5, 76.6), via(19.88, 75.34), via(20.9, 74.0), ['Surat', 21.17, 72.83]],
    dynasties: ['mughal'],
  },
];

export const ROUTES = [
  {
    id: 'uttarapatha', name: 'Uttarapatha, the northern road', kind: 'land', start: -600, end: 1539, c: true,
    summary: 'The great road of the north, from Gandhara down the Ganga plain to the ports of Bengal; the Mauryas planted it with trees and wells.',
    goods: 'Horses from the north-west; cloth, salt, spices and grain along the plain',
    paths: [[['Pushkalavati', 34.15, 71.73], via(33.95, 72.4), ['Taxila', 33.75, 72.82], via(33.3, 73.3), via(32.93, 73.73), ['Sakala', 32.49, 74.53], via(31.33, 75.58), via(30.64, 76.38), ['Thanesar', 29.97, 76.83], ['Indraprastha', 28.61, 77.24], ['Mathura', 27.49, 77.67],
      ['Kanyakubja', 27.05, 79.92], via(26.2, 80.9), ['Kaushambi', 25.34, 81.39], ['Varanasi', 25.32, 83.0], ['Pataliputra', 25.61, 85.14], via(25.37, 86.47), ['Champa', 25.25, 87.0], via(25.05, 87.83), via(24.1, 88.25), via(23.2, 88.35), ['Tamralipti', 22.3, 87.92]]],
    dynasties: ['maurya', 'kushan', 'gupta'],
  },
  {
    id: 'dakshinapatha', name: 'Dakshinapatha, the southern road', kind: 'land', start: -600, end: 1300, c: true,
    summary: 'The road to the Deccan, from the Ganga plain by Vidisha and Ujjain across the Narmada to the Satavahana cities, with a branch to the port of Bharuch.',
    goods: 'Gems, cotton, ivory and spices to the north; the trade of the western ports',
    paths: [
      [['Kaushambi', 25.34, 81.39], ['Bharhut', 24.45, 80.85], via(24.0, 79.3), ['Vidisha', 23.53, 77.81], via(23.2, 76.8), ['Ujjain', 23.18, 75.78], ['Maheshwar', 22.18, 75.59], via(21.6, 75.9), via(21.3, 76.2), via(20.55, 75.7), ['Paithan', 19.48, 75.38], ['Ter', 18.32, 76.14], via(17.3, 77.6), via(16.8, 79.3), ['Amaravati', 16.57, 80.36]],
      [['Ujjain', 23.18, 75.78], via(22.84, 74.26), via(22.3, 73.2), ['Bharuch', 21.7, 72.98]],
    ],
    dynasties: ['maurya', 'satavahana', 'western-satraps'],
  },
  {
    id: 'silk-road', name: 'Silk Road links', kind: 'land', start: -100, end: 1400, c: true,
    summary: 'The passes that tied India to the Silk Road: over the Hindu Kush from Bactria, and up the Indus gorges to Kashgar. Buddhism went out by them to Central Asia and China.',
    goods: 'Silk and horses in; cotton, spices, gems, texts and monks out',
    paths: [
      // Up the Khulm river and over to Bamiyan, by the Shibar pass to Kapisa, and down the Kabul river.
      [['Balkh', 36.76, 66.9], via(36.65, 67.7), via(36.2, 68.0), via(35.5, 67.8), ['Bamiyan', 34.82, 67.83], via(34.9, 68.25), via(35.0, 68.8), ['Kapisa', 34.95, 69.27], ...KABUL_VALLEY, ['Peshawar', 34.01, 71.58], via(33.95, 72.4), ['Taxila', 33.75, 72.82]],
      // Up the Indus gorge by Chilas, and by Gilgit and Hunza over the Mintaka pass.
      [['Taxila', 33.75, 72.82], via(34.33, 73.2), via(34.93, 72.88), via(35.3, 73.2), via(35.53, 73.55), ['Chilas', 35.42, 74.1], via(35.75, 74.6), ['Gilgit', 35.92, 74.31], via(36.32, 74.65), via(36.7, 74.85), via(37.0, 74.85), ['Tashkurgan', 37.77, 75.23], via(38.4, 75.3), ['to Kashgar', 38.9, 75.8]],
    ],
    dynasties: ['kushan', 'indo-greek'],
  },
  {
    id: 'monsoon-rome', name: 'The monsoon route to Rome', kind: 'sea', start: -50, end: 400, c: true,
    summary: 'Once Greek sailors learned to ride the monsoon, fleets crossed from the Red Sea to Barygaza and Muziris each summer, and came back with the winter winds.',
    goods: 'Pepper, pearls, cotton, gems and ivory out; Roman gold coins, wine and glass in',
    paths: [
      [['to the Red Sea', 12.8, 58.3], sea(16.5, 65.0), sea(19.6, 70.2), sea(20.5, 71.9), sea(21.1, 72.35), sea(21.5, 72.5), ['Barygaza (Bharuch)', 21.7, 72.98]],
      [['to the Red Sea', 12.8, 58.3], sea(11.6, 66.0), sea(10.5, 73.5), ['Muziris', 10.17, 76.21], sea(9.3, 76.05), ...ROUND_COMORIN, ...ROUND_SRI_LANKA, sea(9.3, 81.8), sea(10.9, 80.6), ['Arikamedu', 11.9, 79.85]],
    ],
    dynasties: ['satavahana', 'western-satraps'],
  },
  {
    id: 'bay-of-bengal', name: 'Across the Bay of Bengal', kind: 'sea', start: 1, end: 1500, c: true,
    summary: 'From the ports of Kalinga, Bengal and the Tamil coast to Burma, Sumatra and Java: the route that carried Indian scripts, gods and temples to Southeast Asia, and the Chola fleet to Srivijaya in 1025.',
    goods: 'Cloth, beads and spices out; gold, tin, camphor and sandalwood in',
    paths: [
      // Round Cape Negrais to Pathein and down the Tenasserim coast.
      [['Tamralipti', 22.3, 87.92], HOOGHLY_MOUTH, sea(20.6, 88.6), sea(18.0, 91.2), sea(15.85, 94.0), via(16.05, 94.3), ['Pathein', 16.78, 94.73], via(16.05, 94.3), sea(15.6, 94.3), sea(14.2, 95.8), sea(11.2, 97.2), ['to the Malay coast', 8.0, 98.0]],
      // Through the Ten Degree Channel, between the Andaman and Nicobar islands.
      [['Palur', 19.46, 85.18], sea(17.2, 87.2), sea(13.0, 90.2), sea(10.0, 92.4), sea(8.9, 95.6), ['to the Malay coast', 8.0, 98.0]],
      // South of the Nicobars to the head of Sumatra.
      [['Nagapattinam', 10.77, 79.84], sea(9.6, 82.6), sea(7.4, 88.0), sea(6.2, 93.0), ['to Sumatra', 5.9, 95.1]],
    ],
    dynasties: ['pala', 'chola', 'eastern-ganga'],
  },
  {
    id: 'malabar-spice', name: 'The spice ports of the Arabian Sea', kind: 'sea', start: 700, end: 1500, c: true,
    summary: 'Arab, Persian, Gujarati and Jewish merchants carried Malabar’s pepper and Gujarat’s cloth to Hormuz and Aden, and horses back for the armies of the Deccan.',
    goods: 'Pepper, ginger, cloth and indigo out; horses, silver and dates in',
    paths: [
      // Kollam's trade is recorded from the ninth century and Calicut rose in the twelfth; before them
      // the great port of Malabar was Kodungallur, the old Muziris.
      [HORMUZ, ...ROUND_SAURASHTRA, ...GULF_OF_KHAMBHAT, ['Khambhat', 22.31, 72.62], ...back(GULF_OF_KHAMBHAT), sea(20.6, 72.0), sea(19.8, 72.3), ['Thane', 19.2, 72.97], sea(18.6, 72.5), sea(17.4, 72.9), sea(16.2, 73.2), ['Goa', 15.5, 73.83], ...KANARA_LANE,
        sea(11.7, 75.1), ['Calicut', 11.25, 75.78, { from: 1100 }], sea(10.7, 75.65), ['Kodungallur', 10.22, 76.2], sea(9.6, 76.0), ['Kollam', 8.89, 76.61, { from: 825 }]],
      { to: 1100, pts: [['to Aden', 12.5, 58.3], sea(11.6, 66.0), sea(10.6, 73.5), ['Kodungallur', 10.22, 76.2]] },
      { from: 1100, pts: [['to Aden', 12.5, 58.3], sea(12.0, 66.0), sea(11.5, 73.5), ['Calicut', 11.25, 75.78]] },
    ],
    dynasties: ['chaulukya', 'gujarat-sultanate', 'vijayanagara'],
  },
  {
    id: 'cape-route', name: 'The Cape route', kind: 'sea', start: 1498, end: 1869,
    summary: 'The Portuguese, then the Dutch, English and French, sailed round Africa to Goa, Surat, Madras and Calcutta, until the Suez Canal opened in 1869.',
    goods: 'Pepper, cotton cloth, indigo, saltpetre and later tea and opium out; silver in',
    // Each line appears in the year its port was first reached or founded: Calicut 1498, Kochi 1503, Goa
    // 1510, Surat 1612, Madras 1639, Bombay 1668, Pondicherry 1674, Calcutta 1690.
    paths: [
      { to: 1503, pts: [CAPE, sea(8.0, 66.5), sea(10.8, 73.5), ['Calicut', 11.25, 75.78]] },
      { from: 1503, pts: [CAPE, sea(7.0, 66.5), sea(9.2, 73.5), ['Kochi', 9.97, 76.24]] },
      { from: 1510, pts: [CAPE, sea(9.5, 66.0), sea(14.0, 71.5), ['Goa', 15.5, 73.83]] },
      { from: 1612, pts: [CAPE, sea(11.5, 65.0), sea(17.0, 69.8), sea(20.0, 71.7), sea(20.75, 72.25), ['Surat', 21.17, 72.83]] },
      { from: 1668, pts: [CAPE, sea(10.5, 65.5), sea(16.0, 70.5), ['Bombay', 18.94, 72.83]] },
      { from: 1639, pts: [CAPE, sea(5.0, 68.0), sea(5.2, 76.0), ...ROUND_SRI_LANKA, sea(9.6, 81.9), sea(11.5, 80.7), ['Pondicherry', 11.93, 79.83, { from: 1674 }], sea(12.4, 80.6), ['Madras', 13.08, 80.29]] },
      { from: 1690, pts: [['Madras', 13.08, 80.29], sea(14.5, 81.4), sea(17.5, 84.9), sea(20.2, 87.8), HOOGHLY_MOUTH, via(22.1, 88.15), ['Calcutta', 22.57, 88.36]] },
    ],
    dynasties: ['portuguese-india', 'east-india-company', 'french-india'],
  },
  {
    id: 'grand-trunk-road', name: 'Grand Trunk Road', kind: 'land', start: 1540, end: 2026,
    summary: 'Sher Shah rebuilt the old northern road from Bengal to the Indus with sarais and wells; the Mughals and then the British extended it from Kabul to Calcutta.',
    goods: 'Armies, mail, pilgrims and the trade of the whole north',
    paths: [
      // Sher Shah's road, from Sonargaon to his fort of Rohtas and the Indus. Amritsar was founded on it in 1577.
      [['Sonargaon', 23.65, 90.6], via(24.3, 89.2), via(24.87, 88.13), via(25.05, 87.83), via(25.37, 86.47), ['Patna', 25.61, 85.14], ['Sasaram', 24.95, 84.03], ['Varanasi', 25.32, 83.0], ['Allahabad', 25.44, 81.85], via(26.45, 80.33), ['Agra', 27.18, 78.02], via(27.49, 77.67),
        ['Delhi', 28.65, 77.23], via(29.97, 76.83), ['Sirhind', 30.64, 76.38], via(31.33, 75.58), ['Amritsar', 31.63, 74.87, { from: 1577 }], ['Lahore', 31.55, 74.34], via(32.57, 74.08), ['Rohtas', 32.97, 73.58], via(33.6, 73.05), ['Attock', 33.77, 72.36]],
      // The Mughals carried it over the Khyber to Kabul.
      { from: 1586, pts: [['Attock', 33.77, 72.36], ['Peshawar', 34.01, 71.58], ...back(KABUL_VALLEY), ['Kabul', 34.53, 69.17]] },
      // The Company's road from Calcutta joined it at Sasaram in the 1830s.
      { from: 1833, pts: [['Calcutta', 22.57, 88.36], ['Bardhaman', 23.23, 87.86], via(23.68, 86.97), via(24.3, 85.42), ['Sasaram', 24.95, 84.03]] },
    ],
    dynasties: ['sur', 'mughal', 'british-raj'],
  },
];

// A route's lines as { from, to, pts }, whichever way each was written.
export const pathsOf = (r) => r.paths.map((p) => (Array.isArray(p) ? { pts: p } : p));
// The lines of a route in use in a year, and whether a place's dot is shown then.
export const pathsAt = (r, year) => pathsOf(r).filter((p) => year >= (p.from ?? r.start) && year < (p.to ?? Infinity));
export const stopAt = (pt, year) => { const o = pt[3] || {}; return year >= (o.from ?? -Infinity) && year <= (o.to ?? Infinity); };
// A point that is a place with a dot (not a shaping point, and not where the line leaves the map).
export const isStop = (pt) => !!pt[0] && !pt[0].startsWith('to ');
export const isSeaPoint = (pt) => !!(pt[3] && pt[3].sea);
// The places of a line, in order, without repeats next to each other.
export const placesOf = (pts, exits = false) => pts.filter((p) => p[0] && (exits || isStop(p))).map((p) => p[0]).filter((n, i, a) => n !== a[i - 1]);

export const routesOf = (id) => ({
  travellers: TRAVELLERS.filter((t) => (t.dynasties || []).includes(id)),
  routes: ROUTES.filter((r) => (r.dynasties || []).includes(id)),
});
