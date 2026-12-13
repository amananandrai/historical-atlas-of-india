// Dynasties and rulers of the atlas. Years below zero are BCE; `c: true` marks dates known only roughly.
//
// A dynasty sits in one lane of the dynasty chart, by where its capital lay (an empire that ruled far
// beyond its lane is still drawn in it). `capitals` are [name, lat, lng, from, to]; a capital without
// years served the whole dynasty. `built` names monuments of the monuments site (by id, see
// js/monuments.js) raised by a ruler or in a ruler's reign; a dynasty's own `built` holds those that no
// one ruler can claim. Sources: general histories (R. C. Majumdar, ed., The History and Culture of the
// Indian People; Romila Thapar, Early India; Satish Chandra, Medieval India) and the monuments' own
// records. `node tools/check-atlas.mjs` checks the dates, places and links.

import { LISTED } from './ruler-lists.js';
import { NOTES } from './ruler-notes.js';

export const LANES = [
  { id: 'northwest', name: 'North-west', note: 'The Indus, the Punjab, Kashmir and Afghanistan' },
  { id: 'north', name: 'North', note: 'The Ganga and Yamuna plains, from Delhi to Magadha' },
  { id: 'east', name: 'East', note: 'Bengal, Odisha and Assam' },
  { id: 'west', name: 'West', note: 'Gujarat, Rajasthan and Malwa' },
  { id: 'deccan', name: 'Deccan', note: 'Maharashtra, Telangana, Andhra and north Karnataka' },
  { id: 'south', name: 'South', note: 'The Tamil country, Kerala and south Karnataka' },
];

export const DYNASTIES = [
  // ---------- ancient ----------
  {
    id: 'haryanka', name: 'Haryanka', lane: 'north', start: -544, end: -413, c: true,
    capitals: [['Rajagriha', 25.03, 85.42, -544, -460], ['Pataliputra', 25.61, 85.14, -460, -413]],
    summary: 'The first great dynasty of Magadha, which made it the strongest of the sixteen states.',
    rulers: [
      { id: 'bimbisara', name: 'Bimbisara', start: -544, end: -492, c: true, note: 'Took Anga by war and allied with Kosala and Vaishali by marriage; a patron of the Buddha.' },
      { id: 'ajatashatru', name: 'Ajatashatru', start: -492, end: -460, c: true, note: 'Defeated the Vajji confederacy and fortified Pataligrama on the Ganga, the later Pataliputra.' },
      { id: 'udayin', name: 'Udayin', start: -460, end: -444, c: true, note: 'Ajatashatru’s son, who by tradition made Pataliputra, where the Son meets the Ganga, the capital of Magadha.' },
    ],
  },
  {
    id: 'shishunaga', name: 'Shishunaga', lane: 'north', start: -413, end: -345, c: true,
    capitals: [['Pataliputra', 25.61, 85.14]],
    summary: 'The house that followed the Haryankas in Magadha; it ended the rival kingdom of Avanti, and the second Buddhist council met at Vaishali in its time.',
    rulers: [
      { id: 'shishunaga', name: 'Shishunaga', start: -413, end: -395, c: true, note: 'Raised to the throne, by tradition, in place of the last Haryanka; he ended the kingdom of Avanti and its Pradyota kings.' },
      { id: 'kalashoka', name: 'Kalashoka', start: -395, end: -367, c: true, note: 'Shishunaga’s son, also called Kakavarna; the second Buddhist council met at Vaishali in his reign.' },
    ],
  },
  {
    id: 'nanda', name: 'Nanda', lane: 'north', start: -345, end: -321, c: true,
    capitals: [['Pataliputra', 25.61, 85.14]],
    summary: 'The first empire of the Ganga plain, known to the Greeks for its great army and its wealth.',
    rulers: [
      { id: 'mahapadma-nanda', name: 'Mahapadma Nanda', start: -345, end: -329, c: true, note: 'Founder; the Puranas remember him as the destroyer of the old warrior houses.' },
      { id: 'dhana-nanda', name: 'Dhana Nanda', start: -329, end: -321, c: true, note: 'The last Nanda, whose army kept Alexander’s soldiers from crossing the Beas; overthrown by Chandragupta Maurya.' },
    ],
  },
  {
    id: 'maurya', name: 'Maurya', lane: 'north', start: -321, end: -185,
    capitals: [['Pataliputra', 25.61, 85.14]],
    summary: 'The first empire over most of the subcontinent, from Afghanistan to Karnataka.',
    rulers: [
      { id: 'chandragupta-maurya', name: 'Chandragupta Maurya', start: -321, end: -297, c: true, note: 'Overthrew the Nandas with Chanakya and won the north-west from Seleucus; Megasthenes lived at his court.' },
      { id: 'bindusara', name: 'Bindusara', start: -297, end: -273, c: true, note: 'Carried the empire into the Deccan.' },
      { id: 'ashoka', name: 'Ashoka', start: -268, end: -232, c: true, note: 'Conquered Kalinga, then turned to the dhamma and had his edicts cut on rocks and pillars across the empire.', built: ['sanchi-stupa', 'barabar-caves', 'ashokan-pillar-vaishali'] },
      { id: 'dasharatha-maurya', name: 'Dasharatha Maurya', start: -232, end: -224, c: true, note: 'Ashoka’s grandson, who gave caves in the Nagarjuni hills, beside Barabar, to the Ajivika monks.' },
      { id: 'samprati', name: 'Samprati', start: -224, end: -215, c: true, note: 'Remembered in Jain tradition as a great patron of the faith, as Ashoka is in the Buddhist.' },
      { id: 'brihadratha', name: 'Brihadratha', start: -187, end: -185, c: true, note: 'The last Maurya, killed by his general Pushyamitra Shunga at a review of the army.' },
    ],
  },
  {
    id: 'shunga', name: 'Shunga', lane: 'north', start: -185, end: -73, c: true,
    capitals: [['Pataliputra', 25.61, 85.14], ['Vidisha', 23.52, 77.81]],
    summary: 'Successors of the Mauryas in the Ganga plain and Malwa.',
    rulers: [
      { id: 'pushyamitra-shunga', name: 'Pushyamitra Shunga', start: -185, end: -149, c: true, note: 'The general who killed the last Maurya; he fought the Indo-Greeks.' },
      { id: 'agnimitra', name: 'Agnimitra', start: -149, end: -141, c: true, note: 'Pushyamitra’s son and his viceroy at Vidisha, the hero of Kalidasa’s play Malavikagnimitram.' },
      { id: 'vasumitra', name: 'Vasumitra', start: -134, end: -124, c: true, note: 'Agnimitra’s son, who as a prince beat the Yavanas, the Greeks, on the Sindhu, as Kalidasa tells.' },
      { id: 'bhagabhadra', name: 'Bhagabhadra', start: -110, end: -83, c: true, note: 'The king at Vidisha in whose reign Heliodorus, envoy of the Greek king Antialcidas, raised the Garuda pillar there.' },
      { id: 'devabhuti', name: 'Devabhuti', start: -83, end: -73, c: true, note: 'The last Shunga, killed at the bidding of his minister Vasudeva, who founded the Kanva line.' },
    ],
  },
  {
    id: 'kanva', name: 'Kanva', lane: 'north', start: -73, end: -28, c: true,
    capitals: [['Pataliputra', 25.61, 85.14]],
    summary: 'Brahmin ministers who took Magadha from the last Shunga and ruled it for some forty-five years, until, the Puranas say, an Andhra (Satavahana) king ended them.',
    rulers: [
      { id: 'vasudeva-kanva', name: 'Vasudeva Kanva', start: -73, end: -64, c: true, note: 'Devabhuti’s minister, who had his king killed and took the throne.' },
      { id: 'susharman', name: 'Susharman', start: -38, end: -28, c: true, note: 'The last Kanva, overthrown, in the Puranas’ account, by the Andhra king.' },
    ],
  },
  {
    id: 'mahameghavahana', name: 'Mahameghavahana of Kalinga', lane: 'east', start: -150, end: 0, c: true,
    capitals: [['Kalinganagari (Sisupalgarh)', 20.22, 85.86]],
    summary: 'The Chedi kings of Kalinga, known above all from Kharavela’s inscription in the Udayagiri caves near Bhubaneswar.',
    rulers: [
      { id: 'kharavela', name: 'Kharavela', start: -60, end: -40, c: true, note: 'King of Kalinga whose Hathigumpha inscription at Udayagiri tells his reign year by year: raids on Magadha and the south, and gifts to Jain monks. His dates are disputed, between the 2nd and 1st centuries BCE.' },
    ],
  },
  {
    id: 'indo-greek', name: 'Indo-Greek kingdoms', lane: 'northwest', start: -180, end: 10, c: true,
    capitals: [['Taxila', 33.75, 72.8], ['Sagala', 32.49, 74.53]],
    summary: 'Greek kings from Bactria who ruled the Kabul valley and the Punjab and struck bilingual coins.',
    rulers: [
      { id: 'demetrius-i', name: 'Demetrius I', start: -200, end: -180, c: true, note: 'King of Bactria whose conquests south of the Hindu Kush began the Indo-Greek kingdoms; his coins show him in an elephant-scalp helmet.' },
      { id: 'menander', name: 'Menander I', start: -165, end: -130, c: true, note: 'King Milinda of the Buddhist dialogue Milindapanha.' },
      { id: 'antialcidas', name: 'Antialcidas', start: -115, end: -95, c: true, note: 'Indo-Greek king of Taxila whose envoy Heliodorus raised the Garuda pillar at Vidisha, at the court of the Shunga king Bhagabhadra.' },
      { id: 'eukratides-i', name: 'Eukratides I', start: -171, end: -145, c: true, note: 'A rival king of Bactria who took the Indo-Greek lands as far as Taxila; by Justin’s account his son murdered him on the way home.' },
    ],
  },
  {
    id: 'satavahana', name: 'Satavahana', lane: 'deccan', start: -100, end: 220, c: true,
    capitals: [['Pratishthana', 19.48, 75.38, -100, 130], ['Amaravati', 16.57, 80.36, 130, 220]],
    summary: 'The first empire of the Deccan, whose trade reached Rome; the early caves at Ajanta were cut in its time.',
    built: ['ajanta-caves', 'karla-caves'],
    rulers: [
      { id: 'simuka', name: 'Simuka', start: -100, end: -77, c: true, note: 'The founder, named first among the kings in the Naneghat cave inscription and in the Puranas.' },
      { id: 'krishna-satavahana', name: 'Krishna', start: -77, end: -67, c: true, note: 'Simuka’s brother; an inscription of his officer is in the caves at Nashik.' },
      { id: 'satakarni-i', name: 'Satakarni I', start: -67, end: -57, c: true, note: 'Lord of the Dakshinapatha, who twice made the horse sacrifice; his queen Naganika’s inscription at Naneghat records it.' },
      { id: 'hala', name: 'Hala', start: 20, end: 24, c: true, note: 'The poet-king to whom the Gatha Saptashati, the Prakrit anthology of seven hundred verses, is credited.' },
      { id: 'gautamiputra-satakarni', name: 'Gautamiputra Satakarni', start: 106, end: 130, c: true, note: 'Defeated the Western Satraps; his mother’s inscription at Nasik lists his lands.' },
      { id: 'vasishthiputra-pulumavi', name: 'Vasishthiputra Pulumavi', start: 130, end: 158, c: true, note: 'Moved the kingdom’s centre east to the Krishna, where the stupa at Amaravati flourished.' },
      { id: 'vasishthiputra-satakarni', name: 'Vasishthiputra Satakarni', start: 158, end: 170, c: true, note: 'Married a daughter of Rudradaman, the Western Satrap, as an inscription in the Kanheri caves records.' },
      { id: 'yajna-sri-satakarni', name: 'Yajna Sri Satakarni', start: 170, end: 199, c: true, note: 'The last strong Satavahana, who won back the western Deccan from the Satraps; some of his coins show a ship.' },
    ],
  },
  {
    id: 'kushan', name: 'Kushan', lane: 'northwest', start: 30, end: 375, c: true,
    capitals: [['Purushapura', 34.01, 71.58], ['Mathura', 27.49, 77.67]],
    summary: 'Central Asian rulers from the Oxus to the Ganga; patrons of the Gandhara and Mathura schools of art.',
    rulers: [
      { id: 'kujula-kadphises', name: 'Kujula Kadphises', start: 30, end: 80, c: true, note: 'United the Yuezhi tribes and founded the empire.' },
      { id: 'vima-takto', name: 'Vima Takto', start: 80, end: 113, c: true, note: 'Kujula’s son, named in the Rabatak inscription; his coins call him only “king of kings, the great saviour”.' },
      { id: 'vima-kadphises', name: 'Vima Kadphises', start: 113, end: 127, c: true, note: 'Carried Kushan rule into the plains of India and first struck Kushan coins in gold.' },
      { id: 'kanishka', name: 'Kanishka', start: 127, end: 150, c: true, note: 'Ruled from Bactria to the Ganga; his Rabatak inscription names Saketa, Kausambi and Pataliputra. A great patron of Buddhism.' },
      { id: 'huvishka', name: 'Huvishka', start: 150, end: 190, c: true, note: 'Kanishka’s successor, who ruled from Mathura as well as Bactria; his coins show more gods, Greek, Iranian and Indian, than any other Kushan’s.' },
      { id: 'vasudeva-i', name: 'Vasudeva I', start: 190, end: 230, c: true, note: 'The last great Kushan, with an Indian name; nearly all his coins show Shiva with the bull Nandi.' },
      { id: 'vasudeva-ii', name: 'Vasudeva II', start: 275, end: 300, c: true, note: 'A late Kushan king, when the empire had shrunk to Gandhara and the Punjab.' },
    ],
  },
  {
    id: 'western-satraps', name: 'Western Satraps', lane: 'west', start: 35, end: 405, c: true,
    capitals: [['Ujjain', 23.18, 75.78]],
    summary: 'Saka rulers of Gujarat, Malwa and Sindh, the Deccan kings’ great rivals.',
    rulers: [
      { id: 'nahapana', name: 'Nahapana', start: 119, end: 124, c: true, note: 'A Kshaharata satrap of the western Deccan, whose silver coins Gautamiputra Satakarni overstruck with his own after defeating him.' },
      { id: 'chashtana', name: 'Chashtana', start: 120, end: 130, c: true, note: 'Founder of the line at Ujjain, which Ptolemy names as Ozene, the seat of “Tiastenes”; Rudradaman was his grandson.' },
      { id: 'rudradaman', name: 'Rudradaman I', start: 130, end: 150, c: true, note: 'Twice defeated the Satavahanas; his inscription at Junagadh is the first long one in Sanskrit.' },
    ],
  },
  {
    id: 'gupta', name: 'Gupta', lane: 'north', start: 240, end: 570, c: true,
    capitals: [['Pataliputra', 25.61, 85.14, 320, 570]],
    summary: 'The empire of the Ganga plain in a classical age of Sanskrit letters, science and temple building.',
    built: ['mahabodhi-temple', 'dhamek-stupa'],
    rulers: [
      { id: 'chandragupta-i', name: 'Chandragupta I', start: 319, end: 335, c: true, note: 'Founder of the empire; married the Licchavi princess Kumaradevi.' },
      { id: 'samudragupta', name: 'Samudragupta', start: 335, end: 375, c: true, note: 'Campaigned from the Ganga to Kanchi; the Allahabad pillar lists his conquests.' },
      { id: 'chandragupta-ii', name: 'Chandragupta II', start: 375, end: 415, c: true, note: 'Took Malwa and Gujarat from the Western Satraps; the pilgrim Faxian visited in his reign.' },
      { id: 'kumaragupta-i', name: 'Kumaragupta I', start: 415, end: 455, c: true, note: 'Founder of the monastery at Nalanda, by tradition.', built: ['nalanda-mahavihara'] },
      { id: 'skandagupta', name: 'Skandagupta', start: 455, end: 467, c: true, note: 'Held back the first Huna invasions.' },
    ],
  },
  {
    id: 'vakataka', name: 'Vakataka', lane: 'deccan', start: 250, end: 500, c: true,
    capitals: [['Nandivardhana', 21.37, 79.3], ['Vatsagulma', 20.11, 77.13]],
    summary: 'Rulers of the northern Deccan, allied to the Guptas by marriage; Ajanta’s later caves were cut in their time.',
    rulers: [
      { id: 'prabhavatigupta', name: 'Prabhavatigupta', start: 390, end: 410, c: true, note: 'Chandragupta II’s daughter, who ruled as regent for her sons.' },
      { id: 'harishena', name: 'Harishena', start: 460, end: 477, c: true, note: 'The last great Vakataka; most of Ajanta’s later caves were made in his reign.', built: ['ajanta-caves'] },
    ],
  },
  {
    id: 'kalachuri', name: 'Kalachuri of Mahishmati', lane: 'west', start: 550, end: 610, c: true,
    capitals: [['Mahishmati', 22.18, 75.59]],
    summary: 'The early Kalachuris, who ruled Malwa, Gujarat and the northern Konkan from the Narmada until the Chalukyas drove them out.',
    rulers: [
      { id: 'krishnaraja-kalachuri', name: 'Krishnaraja', start: 550, end: 575, c: true, note: 'A devotee of Shiva whose silver coins passed across the western Deccan; the cave temples of Elephanta are thought to have been cut in his time.', built: ['elephanta-caves'] },
      { id: 'buddharaja', name: 'Buddharaja', start: 600, end: 610, c: true, note: 'Lost the kingdom to the Chalukya Mangalesha in about 601.' },
    ],
  },
  {
    id: 'pallava', name: 'Pallava', lane: 'south', start: 275, end: 897, c: true,
    capitals: [['Kanchipuram', 12.83, 79.7]],
    summary: 'Kings of Kanchi who began building in stone in the Tamil country, at Mamallapuram and Kanchi.',
    rulers: [
      { id: 'mahendravarman-i', name: 'Mahendravarman I', start: 600, end: 630, c: true, note: 'Began the rock-cut temples of the Tamil country; poet of the farce Mattavilasa.' },
      { id: 'narasimhavarman-i', name: 'Narasimhavarman I', start: 630, end: 668, c: true, note: 'Mamalla, the great wrestler; took the Chalukya capital Vatapi in 642. Mamallapuram is named after him.', built: ['pancha-rathas'] },
      { id: 'narasimhavarman-ii', name: 'Narasimhavarman II', start: 700, end: 728, c: true, note: 'Rajasimha, builder of the Shore Temple and the Kailasanatha at Kanchi.', built: ['shore-temple', 'kailasanathar-temple'] },
    ],
  },
  {
    id: 'badami-chalukya', name: 'Chalukya of Badami', lane: 'deccan', start: 543, end: 753,
    capitals: [['Vatapi (Badami)', 15.92, 75.68]],
    summary: 'Masters of the Deccan whose temples at Badami, Aihole and Pattadakal mix northern and southern forms.',
    built: ['durga-temple-aihole'],
    rulers: [
      { id: 'pulakeshin-ii', name: 'Pulakeshin II', start: 610, end: 642, c: true, note: 'Stopped Harsha at the Narmada; died when the Pallavas took Vatapi.' },
      { id: 'vikramaditya-ii', name: 'Vikramaditya II', start: 733, end: 746, c: true, note: 'Took Kanchi from the Pallavas and spared its temples; his queen Lokamahadevi built the Virupaksha at Pattadakal to mark the victory.', built: ['pattadakal-temples'] },
    ],
  },
  {
    id: 'pushyabhuti', name: 'Pushyabhuti (Harsha)', lane: 'north', start: 500, end: 647, c: true,
    capitals: [['Thanesar', 29.97, 76.82, 500, 606], ['Kannauj', 27.05, 79.92, 606, 647]],
    summary: 'The house of Harsha, the last king to rule most of the north before the Turkish conquests.',
    rulers: [
      { id: 'harsha', name: 'Harsha', start: 606, end: 647, note: 'Ruled the north from Kannauj; the pilgrim Xuanzang and the poet Banabhatta wrote of his court.' },
    ],
  },
  {
    id: 'panduvamshi', name: 'Panduvamshi of Dakshina Kosala', lane: 'east', start: 590, end: 700, c: true,
    capitals: [['Shripura (Sirpur)', 21.35, 82.18]],
    summary: 'Kings of the upper Mahanadi, in what is now Chhattisgarh, whose capital at Sirpur was a centre of Buddhist and Hindu learning.',
    rulers: [
      { id: 'mahashivagupta-balarjuna', name: 'Mahashivagupta Balarjuna', start: 595, end: 655, c: true, note: 'Ruled for about sixty years; his mother, Queen Vasata, built the brick Lakshmana temple at Sirpur in memory of his father Harshagupta.', built: ['laxman-temple-sirpur'] },
    ],
  },
  {
    id: 'karkota', name: 'Karkota', lane: 'northwest', start: 625, end: 855, c: true,
    capitals: [['Parihasapura', 34.11, 74.67]],
    summary: 'Kings of Kashmir, as told in Kalhana’s chronicle, the Rajatarangini.',
    rulers: [
      { id: 'lalitaditya', name: 'Lalitaditya Muktapida', start: 724, end: 760, c: true, note: 'Kashmir’s great conqueror; builder of the sun temple at Martand.', built: ['martand-sun-temple'] },
    ],
  },
  {
    id: 'rashtrakuta', name: 'Rashtrakuta', lane: 'deccan', start: 753, end: 982,
    capitals: [['Manyakheta', 17.2, 77.13, 818, 982]],
    summary: 'The Deccan’s great power of the 9th century, rivals of the Pratiharas and Palas for Kannauj.',
    rulers: [
      { id: 'dantidurga', name: 'Dantidurga', start: 735, end: 756, c: true, note: 'Overthrew the Chalukyas of Badami.' },
      { id: 'krishna-i', name: 'Krishna I', start: 756, end: 774, c: true, note: 'Had the Kailasa temple at Ellora cut down into the rock.', built: ['kailasa-temple'] },
      { id: 'amoghavarsha-i', name: 'Amoghavarsha I', start: 814, end: 878, note: 'Moved the capital to Manyakheta; ruled for 64 years, a patron of Kannada and Sanskrit letters.' },
    ],
  },
  {
    id: 'gurjara-pratihara', name: 'Gurjara-Pratihara', lane: 'north', start: 730, end: 1036, c: true,
    capitals: [['Kannauj', 27.05, 79.92, 816, 1036]],
    summary: 'Rulers of the north from Kannauj, who held back the Arabs of Sindh.',
    built: ['teli-ka-mandir', 'bateshwar-temples'],
    rulers: [
      { id: 'nagabhata-ii', name: 'Nagabhata II', start: 805, end: 833, c: true, note: 'Took Kannauj and made it the capital.' },
      { id: 'mihira-bhoja', name: 'Mihira Bhoja', start: 836, end: 885, c: true, note: 'Ruled from the Himalayan foothills to the Narmada; the Arab merchant Sulaiman praised his horsemen.' },
    ],
  },
  {
    id: 'pala', name: 'Pala', lane: 'east', start: 750, end: 1161, c: true,
    capitals: [['Pataliputra', 25.61, 85.14, 750, 850], ['Gauda', 24.87, 88.13, 850, 1161]],
    summary: 'Buddhist kings of Bengal and Bihar, patrons of Nalanda and Vikramashila.',
    rulers: [
      { id: 'gopala', name: 'Gopala', start: 750, end: 770, c: true, note: 'Chosen king by the chiefs of Bengal to end years of anarchy.' },
      { id: 'dharmapala', name: 'Dharmapala', start: 770, end: 810, c: true, note: 'Founded the monastery of Vikramashila and fought for Kannauj.', built: ['vikramshila-mahavihara'] },
      { id: 'devapala', name: 'Devapala', start: 810, end: 850, c: true, note: 'The Palas at their height.' },
    ],
  },
  {
    id: 'somavamshi', name: 'Somavamshi', lane: 'east', start: 882, end: 1110, c: true,
    capitals: [['Suvarnapura (Sonepur)', 20.84, 83.91, 882, 950], ['Jajpur', 20.85, 86.34, 950, 1110]],
    summary: 'Kings who came down from Kosala on the upper Mahanadi to rule Odisha and began the great temples of Bhubaneswar, until the Eastern Gangas took their lands.',
    built: ['mukteswara-temple', 'lingaraja-temple'],
    rulers: [
      { id: 'yayati-ii', name: 'Yayati II', start: 1025, end: 1040, c: true, note: 'Reunited Kosala and the Odisha coast; remembered as Jajati Keshari, to whom tradition gives the Lingaraja temple.' },
    ],
  },
  {
    id: 'western-ganga', name: 'Western Ganga', lane: 'south', start: 350, end: 1000, c: true,
    capitals: [['Talakad', 12.18, 77.03]],
    summary: 'Kings of southern Karnataka for six centuries, patrons of the Jains.',
    rulers: [
      { id: 'rachamalla-iv', name: 'Rachamalla IV', start: 975, end: 986, c: true, note: 'His minister Chavundaraya raised the colossal Gommateshwara at Shravanabelagola.', built: ['gommateshwara'] },
    ],
  },
  {
    id: 'chandela', name: 'Chandela', lane: 'north', start: 831, end: 1315, c: true,
    capitals: [['Khajuraho', 24.85, 79.93, 831, 1100], ['Mahoba', 25.29, 79.87, 1100, 1315]],
    summary: 'Rajput kings of Bundelkhand who built the temples of Khajuraho.',
    rulers: [
      { id: 'yashovarman', name: 'Yashovarman', start: 925, end: 950, c: true, note: 'Took the fort of Kalinjar and built the Lakshmana temple.' },
      { id: 'dhanga', name: 'Dhanga', start: 950, end: 999, c: true, note: 'The Vishvanatha and Parshvanath temples rose in his reign.', built: ['parshvanath-temple-khajuraho'] },
      { id: 'vidyadhara', name: 'Vidyadhara', start: 1003, end: 1035, c: true, note: 'Resisted Mahmud of Ghazni; the Kandariya Mahadeva is ascribed to him.', built: ['kandariya-mahadeva'] },
    ],
  },
  {
    id: 'chola', name: 'Chola', lane: 'south', start: 848, end: 1279,
    capitals: [['Thanjavur', 10.79, 79.14, 848, 1025], ['Gangaikonda Cholapuram', 11.21, 79.45, 1025, 1279]],
    summary: 'The great sea power of the south, whose armies reached the Ganga and whose fleets reached Southeast Asia.',
    rulers: [
      { id: 'vijayalaya', name: 'Vijayalaya', start: 848, end: 871, c: true, note: 'Took Thanjavur and refounded the dynasty.' },
      { id: 'rajaraja-i', name: 'Rajaraja I', start: 985, end: 1014, note: 'Conquered the south, the Maldives and northern Sri Lanka; built the Brihadeeswara temple.', built: ['brihadeeswara-temple'] },
      { id: 'rajendra-i', name: 'Rajendra I', start: 1014, end: 1044, note: 'Led his army to the Ganga and a fleet against Srivijaya; built a new capital, Gangaikonda Cholapuram.', built: ['gangaikonda-cholapuram'] },
      { id: 'kulottunga-i', name: 'Kulottunga I', start: 1070, end: 1122, note: 'United the Chola and Eastern Chalukya crowns.' },
      { id: 'rajaraja-ii', name: 'Rajaraja II', start: 1146, end: 1173, note: 'Built the Airavatesvara temple at Darasuram.', built: ['airavatesvara-temple'] },
    ],
  },
  {
    id: 'kalyani-chalukya', name: 'Chalukya of Kalyani', lane: 'deccan', start: 973, end: 1189,
    capitals: [['Kalyani', 17.87, 76.95]],
    summary: 'The Western Chalukyas, the Cholas’ long rivals across the Tungabhadra.',
    rulers: [
      { id: 'vikramaditya-vi', name: 'Vikramaditya VI', start: 1076, end: 1126, note: 'Began an era of his own; the poet Bilhana wrote his life.' },
    ],
  },
  {
    id: 'paramara', name: 'Paramara', lane: 'west', start: 800, end: 1305, c: true,
    capitals: [['Ujjain', 23.18, 75.78, 800, 1000], ['Dhar', 22.6, 75.3, 1000, 1305]],
    summary: 'Rajput kings of Malwa.',
    rulers: [
      { id: 'bhoja', name: 'Bhoja', start: 1010, end: 1055, c: true, note: 'Scholar-king of Dhar, author of works on poetics and architecture; built the temple at Bhojpur.', built: ['bhojeshwar-temple'] },
    ],
  },
  {
    id: 'chaulukya', name: 'Chaulukya (Solanki)', lane: 'west', start: 940, end: 1244, c: true,
    capitals: [['Anahilapataka', 23.85, 72.12]],
    summary: 'Kings of Gujarat under whom the Maru-Gurjara temples, stepwells and Jain shrines flourished.',
    rulers: [
      { id: 'bhima-i', name: 'Bhima I', start: 1022, end: 1064, c: true, note: 'Rebuilt Somnath after Mahmud’s raid; the Sun temple at Modhera rose in his reign, his minister Vimala built the Vimal Vasahi at Mount Abu, and his queen Udayamati the Rani ki Vav.', built: ['modhera-sun-temple', 'dilwara-temples', 'rani-ki-vav'] },
      { id: 'jayasimha-siddharaja', name: 'Jayasimha Siddharaja', start: 1092, end: 1142, note: 'Took Malwa from the Paramaras; patron of the scholar Hemachandra.' },
    ],
  },
  {
    id: 'ghaznavid', name: 'Ghaznavid', lane: 'northwest', start: 977, end: 1186,
    capitals: [['Ghazni', 33.55, 68.42, 977, 1163], ['Lahore', 31.55, 74.34, 1163, 1186]],
    summary: 'Turkish sultans of Ghazni who raided the north and held the Punjab.',
    rulers: [
      { id: 'mahmud-of-ghazni', name: 'Mahmud of Ghazni', start: 998, end: 1030, note: 'Raided India seventeen times, sacking Mathura, Kannauj and Somnath; the scholar Al-Biruni came with him.' },
    ],
  },
  {
    id: 'ghurid', name: 'Ghurid', lane: 'northwest', start: 1148, end: 1215, c: true,
    capitals: [['Ghazni', 33.55, 68.42]],
    summary: 'Sultans from the mountains of Ghor whose generals founded the Delhi Sultanate.',
    rulers: [
      { id: 'muhammad-of-ghor', name: 'Muhammad of Ghor', start: 1173, end: 1206, note: 'Lost to Prithviraj Chauhan at Tarain in 1191 and won there in 1192; on his orders Aibak built the mosque at Ajmer.', built: ['adhai-din-ka-jhonpra'] },
    ],
  },
  {
    id: 'chahamana', name: 'Chahamana (Chauhan)', lane: 'west', start: 551, end: 1194, c: true,
    capitals: [['Ajmer', 26.45, 74.64]],
    summary: 'Rajput kings of Sambhar and Ajmer.',
    rulers: [
      { id: 'prithviraj-chauhan', name: 'Prithviraj III', start: 1177, end: 1192, c: true, note: 'Prithviraj Chauhan, who beat Muhammad of Ghor at Tarain in 1191 and fell to him there in 1192.' },
    ],
  },
  {
    id: 'eastern-ganga', name: 'Eastern Ganga', lane: 'east', start: 496, end: 1434, c: true,
    capitals: [['Kalinganagara (Mukhalingam)', 18.6, 84.0, 496, 1135], ['Cuttack', 20.46, 85.88, 1135, 1434]],
    summary: 'Kings of Odisha who built its greatest temples.',
    rulers: [
      { id: 'anantavarman-chodaganga', name: 'Anantavarman Chodaganga', start: 1078, end: 1147, note: 'Ruled from the Ganga to the Godavari and began the Jagannath temple at Puri.', built: ['jagannath-puri-temple'] },
      { id: 'narasimhadeva-i', name: 'Narasimhadeva I', start: 1238, end: 1264, note: 'Fought the sultans of Bengal and built the Sun Temple at Konark.', built: ['konark-sun-temple'] },
    ],
  },
  {
    id: 'kakatiya', name: 'Kakatiya', lane: 'deccan', start: 1163, end: 1323,
    capitals: [['Orugallu (Warangal)', 17.95, 79.61]],
    summary: 'Telugu kings of Warangal, builders of tanks, forts and star-shaped temples.',
    built: ['warangal-fort'],
    rulers: [
      { id: 'ganapatideva', name: 'Ganapatideva', start: 1199, end: 1262, note: 'Took the Andhra coast; his general Recharla Rudra built the Ramappa temple.', built: ['ramappa-temple'] },
      { id: 'rudramadevi', name: 'Rudramadevi', start: 1262, end: 1289, c: true, note: 'One of India’s few reigning queens; Marco Polo praised her rule.' },
    ],
  },
  {
    id: 'hoysala', name: 'Hoysala', lane: 'south', start: 1026, end: 1343, c: true,
    capitals: [['Belur', 13.16, 75.86, 1026, 1117], ['Dwarasamudra (Halebidu)', 13.21, 75.99, 1117, 1343]],
    summary: 'Kings of southern Karnataka famed for richly carved star-shaped temples in soapstone.',
    rulers: [
      { id: 'vishnuvardhana', name: 'Vishnuvardhana', start: 1108, end: 1152, c: true, note: 'Freed the Hoysalas from the Chalukyas and built the Chennakeshava temple at Belur; his official Ketamalla began the Hoysaleswara at Halebidu.', built: ['hoysaleswara-temple'] },
      { id: 'narasimha-iii', name: 'Narasimha III', start: 1263, end: 1292, note: 'His commander Somanatha built the Chennakesava temple at Somanathapura.', built: ['chennakesava-temple'] },
    ],
  },
  // ---------- the sultanates ----------
  {
    id: 'mamluk', name: 'Mamluk (Slave) sultans of Delhi', lane: 'north', start: 1206, end: 1290,
    capitals: [['Delhi', 28.61, 77.21]],
    summary: 'The first sultans of Delhi, Turkish slave-soldiers become kings.',
    rulers: [
      { id: 'qutb-ud-din-aibak', name: 'Qutb ud-Din Aibak', start: 1206, end: 1210, note: 'Muhammad of Ghor’s general and the first sultan; began the Qutub Minar.' },
      { id: 'iltutmish', name: 'Iltutmish', start: 1211, end: 1236, note: 'Made Delhi the capital of a lasting state and completed the Qutub Minar.', built: ['qutub-minar'] },
      { id: 'razia', name: 'Razia Sultan', start: 1236, end: 1240, note: 'The only woman to sit on the throne of Delhi.' },
      { id: 'balban', name: 'Balban', start: 1266, end: 1287, note: 'Restored the sultan’s authority and kept the Mongols out.' },
    ],
  },
  {
    id: 'khalji', name: 'Khalji', lane: 'north', start: 1290, end: 1320,
    capitals: [['Delhi', 28.61, 77.21]],
    summary: 'Sultans of Delhi who carried their arms into the Deccan and the far south.',
    rulers: [
      { id: 'alauddin-khalji', name: 'Alauddin Khalji', start: 1296, end: 1316, note: 'Beat back the Mongols, took Chittor and Ranthambhore, and sent Malik Kafur to Madurai.' },
    ],
  },
  {
    id: 'tughlaq', name: 'Tughlaq', lane: 'north', start: 1320, end: 1414,
    capitals: [['Delhi', 28.61, 77.21, 1320, 1327], ['Daulatabad', 19.94, 75.21, 1327, 1335], ['Delhi', 28.61, 77.21, 1335, 1414]],
    summary: 'The Delhi Sultanate at its widest, and then its break-up.',
    rulers: [
      { id: 'ghiyas-ud-din-tughlaq', name: 'Ghiyas-ud-din Tughlaq', start: 1320, end: 1325, note: 'Founded the dynasty and built Tughlaqabad, the third city of Delhi; he died when a pavilion fell on him in 1325.', built: ['tughlaqabad-fort'] },
      { id: 'muhammad-bin-tughluq', name: 'Muhammad bin Tughluq', start: 1325, end: 1351, note: 'Moved his capital to Daulatabad and back, and tried a token copper coinage; Ibn Battuta served him.', built: ['daulatabad-fort'] },
      { id: 'firuz-shah-tughlaq', name: 'Firuz Shah Tughlaq', start: 1351, end: 1388, note: 'Builder of canals and towns; rebuilt the top of the Qutub Minar.' },
    ],
  },
  {
    id: 'sayyid', name: 'Sayyid', lane: 'north', start: 1414, end: 1451,
    capitals: [['Delhi', 28.61, 77.21]],
    summary: 'Sultans of a shrunken Delhi after Timur, the first of them his governor Khizr Khan, until the last gave the throne to Bahlul Lodi.',
    rulers: [],
  },
  {
    id: 'lodi', name: 'Lodi', lane: 'north', start: 1451, end: 1526,
    capitals: [['Delhi', 28.61, 77.21, 1451, 1506], ['Agra', 27.18, 78.01, 1506, 1526]],
    summary: 'Afghan sultans, the last rulers of the Delhi Sultanate.',
    built: ['bara-gumbad'],
    rulers: [
      { id: 'sikandar-lodi', name: 'Sikandar Lodi', start: 1489, end: 1517, note: 'Founded Agra as his capital.' },
      { id: 'ibrahim-lodi', name: 'Ibrahim Lodi', start: 1517, end: 1526, note: 'Killed fighting Babur at the first battle of Panipat.' },
    ],
  },
  {
    id: 'yadava', name: 'Yadava (Seuna)', lane: 'deccan', start: 1187, end: 1317,
    capitals: [['Devagiri', 19.94, 75.21]],
    summary: 'Kings of the western Deccan, overthrown by the Khaljis.',
    built: ['daulatabad-fort'],
    rulers: [
      { id: 'ramachandra-yadava', name: 'Ramachandra', start: 1271, end: 1311, c: true, note: 'Paid tribute to Alauddin Khalji after Devagiri fell in 1296.' },
    ],
  },
  {
    id: 'vijayanagara', name: 'Vijayanagara', lane: 'south', start: 1336, end: 1646,
    capitals: [['Vijayanagara (Hampi)', 15.33, 76.46, 1336, 1565], ['Penukonda', 14.08, 77.59, 1565, 1592], ['Chandragiri', 13.59, 79.32, 1592, 1646]],
    summary: 'The empire of the south for two centuries, its capital at Hampi one of the great cities of the world.',
    built: ['mallikarjuna-temple', 'lotus-mahal-hampi'],
    rulers: [
      { id: 'harihara-bukka', name: 'Harihara I and Bukka I', start: 1336, end: 1377, note: 'The brothers who founded the empire on the Tungabhadra.' },
      { id: 'deva-raya-ii', name: 'Deva Raya II', start: 1424, end: 1446, note: 'Brought Turkish archers into his army; the Persian envoy Abdur Razzaq described his court.' },
      { id: 'krishnadevaraya', name: 'Krishnadevaraya', start: 1509, end: 1529, note: 'The empire at its height; poet in Telugu and patron of the Vittala temple, and added the great hall of the Virupaksha for his coronation.', built: ['virupaksha-temple-hampi', 'vittala-temple-hampi'] },
      { id: 'achyuta-deva-raya', name: 'Achyuta Deva Raya', start: 1529, end: 1542, note: 'Krishnadevaraya’s brother; his governors Virupanna and Viranna built the Veerabhadra temple at Lepakshi.', built: ['lepakshi-temple'] },
      { id: 'aliya-rama-raya', name: 'Aliya Rama Raya', start: 1542, end: 1565, note: 'Regent who fell at Talikota, after which Hampi was sacked.' },
    ],
  },
  {
    id: 'bahmani', name: 'Bahmani', lane: 'deccan', start: 1347, end: 1527,
    capitals: [['Gulbarga', 17.33, 76.83, 1347, 1425], ['Bidar', 17.91, 77.52, 1425, 1527]],
    summary: 'The first sultanate of the Deccan, which broke into five.',
    rulers: [
      { id: 'alauddin-bahman-shah', name: 'Alauddin Bahman Shah', start: 1347, end: 1358, note: 'Rebelled against Muhammad bin Tughluq and founded the sultanate.' },
      { id: 'mahmud-gawan', name: 'Mahmud Gawan (minister)', start: 1466, end: 1481, note: 'The great minister who built the madrasa at Bidar.', built: ['mahmud-gawan-madrasa'] },
    ],
  },
  {
    id: 'bengal-sultanate', name: 'Sultanate of Bengal', lane: 'east', start: 1352, end: 1576,
    capitals: [['Pandua', 25.14, 88.15, 1352, 1450], ['Gaur', 24.87, 88.13, 1450, 1576]],
    summary: 'Independent sultans of Bengal, builders in brick and terracotta.',
    rulers: [
      { id: 'ilyas-shah', name: 'Shamsuddin Ilyas Shah', start: 1352, end: 1358, note: 'United Bengal under one sultan.' },
      { id: 'alauddin-husain-shah', name: 'Alauddin Husain Shah', start: 1494, end: 1519, note: 'Patron of Bengali letters; Chaitanya preached in his time.' },
    ],
  },
  {
    id: 'gujarat-sultanate', name: 'Sultanate of Gujarat', lane: 'west', start: 1407, end: 1573,
    capitals: [['Ahmedabad', 23.03, 72.58]],
    summary: 'Sultans of Gujarat and its ports, until Akbar took them.',
    built: ['sidi-saiyyed-mosque'],
    rulers: [
      { id: 'ahmad-shah-i', name: 'Ahmad Shah I', start: 1411, end: 1442, note: 'Founded Ahmedabad in 1411.' },
      { id: 'mahmud-begada', name: 'Mahmud Begada', start: 1458, end: 1511, note: 'Took Pavagadh and Junagadh; fought the Portuguese at sea; finished the stepwell at Adalaj.', built: ['adalaj-stepwell'] },
    ],
  },
  {
    id: 'malwa-sultanate', name: 'Sultanate of Malwa', lane: 'west', start: 1392, end: 1562,
    capitals: [['Dhar', 22.6, 75.3, 1392, 1406], ['Mandu', 22.35, 75.4, 1406, 1562]],
    summary: 'Sultans of the Malwa plateau, first Ghuri and then Khalji, who built their capital on the hill of Mandu.',
    rulers: [
      { id: 'hoshang-shah', name: 'Hoshang Shah', start: 1406, end: 1435, note: 'Moved the capital to Mandu; Shah Jahan’s architects came to study his marble tomb there.' },
      { id: 'ghiyas-ud-din-khalji', name: 'Ghiyas-ud-din Khalji', start: 1469, end: 1500, note: 'Left war to his son and spent his reign at Mandu, where the Jahaz Mahal was built for his harem.', built: ['jahaz-mahal'] },
      { id: 'baz-bahadur', name: 'Baz Bahadur', start: 1555, end: 1562, note: 'The poet-musician of the ballads of Rupmati, who lost Malwa to Akbar’s generals in 1561.' },
    ],
  },
  // ---------- Rajput and regional houses ----------
  {
    id: 'sisodia', name: 'Sisodia of Mewar', lane: 'west', start: 1326, end: 1949,
    capitals: [['Chittor', 24.89, 74.65, 1326, 1568], ['Udaipur', 24.58, 73.68, 1568, 1949]],
    summary: 'The Ranas of Mewar, the senior Rajput house, who longest refused the Mughals.',
    rulers: [
      { id: 'rana-kumbha', name: 'Rana Kumbha', start: 1433, end: 1468, note: 'Raised the Vijay Stambh at Chittor and built the fort of Kumbhalgarh; the merchant Dharna Shah began the Jain temple at Ranakpur in his reign.', built: ['chittorgarh-fort', 'kumbhalgarh-fort', 'ranakpur-jain-temple'] },
      { id: 'rana-sanga', name: 'Rana Sanga', start: 1508, end: 1528, note: 'Led the Rajput alliance against Babur at Khanwa.' },
      { id: 'udai-singh-ii', name: 'Udai Singh II', start: 1540, end: 1572, note: 'Founded Udaipur after Akbar took Chittor.', built: ['city-palace-udaipur'] },
      { id: 'maharana-pratap', name: 'Maharana Pratap', start: 1572, end: 1597, note: 'Fought Akbar’s army at Haldighati in 1576 and held out in the hills.' },
    ],
  },
  {
    id: 'rathore', name: 'Rathore of Marwar', lane: 'west', start: 1226, end: 1949, c: true,
    capitals: [['Mandore', 26.35, 73.05, 1395, 1459], ['Jodhpur', 26.3, 73.02, 1459, 1949]],
    summary: 'Rajput rulers of Marwar in the Thar.',
    rulers: [
      { id: 'rao-jodha', name: 'Rao Jodha', start: 1438, end: 1489, note: 'Founded Jodhpur and its fort, Mehrangarh, in 1459.', built: ['mehrangarh-fort'] },
      { id: 'umaid-singh', name: 'Umaid Singh', start: 1918, end: 1947, note: 'Built the Umaid Bhawan Palace in 1929–43, partly to give his people work in a time of famine.', built: ['umaid-bhawan-palace'] },
    ],
  },
  {
    id: 'bhati', name: 'Bhati of Jaisalmer', lane: 'west', start: 1156, end: 1949,
    capitals: [['Jaisalmer', 26.91, 70.91]],
    summary: 'Rajput rulers of the desert kingdom of Jaisalmer, rich from the caravan trade.',
    rulers: [
      { id: 'rawal-jaisal', name: 'Rawal Jaisal', start: 1156, end: 1168, c: true, note: 'Founded Jaisalmer and its fort on Trikuta hill.', built: ['jaisalmer-fort'] },
    ],
  },
  {
    id: 'kachwaha', name: 'Kachwaha of Amber and Jaipur', lane: 'west', start: 1100, end: 1949, c: true,
    capitals: [['Amber', 26.99, 75.85, 1100, 1727], ['Jaipur', 26.92, 75.82, 1727, 1949]],
    summary: 'Rajput rulers who became the Mughals’ closest allies.',
    rulers: [
      { id: 'man-singh-i', name: 'Man Singh I', start: 1589, end: 1614, note: 'One of Akbar’s great generals; began the palace-fort at Amber.', built: ['amber-fort'] },
      { id: 'jai-singh-ii', name: 'Sawai Jai Singh II', start: 1699, end: 1743, note: 'Founded Jaipur in 1727 and built the Jantar Mantar observatories.', built: ['jantar-mantar-jaipur'] },
      { id: 'pratap-singh', name: 'Sawai Pratap Singh', start: 1778, end: 1803, note: 'Poet-king who built the Hawa Mahal.', built: ['hawa-mahal'] },
    ],
  },
  {
    id: 'tomar-gwalior', name: 'Tomar of Gwalior', lane: 'north', start: 1394, end: 1523,
    capitals: [['Gwalior', 26.23, 78.17]],
    summary: 'Rajput rulers of Gwalior, patrons of music.',
    rulers: [
      { id: 'man-singh-tomar', name: 'Man Singh Tomar', start: 1486, end: 1516, note: 'Built the tiled Man Mandir palace on Gwalior fort; a patron of dhrupad music.', built: ['gwalior-fort'] },
    ],
  },
  {
    id: 'bundela', name: 'Bundela of Orchha', lane: 'north', start: 1501, end: 1948,
    capitals: [['Orchha', 25.35, 78.64, 1531, 1783], ['Tikamgarh', 24.74, 78.83, 1783, 1948]],
    summary: 'Rajput kings of Bundelkhand, which takes its name from them, who built the palace-city of Orchha on the Betwa.',
    rulers: [
      { id: 'rudra-pratap-bundela', name: 'Rudra Pratap Singh', start: 1501, end: 1531, note: 'Founded Orchha on the Betwa in 1531.' },
      { id: 'vir-singh-deo', name: 'Vir Singh Deo', start: 1605, end: 1627, note: 'Prince Salim’s ally, who had Akbar’s minister Abul Fazl killed in 1602; as Jahangir’s favourite he built the Jahangir Mahal at Orchha and the palace at Datia.', built: ['jahangir-mahal-orchha'] },
    ],
  },
  {
    id: 'katoch', name: 'Katoch of Kangra', lane: 'northwest', start: 1000, end: 1828, c: true,
    capitals: [['Kangra (Nagarkot)', 32.1, 76.27, 1000, 1620], ['Sujanpur Tira', 31.83, 76.5, 1758, 1828]],
    summary: 'Rulers of Trigarta, said to be the oldest royal house of the Punjab hills, whose fort at Kangra was fought over by Ghazni, Delhi, the Mughals, the Sikhs and the Gurkhas.',
    built: ['kangra-fort'],
    rulers: [
      { id: 'sansar-chand', name: 'Sansar Chand', start: 1775, end: 1823, note: 'Won back Kangra fort in 1786 and made his court the centre of Kangra painting; to drive off the Gurkhas in 1809 he had to give the fort to Ranjit Singh.' },
    ],
  },
  {
    id: 'namgyal', name: 'Namgyal of Ladakh', lane: 'northwest', start: 1460, end: 1842, c: true,
    capitals: [['Basgo', 34.22, 77.27, 1460, 1600], ['Leh', 34.16, 77.58, 1600, 1842]],
    summary: 'Buddhist kings of Ladakh on the trade road from Kashmir to Tibet, until the Dogras of Jammu took the kingdom in 1834–42.',
    rulers: [
      { id: 'sengge-namgyal', name: 'Sengge Namgyal', start: 1616, end: 1642, c: true, note: 'The lion king, who carried Ladakh into western Tibet; he built the palace at Leh and founded the monastery of Hemis.', built: ['leh-palace'] },
    ],
  },
  {
    id: 'ahom', name: 'Ahom', lane: 'east', start: 1228, end: 1826,
    capitals: [['Charaideo', 26.94, 94.83, 1228, 1540], ['Garhgaon', 26.95, 94.73, 1540, 1707], ['Rangpur', 26.98, 94.63, 1707, 1826]],
    summary: 'Kings of the Brahmaputra valley for six centuries, who beat back the Mughals.',
    rulers: [
      { id: 'sukaphaa', name: 'Sukaphaa', start: 1228, end: 1268, note: 'Led the Tai Ahom over the Patkai hills and founded the kingdom.' },
      { id: 'rudra-singha', name: 'Rudra Singha', start: 1696, end: 1714, note: 'The kingdom at its height.' },
      { id: 'pramatta-singha', name: 'Pramatta Singha', start: 1744, end: 1751, note: 'Built the Rang Ghar, the royal pavilion at Rangpur, for the games of Rongali Bihu.', built: ['rang-ghar'] },
      { id: 'rajeswar-singha', name: 'Rajeswar Singha', start: 1751, end: 1769, note: 'Rebuilt the palace at Rangpur in brick as the Talatal Ghar, and sent an army to help Bhagyachandra of Manipur against the Burmese.', built: ['talatal-ghar'] },
    ],
  },
  {
    id: 'koch', name: 'Koch', lane: 'east', start: 1515, end: 1949,
    capitals: [['Cooch Behar', 26.32, 89.45]],
    summary: 'Kings of Cooch Behar and lower Assam.',
    rulers: [
      { id: 'nara-narayan', name: 'Nara Narayan', start: 1540, end: 1587, note: 'His brother Chilarai rebuilt the Kamakhya temple in 1565.', built: ['kamakhya-temple'] },
      { id: 'nripendra-narayan', name: 'Nripendra Narayan', start: 1863, end: 1911, note: 'Built the palace at Cooch Behar in 1887.', built: ['cooch-behar-palace'] },
    ],
  },
  {
    id: 'manikya', name: 'Manikya of Tripura', lane: 'east', start: 1400, end: 1949, c: true,
    capitals: [['Udaipur (Rangamati)', 23.53, 91.48, 1400, 1760], ['Agartala', 23.84, 91.28, 1760, 1949]],
    summary: 'Kings of the hill state of Tripura for five and a half centuries, until it joined India in 1949.',
    rulers: [
      { id: 'bir-chandra-manikya', name: 'Bir Chandra Manikya', start: 1862, end: 1896, note: 'Poet, painter and photographer, and an early patron of the young Rabindranath Tagore.' },
      { id: 'radha-kishore-manikya', name: 'Radha Kishore Manikya', start: 1896, end: 1909, note: 'Built a new palace at Agartala after the earthquake of 1897; Tagore gave it the name Ujjayanta.', built: ['ujjayanta-palace'] },
    ],
  },
  {
    id: 'meitei', name: 'Ningthouja kings of Manipur', lane: 'east', start: 1100, end: 1949, c: true,
    capitals: [['Kangla (Imphal)', 24.81, 93.94]],
    summary: 'The Meitei royal house of the Manipur valley, whose chronicle begins in the 1st century; it ruled from Kangla until the British war of 1891, and as a princely state until 1949.',
    built: ['kangla-fort'],
    rulers: [
      { id: 'pamheiba', name: 'Pamheiba (Garib Niwaz)', start: 1709, end: 1748, note: 'Made Vaishnavism the faith of the court and raided Burma as far as the Irrawaddy.' },
      { id: 'bhagyachandra', name: 'Bhagyachandra', start: 1759, end: 1798, c: true, note: 'Won back his throne from the Burmese with Ahom help, and created the Ras Lila dance of Manipur.' },
    ],
  },
  {
    id: 'malla-bishnupur', name: 'Malla of Bishnupur', lane: 'east', start: 1586, end: 1806, c: true,
    capitals: [['Bishnupur', 23.07, 87.32]],
    summary: 'Kings of Mallabhum in western Bengal, whose line goes back by tradition to the 7th century; from Bir Hambir on, Vaishnava patrons who covered their capital with terracotta temples.',
    built: ['bishnupur-temples'],
    rulers: [
      { id: 'bir-hambir', name: 'Bir Hambir', start: 1586, end: 1621, c: true, note: 'Turned Vaishnava under the teacher Srinivasa Acharya and built the Rasmancha at Bishnupur in 1600.' },
      { id: 'raghunath-singha', name: 'Raghunath Singha I', start: 1626, end: 1656, c: true, note: 'Built the Shyam Rai temple (1643) and the Jor Bangla (1655) at Bishnupur.' },
    ],
  },
  // The five sultanates that followed the Bahmanis.
  {
    id: 'ahmadnagar', name: 'Nizam Shahi of Ahmadnagar', lane: 'deccan', start: 1490, end: 1636,
    capitals: [['Ahmadnagar', 19.09, 74.74]],
    summary: 'The first of the five sultanates that followed the Bahmanis; Chand Bibi defended it against Akbar, and Malik Ambar kept it alive against the Mughals until 1636.',
    rulers: [
      { id: 'malik-ambar', name: 'Malik Ambar (regent)', start: 1600, end: 1626, note: 'Ethiopian-born regent of Ahmadnagar who held the Mughals off for a generation.' },
    ],
  },
  {
    id: 'berar', name: 'Imad Shahi of Berar', lane: 'deccan', start: 1490, end: 1574,
    capitals: [['Ellichpur (Achalpur)', 21.26, 77.51]],
    summary: 'The smallest of the five sultanates, taken by Ahmadnagar in 1574.',
    rulers: [],
  },
  {
    id: 'bidar', name: 'Barid Shahi of Bidar', lane: 'deccan', start: 1492, end: 1619,
    capitals: [['Bidar', 17.91, 77.52]],
    summary: 'The Bahmani ministers who kept the old capital at Bidar until Bijapur took it in 1619.',
    rulers: [],
  },
  {
    id: 'bijapur', name: 'Adil Shahi of Bijapur', lane: 'deccan', start: 1490, end: 1686,
    capitals: [['Bijapur', 16.83, 75.71]],
    summary: 'The greatest of the five sultanates, builders of the Gol Gumbaz, until Aurangzeb took Bijapur in 1686.',
    rulers: [
      { id: 'ibrahim-adil-shah-ii', name: 'Ibrahim Adil Shah II', start: 1580, end: 1627, note: 'Sultan of Bijapur, a musician and the author of the songs of the Kitab-i-Nauras; his tomb is the Ibrahim Rauza.', built: ['ibrahim-rauza'] },
      { id: 'muhammad-adil-shah', name: 'Muhammad Adil Shah', start: 1627, end: 1656, note: 'Sultan of Bijapur, whose tomb is the Gol Gumbaz.', built: ['gol-gumbaz'] },
    ],
  },
  {
    id: 'golconda', name: 'Qutb Shahi of Golconda', lane: 'deccan', start: 1518, end: 1687,
    capitals: [['Golconda', 17.38, 78.4, 1518, 1591], ['Hyderabad', 17.36, 78.47, 1591, 1687]],
    summary: 'Sultans of the Telugu country and its diamond mines, founders of Hyderabad, until Aurangzeb took Golconda in 1687.',
    built: ['golconda-fort', 'qutb-shahi-tombs', 'mecca-masjid-hyderabad'],
    rulers: [
      { id: 'muhammad-quli-qutb-shah', name: 'Muhammad Quli Qutb Shah', start: 1580, end: 1612, note: 'Sultan of Golconda; founded Hyderabad and built the Charminar.', built: ['charminar'] },
    ],
  },
  {
    id: 'keladi', name: 'Keladi Nayaka', lane: 'south', start: 1499, end: 1763,
    capitals: [['Ikkeri', 14.15, 75.03, 1560, 1640], ['Bidanur', 13.85, 75.04, 1640, 1763]],
    summary: 'Rulers of the Kanara coast after Vijayanagara.',
    rulers: [
      { id: 'shivappa-nayaka', name: 'Shivappa Nayaka', start: 1645, end: 1660, note: 'Built the fort at Bekal and reformed the land revenue.', built: ['bekal-fort'] },
    ],
  },
  {
    id: 'madurai-nayak', name: 'Nayaks of Madurai', lane: 'south', start: 1529, end: 1736,
    capitals: [['Madurai', 9.92, 78.12]],
    summary: 'Vijayanagara’s governors who became kings of the Tamil south and rebuilt its great temples.',
    rulers: [
      { id: 'thirumalai-nayak', name: 'Thirumalai Nayak', start: 1623, end: 1659, note: 'Builder of the Thirumalai Nayak palace and of much of the Meenakshi temple.', built: ['meenakshi-temple'] },
    ],
  },
  // ---------- Mughals and their successors ----------
  {
    id: 'mughal', name: 'Mughal', lane: 'north', start: 1526, end: 1857,
    capitals: [['Agra', 27.18, 78.01, 1526, 1571], ['Fatehpur Sikri', 27.09, 77.66, 1571, 1585], ['Lahore', 31.55, 74.34, 1585, 1598], ['Agra', 27.18, 78.01, 1598, 1648], ['Delhi (Shahjahanabad)', 28.66, 77.24, 1648, 1857]],
    summary: 'The empire that ruled most of the subcontinent in the 17th century, and its finest builders.',
    built: ['sheikh-chilli-tomb', 'gurudwara-bangla-sahib'],
    rulers: [
      { id: 'babur', name: 'Babur', start: 1526, end: 1530, note: 'Won at Panipat and Khanwa with guns and cavalry; wrote his memoirs, the Baburnama.' },
      { id: 'humayun', name: 'Humayun', start: 1530, end: 1556, note: 'Lost the empire to Sher Shah in 1540 and won it back in 1555.' },
      { id: 'akbar', name: 'Akbar', start: 1556, end: 1605, note: 'Built the empire province by province, allied with the Rajputs and held debates of all faiths at Fatehpur Sikri.', built: ['humayuns-tomb', 'agra-fort', 'panch-mahal', 'buland-darwaza'] },
      { id: 'jahangir', name: 'Jahangir', start: 1605, end: 1627, note: 'Patron of painting; completed Akbar’s tomb. His empress Nur Jahan built Itmad-ud-Daulah’s tomb.', built: ['akbars-tomb', 'itmad-ud-daulah'] },
      { id: 'shah-jahan', name: 'Shah Jahan', start: 1628, end: 1658, note: 'Built the Taj Mahal, the Red Fort and the Jama Masjid of his new Delhi.', built: ['taj-mahal', 'red-fort', 'jama-masjid'] },
      { id: 'aurangzeb', name: 'Aurangzeb', start: 1658, end: 1707, note: 'Carried the empire to its widest, taking Bijapur and Golconda, while wars with the Marathas wore it down.', built: ['bibi-ka-maqbara'] },
      { id: 'bahadur-shah-ii', name: 'Bahadur Shah II', start: 1837, end: 1857, note: 'The last emperor, a poet; exiled to Rangoon after the revolt of 1857.' },
    ],
  },
  {
    id: 'sur', name: 'Sur', lane: 'north', start: 1540, end: 1556,
    capitals: [['Delhi', 28.61, 77.21]],
    summary: 'Afghan rulers who drove Humayun out for fifteen years.',
    rulers: [
      { id: 'sher-shah-suri', name: 'Sher Shah Suri', start: 1540, end: 1545, note: 'Built the Grand Trunk Road, struck the silver rupiya and reformed the land revenue; rebuilt Humayun’s Dinpanah as the Purana Qila.', built: ['purana-qila', 'sher-shah-suri-tomb'] },
    ],
  },
  {
    id: 'maratha', name: 'Maratha', lane: 'deccan', start: 1674, end: 1818,
    capitals: [['Raigad', 18.23, 73.44, 1674, 1689], ['Satara', 17.68, 74.0, 1708, 1749], ['Pune', 18.52, 73.86, 1749, 1818]],
    summary: 'The kingdom Shivaji founded, which became a confederacy ruling much of India in the 18th century.',
    rulers: [
      { id: 'shivaji', name: 'Shivaji', start: 1674, end: 1680, note: 'Built a kingdom of hill forts against Bijapur and the Mughals; crowned at Raigad in 1674.' },
      { id: 'bajirao-i', name: 'Bajirao I (Peshwa)', start: 1720, end: 1740, note: 'Carried Maratha power north to Malwa and the gates of Delhi; built the Shaniwar Wada at Pune.', built: ['shaniwar-wada'] },
      { id: 'balaji-bajirao', name: 'Balaji Bajirao (Peshwa)', start: 1740, end: 1761, note: 'Ruled from Pune; his army was routed at the third battle of Panipat.', built: ['trimbakeshwar-temple'] },
    ],
  },
  {
    id: 'awadh', name: 'Nawabs of Awadh', lane: 'north', start: 1722, end: 1856,
    capitals: [['Faizabad', 26.78, 82.14, 1722, 1775], ['Lucknow', 26.85, 80.95, 1775, 1856]],
    summary: 'Governors of Awadh who became rulers in their own right, patrons of Lucknow’s architecture and culture.',
    built: ['la-martiniere-lucknow'],
    rulers: [
      { id: 'shuja-ud-daula', name: 'Shuja-ud-Daula', start: 1754, end: 1775, note: 'Built his father Safdarjung’s tomb in Delhi; beaten by the Company at Buxar.', built: ['safdarjung-tomb'] },
      { id: 'asaf-ud-daula', name: 'Asaf-ud-Daula', start: 1775, end: 1797, note: 'Moved the capital to Lucknow and built the Bara Imambara during the famine of 1784.', built: ['bara-imambara', 'rumi-darwaza'] },
      { id: 'muhammad-ali-shah', name: 'Muhammad Ali Shah', start: 1837, end: 1842, note: 'Built the Chota Imambara.', built: ['chota-imambara'] },
    ],
  },
  {
    id: 'nizam', name: 'Nizams of Hyderabad', lane: 'deccan', start: 1724, end: 1948,
    capitals: [['Aurangabad', 19.88, 75.34, 1724, 1763], ['Hyderabad', 17.36, 78.47, 1763, 1948]],
    summary: 'The Mughal governors of the Deccan who founded the largest princely state.',
    built: ['falaknuma-palace', 'telangana-assembly'],
    rulers: [
      { id: 'asaf-jah-i', name: 'Asaf Jah I', start: 1724, end: 1748, note: 'Founder of the dynasty.' },
      { id: 'mir-osman-ali-khan', name: 'Mir Osman Ali Khan', start: 1911, end: 1948, note: 'The last Nizam, in his time one of the richest men in the world; built the High Court on the Musi.', built: ['telangana-high-court'] },
    ],
  },
  {
    id: 'mysore', name: 'Mysore', lane: 'south', start: 1399, end: 1950,
    capitals: [['Mysore', 12.31, 76.65, 1399, 1610], ['Srirangapatna', 12.42, 76.68, 1610, 1799], ['Mysore', 12.31, 76.65, 1799, 1950]],
    summary: 'The Wadiyar kingdom, ruled for a time by Haidar Ali and Tipu Sultan.',
    built: ['iisc-bangalore'],
    rulers: [
      { id: 'haidar-ali', name: 'Haidar Ali', start: 1761, end: 1782, note: 'Soldier who took power in Mysore and fought the Company twice.' },
      { id: 'tipu-sultan', name: 'Tipu Sultan', start: 1782, end: 1799, note: 'The Tiger of Mysore; built his parents’ tomb and died defending Srirangapatna.', built: ['tipu-sultan-gumbaz'] },
      { id: 'krishnaraja-wadiyar-iv', name: 'Krishnaraja Wadiyar IV', start: 1902, end: 1940, note: 'Under him the new Mysore Palace was completed and the state modernised.', built: ['mysore-palace'] },
    ],
  },
  {
    id: 'travancore', name: 'Travancore', lane: 'south', start: 1729, end: 1949,
    capitals: [['Padmanabhapuram', 8.25, 77.33, 1729, 1795], ['Thiruvananthapuram', 8.52, 76.94, 1795, 1949]],
    summary: 'The kingdom of southern Kerala, dedicated by its founder to Padmanabha.',
    rulers: [
      { id: 'marthanda-varma', name: 'Marthanda Varma', start: 1729, end: 1758, note: 'Beat the Dutch at Colachel in 1741 and rebuilt the Padmanabhaswamy temple.', built: ['padmanabhaswamy-temple'] },
    ],
  },
  {
    id: 'gaekwad', name: 'Gaekwads of Baroda', lane: 'west', start: 1721, end: 1951,
    capitals: [['Baroda', 22.31, 73.18]],
    summary: 'Maratha rulers of Baroda in Gujarat.',
    rulers: [
      { id: 'sayajirao-iii', name: 'Sayajirao Gaekwad III', start: 1875, end: 1939, note: 'Reforming ruler who built the Laxmi Vilas Palace.', built: ['laxmi-vilas-palace'] },
    ],
  },
  {
    id: 'bengal-nawabs', name: 'Nawabs of Bengal', lane: 'east', start: 1717, end: 1880,
    capitals: [['Murshidabad', 24.18, 88.27]],
    summary: 'Mughal governors who ruled Bengal, Bihar and Orissa as their own until Plassey, and after it were Nawabs Nazim under the Company.',
    rulers: [
      { id: 'murshid-quli-khan', name: 'Murshid Quli Khan', start: 1717, end: 1727, note: 'Aurangzeb’s revenue minister in Bengal, who moved its government to the town he named Murshidabad and became its first Nawab.' },
      { id: 'alivardi-khan', name: 'Alivardi Khan', start: 1740, end: 1756, note: 'Seized Bengal in 1740 and spent his reign fighting off the Maratha raids.' },
      { id: 'siraj-ud-daula', name: 'Siraj-ud-Daula', start: 1756, end: 1757, note: 'Took Calcutta from the Company in 1756 and lost Bengal to Clive at Plassey the next year.' },
      { id: 'humayun-jah', name: 'Humayun Jah', start: 1824, end: 1838, note: 'Nawab Nazim under the Company, for whom the Hazarduari palace was built.', built: ['hazarduari-palace'] },
    ],
  },
  {
    id: 'scindia', name: 'Scindia of Gwalior', lane: 'north', start: 1731, end: 1948,
    capitals: [['Ujjain', 23.18, 75.78, 1731, 1810], ['Gwalior (Lashkar)', 26.2, 78.15, 1810, 1948]],
    summary: 'A Maratha house that rose under the Peshwas to rule Malwa and the north, from Ujjain and then Gwalior.',
    rulers: [
      { id: 'ranoji-scindia', name: 'Ranoji Scindia', start: 1731, end: 1745, note: 'A commander of Bajirao I who founded the house at Ujjain, where the Mahakaleshwar temple was rebuilt in his time, in 1734.', built: ['mahakaleshwar-temple'] },
      { id: 'mahadji-scindia', name: 'Mahadji Scindia', start: 1768, end: 1794, note: 'Brought the emperor Shah Alam II back to Delhi in 1772 and later ruled in his name as regent of the empire.' },
    ],
  },
  {
    id: 'bhopal', name: 'Nawabs and Begums of Bhopal', lane: 'west', start: 1707, end: 1949,
    capitals: [['Bhopal', 23.26, 77.4]],
    summary: 'The Muslim state of Malwa founded by an Afghan soldier of the Mughals, ruled for more than a century by four women in turn.',
    rulers: [
      { id: 'dost-mohammad-khan', name: 'Dost Mohammad Khan', start: 1707, end: 1728, note: 'An Afghan officer of Aurangzeb’s army who carved out the state and founded the city of Bhopal.' },
      { id: 'qudsia-begum', name: 'Qudsia Begum', start: 1819, end: 1837, note: 'The first of the four begums, who ruled for her daughter.' },
      { id: 'shah-jahan-begum', name: 'Shah Jahan Begum', start: 1868, end: 1901, note: 'Built new quarters of Bhopal and began the Taj-ul-Masajid, which stood unfinished for a century.', built: ['taj-ul-masajid'] },
    ],
  },
  {
    id: 'sikh-empire', name: 'Sikh Empire', lane: 'northwest', start: 1799, end: 1849,
    capitals: [['Lahore', 31.55, 74.34]],
    summary: 'The kingdom of the Punjab under Ranjit Singh and his heirs.',
    rulers: [
      { id: 'ranjit-singh', name: 'Ranjit Singh', start: 1801, end: 1839, note: 'United the Punjab, took Multan, Kashmir and Peshawar, gilded the Harmandir Sahib and raised the shrine at Nanded.', built: ['takht-sri-hazur-sahib'] },
    ],
  },
  // ---------- more kingdoms, whose rulers come from the BharatRajya list of kings (js/atlas/ruler-lists.js) ----------
  {
    id: 'kadamba', name: 'Kadamba of Banavasi', lane: 'deccan', start: 345, end: 550, c: true,
    capitals: [['Banavasi', 14.53, 75.02]],
    summary: 'The first kingdom of the Kannada country, founded by the Brahmin Mayurasharman, until the Chalukyas of Badami took its lands.',
    rulers: [],
  },
  {
    id: 'aulikara', name: 'Aulikara of Dasapura', lane: 'west', start: 437, end: 545, c: true,
    capitals: [['Dasapura (Mandsaur)', 24.07, 75.07]],
    summary: 'Kings of Mandsaur in Malwa; Yashodharman defeated the Huna king Mihirakula and raised victory pillars at Sondani.',
    rulers: [],
  },
  {
    id: 'alchon', name: 'Alchon Huns', lane: 'northwest', start: 460, end: 560, c: true,
    capitals: [['Sakala (Sialkot)', 32.49, 74.53]],
    summary: 'Huna invaders from Bactria whose kings Toramana and Mihirakula broke the Gupta empire in the north-west, until Yashodharman of Mandsaur drove them back.',
    rulers: [],
  },
  {
    id: 'maitraka', name: 'Maitraka of Valabhi', lane: 'west', start: 470, end: 776, c: true,
    capitals: [['Valabhi', 21.89, 71.88]],
    summary: 'Kings of Saurashtra for three centuries, whose capital Valabhi was a great centre of Buddhist and Jain learning until the Arabs sacked it.',
    rulers: [],
  },
  {
    id: 'later-gupta', name: 'Later Guptas of Magadha', lane: 'north', start: 490, end: 750, c: true,
    capitals: [['Magadha (Pataliputra)', 25.61, 85.14]],
    summary: 'A line of Gupta kings in Magadha and Malwa, not known to be of the imperial house, who fought the Maukharis and later served and outlived Harsha.',
    rulers: [],
  },
  {
    id: 'vishnukundin', name: 'Vishnukundin', lane: 'deccan', start: 500, end: 631, c: true,
    capitals: [['Indrapalanagara', 17.27, 79.07]],
    summary: 'Kings of the Krishna–Godavari country between the Satavahanas and the Eastern Chalukyas, to whom the cave temples of Undavalli are given.',
    rulers: [],
  },
  {
    id: 'maukhari', name: 'Maukhari', lane: 'north', start: 500, end: 606, c: true,
    capitals: [['Kannauj', 27.05, 79.92]],
    summary: 'Kings of Kannauj after the Guptas; the murder of the last, Grahavarman, Harsha’s brother-in-law, brought Kannauj to Harsha.',
    rulers: [],
  },
  {
    id: 'kamarupa', name: 'Kamarupa', lane: 'east', start: 350, end: 1256, c: true,
    capitals: [['Pragjyotishpura (Guwahati)', 26.14, 91.74, 350, 650], ['Haruppeshwara (Tezpur)', 26.63, 92.8, 650, 900], ['Durjaya (Guwahati)', 26.19, 91.69, 900, 1256]],
    summary: 'The kingdom of Assam under three houses, the Varmans, the Mlechchhas and the Palas; Bhaskaravarman, Harsha’s ally, received Xuanzang.',
    rulers: [],
  },
  {
    id: 'pandya', name: 'Pandya', lane: 'south', start: 590, end: 1650, c: true,
    capitals: [['Madurai', 9.92, 78.12, 590, 1335], ['Tenkasi', 8.96, 77.3, 1335, 1650]],
    summary: 'The ancient kings of Madurai, rivals of the Pallavas and the Cholas and the strongest power of the south in the 13th century, when Marco Polo came; a later line ruled at Tenkasi.',
    built: ['ramanathaswamy-temple'],
    rulers: [],
  },
  {
    id: 'gauda', name: 'Gauda (Shashanka)', lane: 'east', start: 600, end: 637, c: true,
    capitals: [['Karnasuvarna', 24.03, 88.18]],
    summary: 'Shashanka’s kingdom in Bengal; he killed Harsha’s brother Rajyavardhana and held out against Harsha.',
    rulers: [],
  },
  {
    id: 'eastern-chalukya', name: 'Eastern Chalukya of Vengi', lane: 'deccan', start: 624, end: 1076,
    capitals: [['Vengi', 16.79, 81.13, 624, 1020], ['Rajahmundry', 17.0, 81.78, 1020, 1076]],
    summary: 'A branch of the Badami Chalukyas that ruled the Krishna–Godavari delta for four centuries, then joined the Chola house; Nannaya began the Telugu Mahabharata at Rajaraja Narendra’s court.',
    rulers: [],
  },
  {
    id: 'sindh-chach', name: 'Brahmin dynasty of Sindh', lane: 'northwest', start: 632, end: 724, c: true,
    capitals: [['Aror', 27.66, 68.99]],
    summary: 'The house of Chach, which ruled Sindh from Aror until Raja Dahir fell to Muhammad bin Qasim’s Arab army in 712.',
    rulers: [],
  },
  {
    id: 'guhila', name: 'Guhila of Mewar', lane: 'west', start: 566, end: 1303, c: true,
    capitals: [['Nagda', 24.67, 73.73, 566, 1226], ['Chittor', 24.89, 74.65, 1226, 1303]],
    summary: 'The house of Bappa Rawal that ruled Mewar until Alauddin Khalji took Chittor in 1303; its Sisodia branch won Mewar back.',
    rulers: [],
  },
  {
    id: 'tomara-delhi', name: 'Tomara of Delhi', lane: 'north', start: 736, end: 1152, c: true,
    capitals: [['Dhillika (Lal Kot)', 28.52, 77.18]],
    summary: 'Rajput kings held by tradition to have founded Dhillika, the first city of Delhi; Anangapala II built Lal Kot, and the Chauhans took the city from them.',
    rulers: [],
  },
  {
    id: 'bhauma-kara', name: 'Bhauma-Kara', lane: 'east', start: 736, end: 950, c: true,
    capitals: [['Guheshvarapataka (Jajpur)', 20.85, 86.33]],
    summary: 'Kings and queens of coastal Odisha, patrons of Buddhism at first; six queens ruled in turn in the 9th and 10th centuries.',
    rulers: [],
  },
  {
    id: 'hindu-shahi', name: 'Hindu Shahi', lane: 'northwest', start: 822, end: 1026, c: true,
    capitals: [['Udabhanda (Hund)', 34.01, 72.43]],
    summary: 'Kings of Kabul and Gandhara who held the north-west until Mahmud of Ghazni; Jayapala and Anandapala fought him in the Punjab.',
    rulers: [],
  },
  {
    id: 'kalachuri-tripuri', name: 'Kalachuri of Tripuri', lane: 'north', start: 841, end: 1211, c: true,
    capitals: [['Tripuri', 23.13, 79.87]],
    summary: 'The Chedi kings of the upper Narmada, who under Gangeyadeva and Lakshmikarna were for a time the greatest power of the north.',
    rulers: [],
  },
  {
    id: 'chera-perumal', name: 'Chera Perumals of Mahodayapuram', lane: 'south', start: 844, end: 1122, c: true,
    capitals: [['Mahodayapuram (Kodungallur)', 10.22, 76.2]],
    summary: 'The kings of Kerala at the port of Kodungallur, whose copper plates record grants to Jewish and Christian traders.',
    rulers: [],
  },
  {
    id: 'utpala', name: 'Utpala of Kashmir', lane: 'northwest', start: 855, end: 939, c: true,
    capitals: [['Avantipura', 33.92, 75.01]],
    summary: 'Kings of Kashmir after the Karkotas; Avantivarman’s minister Suyya tamed the floods of the Jhelum.',
    rulers: [],
  },
  {
    id: 'chudasama', name: 'Chudasama of Junagadh', lane: 'west', start: 875, end: 1472, c: true,
    capitals: [['Junagadh', 21.52, 70.46]],
    summary: 'Kings of Saurashtra for six centuries, first at Vanthali and then in Junagadh’s fort of Uparkot, until Mahmud Begada took it in 1472.',
    rulers: [],
  },
  {
    id: 'lohara', name: 'Lohara of Kashmir', lane: 'northwest', start: 1003, end: 1171, c: true,
    capitals: [['Srinagar', 34.08, 74.8]],
    summary: 'The house of Queen Didda’s family, under which Kalhana wrote the Rajatarangini, the chronicle of the kings of Kashmir.',
    rulers: [],
  },
  {
    id: 'sena', name: 'Sena', lane: 'east', start: 1070, end: 1230, c: true,
    capitals: [['Nabadwip', 23.41, 88.37, 1096, 1204], ['Vikrampur', 23.55, 90.4, 1204, 1230]],
    summary: 'Kings who followed the Palas in Bengal; Lakshmana Sena fled Nabadwip before Bakhtiyar Khalji in 1204, and his sons held on in the east.',
    rulers: [],
  },
  {
    id: 'gahadavala', name: 'Gahadavala', lane: 'north', start: 1089, end: 1194,
    capitals: [['Kannauj', 27.05, 79.92], ['Varanasi', 25.32, 83.0]],
    summary: 'Kings of Kannauj and Varanasi; the last, Jayachandra (Jaichand), fell to Muhammad of Ghor at Chandawar in 1194.',
    rulers: [],
  },
  {
    id: 'chutia', name: 'Chutia of Sadiya', lane: 'east', start: 1187, end: 1524,
    capitals: [['Sadiya', 27.83, 95.67]],
    summary: 'Kings of the upper Brahmaputra, east of the Ahom, until the Ahom took Sadiya in 1523–24.',
    rulers: [],
  },
  {
    id: 'ranthambhor', name: 'Chauhan of Ranthambhor', lane: 'west', start: 1194, end: 1301,
    capitals: [['Ranthambhor', 26.02, 76.46]],
    summary: 'Prithviraj Chauhan’s descendants, who held the fort of Ranthambhor until Hammiradeva fell to Alauddin Khalji in 1301.',
    rulers: [],
  },
  {
    id: 'vaghela', name: 'Vaghela', lane: 'west', start: 1244, end: 1304,
    capitals: [['Anahilavada (Patan)', 23.85, 72.12]],
    summary: 'The last Hindu kings of Gujarat, cousins of the Chaulukyas; Karna Vaghela lost Gujarat to Alauddin Khalji’s armies in 1299–1304.',
    rulers: [],
  },
  {
    id: 'reddy', name: 'Reddy of Kondavidu', lane: 'deccan', start: 1325, end: 1448,
    capitals: [['Addanki', 15.81, 79.97, 1325, 1353], ['Kondavidu', 16.26, 80.26, 1353, 1424], ['Rajahmundry', 17.0, 81.78, 1395, 1448]],
    summary: 'Telugu chiefs who threw off the Delhi Sultanate after the Kakatiyas fell and ruled coastal Andhra, patrons of Telugu poetry.',
    rulers: [],
  },
  {
    id: 'kashmir-sultanate', name: 'Sultanate of Kashmir', lane: 'northwest', start: 1339, end: 1589,
    capitals: [['Srinagar', 34.08, 74.8]],
    summary: 'The Shah Mir and then the Chak sultans of Kashmir, among them Zain-ul-Abidin, the Budshah, until Akbar annexed the valley.',
    rulers: [],
  },
  {
    id: 'khandesh', name: 'Faruqi of Khandesh', lane: 'deccan', start: 1388, end: 1601,
    capitals: [['Thalner', 21.26, 74.97, 1388, 1400], ['Burhanpur', 21.31, 76.23, 1400, 1601]],
    summary: 'Sultans of the Tapti valley, whose fortress of Asirgarh fell to Akbar in 1601.',
    rulers: [],
  },
  {
    id: 'jaunpur', name: 'Sharqi of Jaunpur', lane: 'north', start: 1394, end: 1479,
    capitals: [['Jaunpur', 25.75, 82.69]],
    summary: 'Sultans of the eastern Ganga plain after Timur’s raid, builders of Jaunpur’s great mosques, until Bahlul Lodi took the city.',
    rulers: [],
  },
  {
    id: 'gajapati', name: 'Gajapati (Suryavamshi)', lane: 'east', start: 1434, end: 1541,
    capitals: [['Cuttack', 20.46, 85.88]],
    summary: 'Kings of Odisha after the Eastern Gangas; Kapilendra Deva ruled from the Ganga to the Kaveri, and Prataparudra Deva was Chaitanya’s disciple.',
    rulers: [],
  },
  {
    id: 'kumaon-chand', name: 'Chand of Kumaon', lane: 'north', start: 1437, end: 1790, c: true,
    capitals: [['Champawat', 29.34, 80.09, 1437, 1563], ['Almora', 29.6, 79.66, 1563, 1790]],
    summary: 'Kings of Kumaon, who moved their capital from Champawat to Almora, until the Gurkhas took it in 1790.',
    rulers: [],
  },
  {
    id: 'bikaner', name: 'Rathore of Bikaner', lane: 'west', start: 1465, end: 1950,
    capitals: [['Bikaner', 28.02, 73.31]],
    summary: 'A branch of the Rathores founded in the Thar by Rao Bika, son of Rao Jodha; Ganga Singh brought it the Ganga Canal.',
    rulers: [],
  },
  {
    id: 'garha', name: 'Gond kings of Garha', lane: 'north', start: 1480, end: 1564, c: true,
    capitals: [['Garha', 23.13, 79.9]],
    summary: 'The Gond kingdom of Garha-Katanga on the upper Narmada; Rani Durgavati died fighting Akbar’s army in 1564.',
    rulers: [],
  },
  {
    id: 'garhwal', name: 'Panwar of Garhwal', lane: 'north', start: 1500, end: 1804, c: true,
    capitals: [['Srinagar (Garhwal)', 30.22, 78.78]],
    summary: 'Kings who united the fifty-two chiefdoms of Garhwal and ruled from Srinagar on the Alaknanda until the Gurkhas took it in 1804.',
    rulers: [],
  },
  {
    id: 'kachari', name: 'Dimasa Kachari', lane: 'east', start: 1500, end: 1832, c: true,
    capitals: [['Khaspur', 24.85, 92.85]],
    summary: 'The Dimasa kingdom, driven by the Ahom from Dimapur to Maibong and then to Khaspur in the Barak valley, until the British annexed Cachar in 1832.',
    rulers: [],
  },
  {
    id: 'thanjavur-nayak', name: 'Nayaks of Thanjavur', lane: 'south', start: 1532, end: 1673,
    capitals: [['Thanjavur', 10.79, 79.14]],
    summary: 'Vijayanagara’s governors of the Kaveri delta, patrons of Carnatic music, until Madurai took Thanjavur in 1673.',
    rulers: [],
  },
  {
    id: 'sikkim', name: 'Namgyal of Sikkim', lane: 'east', start: 1642, end: 1975,
    capitals: [['Yuksom', 27.37, 88.22, 1642, 1670], ['Rabdentse', 27.29, 88.27, 1670, 1793], ['Tumlong', 27.4, 88.58, 1793, 1894], ['Gangtok', 27.33, 88.61, 1894, 1975]],
    summary: 'The Chogyals of Sikkim, consecrated at Yuksom in 1642, under British and then Indian protection until Sikkim became India’s twenty-second state in 1975.',
    built: ['rumtek-monastery'],
    rulers: [],
  },
  {
    id: 'thanjavur-maratha', name: 'Bhonsle of Thanjavur', lane: 'south', start: 1674, end: 1855,
    capitals: [['Thanjavur', 10.79, 79.14]],
    summary: 'The Maratha kings of the Kaveri delta, founded by Shivaji’s half-brother Ekoji; Serfoji II built up the Saraswati Mahal library.',
    rulers: [],
  },
  {
    id: 'bharatpur', name: 'Jat kings of Bharatpur', lane: 'west', start: 1683, end: 1947, c: true,
    capitals: [['Bharatpur', 27.22, 77.49, 1733, 1947]],
    summary: 'Jat chiefs who rose against the Mughals near Agra; Suraj Mal took Agra in 1761, and Bharatpur’s mud fort held off the British in 1805.',
    rulers: [],
  },
  {
    id: 'kolhapur', name: 'Bhonsle of Kolhapur', lane: 'deccan', start: 1710, end: 1949,
    capitals: [['Panhala', 16.81, 74.11, 1710, 1788], ['Kolhapur', 16.7, 74.24, 1788, 1949]],
    summary: 'The line of Shivaji’s younger son Rajaram, set up by Tarabai; Shahu Maharaj reserved posts for the backward classes in 1902.',
    rulers: [],
  },
  {
    id: 'arcot', name: 'Nawabs of the Carnatic', lane: 'south', start: 1710, end: 1855,
    capitals: [['Arcot', 12.9, 79.32, 1710, 1768], ['Madras (Chepauk)', 13.06, 80.28, 1768, 1855]],
    summary: 'The Mughal governors of the Carnatic at Arcot; the British and the French fought over their throne, and the Company took their lands in 1801.',
    rulers: [],
  },
  {
    id: 'patiala', name: 'Phulkian of Patiala', lane: 'northwest', start: 1714, end: 1948, c: true,
    capitals: [['Patiala', 30.34, 76.39, 1763, 1948]],
    summary: 'Sikh chiefs who became the largest of the Punjab’s princely states; Ala Singh founded Patiala in 1763.',
    rulers: [],
  },
  {
    id: 'holkar', name: 'Holkar of Indore', lane: 'west', start: 1731, end: 1948,
    capitals: [['Indore', 22.72, 75.86, 1731, 1767], ['Maheshwar', 22.18, 75.59, 1767, 1818], ['Indore', 22.72, 75.86, 1818, 1948]],
    summary: 'A Maratha house that rose under the Peshwas to rule Malwa from Indore and, under Ahilyabai, from Maheshwar.',
    rulers: [
      { id: 'ahilyabai-holkar', name: 'Ahilyabai Holkar', start: 1767, end: 1795, note: 'Queen of Indore who rebuilt temples across India, among them Kashi Vishwanath and Grishneshwar.', built: ['kashi-vishwanath-temple', 'grishneshwar-temple'] },
    ],
  },
  {
    id: 'bhonsle-nagpur', name: 'Bhonsle of Nagpur', lane: 'deccan', start: 1739, end: 1853,
    capitals: [['Nagpur', 21.15, 79.09]],
    summary: 'A Maratha house that ruled Berar and Gondwana from Nagpur and raided Bengal and Orissa, until Dalhousie annexed Nagpur in 1853.',
    rulers: [],
  },
  {
    id: 'durrani', name: 'Durrani', lane: 'northwest', start: 1747, end: 1823,
    capitals: [['Kandahar', 31.61, 65.71, 1747, 1776], ['Kabul', 34.53, 69.17, 1776, 1823]],
    summary: 'The Afghan empire of Ahmad Shah Durrani, who invaded India again and again and crushed the Marathas at Panipat in 1761.',
    rulers: [],
  },
  {
    id: 'jhansi', name: 'Newalkar of Jhansi', lane: 'north', start: 1769, end: 1858,
    capitals: [['Jhansi', 25.45, 78.57]],
    summary: 'Maratha governors of Jhansi who became its rajas; the Company annexed it in 1854, and Rani Lakshmibai died fighting the British in 1858.',
    rulers: [],
  },
  {
    id: 'talpur', name: 'Talpur Mirs of Sindh', lane: 'northwest', start: 1783, end: 1843,
    capitals: [['Hyderabad (Sindh)', 25.39, 68.37]],
    summary: 'Baloch chiefs who ruled Sindh from Hyderabad until Charles Napier conquered it at Miani in 1843.',
    rulers: [],
  },
  {
    id: 'dogra', name: 'Dogra of Jammu and Kashmir', lane: 'northwest', start: 1846, end: 1952,
    capitals: [['Jammu', 32.73, 74.86], ['Srinagar', 34.08, 74.8]],
    summary: 'Gulab Singh, Ranjit Singh’s governor of Jammu, bought Kashmir from the Company by the Treaty of Amritsar in 1846; Hari Singh acceded to India in 1947.',
    rulers: [],
  },
  // ---------- the European powers ----------
  {
    id: 'portuguese-india', name: 'Portuguese India', lane: 'deccan', start: 1505, end: 1961,
    capitals: [['Cochin', 9.97, 76.24, 1505, 1530], ['Goa', 15.5, 73.91, 1530, 1843], ['Panaji (Nova Goa)', 15.49, 73.83, 1843, 1961]],
    summary: 'The Estado da Índia, the first European power in India and the last to leave: Goa was Portuguese for 451 years, with Daman and Diu.',
    built: ['st-francis-church-kochi', 'mattancherry-palace', 'moti-daman-fort', 'basilica-of-bom-jesus', 'fort-aguada', 'se-cathedral', 'immaculate-conception-panaji'],
    rulers: [
      { id: 'francisco-de-almeida', name: 'Francisco de Almeida', start: 1505, end: 1509, note: 'The first viceroy; broke the fleets of the Mamluks and of Gujarat off Diu in 1509.' },
      { id: 'afonso-de-albuquerque', name: 'Afonso de Albuquerque', start: 1509, end: 1515, note: 'Took Goa from Bijapur in 1510, and Malacca and Hormuz, to command the sea routes of the Indian Ocean.' },
      { id: 'vassalo-e-silva', name: 'Manuel António Vassalo e Silva', start: 1958, end: 1961, note: 'The last governor-general, who surrendered Goa to the Indian army in December 1961.' },
    ],
  },
  {
    id: 'french-india', name: 'French India', lane: 'south', start: 1674, end: 1954,
    capitals: [['Pondicherry', 11.93, 79.83]],
    summary: 'The French company’s and then France’s towns on the coasts: Pondicherry, Karaikal, Mahé, Yanam and Chandernagore, handed to India in 1950 and 1954.',
    built: ['aayi-mandapam', 'puducherry-assembly'],
    rulers: [
      { id: 'francois-martin', name: 'François Martin', start: 1674, end: 1706, note: 'Founded Pondicherry in 1674; the Dutch took it in 1693 and handed it back in 1699.' },
      { id: 'dupleix', name: 'Joseph-François Dupleix', start: 1742, end: 1754, note: 'Made the French a power in the Carnatic and the Deccan by setting his own candidates on their thrones, until he was recalled.' },
    ],
  },
  // ---------- the British ----------
  {
    id: 'east-india-company', name: 'East India Company', lane: 'east', start: 1757, end: 1858,
    capitals: [['Calcutta', 22.57, 88.36]],
    summary: 'The trading company that became a ruling power, from Plassey to the revolt of 1857.',
    built: ['writers-building', 'asiatic-society-town-hall', 'iit-roorkee', 'fort-st-george', 'shaheed-minar', 'wadiaji-atash-behram', 'st-pauls-cathedral-kolkata', 'dakshineswar-kali-temple', 'christ-church-shimla'],
    rulers: [
      { id: 'warren-hastings', name: 'Warren Hastings', start: 1773, end: 1785, note: 'The first Governor-General.' },
      { id: 'wellesley', name: 'Lord Wellesley', start: 1798, end: 1805, note: 'Destroyed Tipu, bound the princes by subsidiary alliances and broke the Marathas; built Government House in Calcutta.', built: ['raj-bhavan-kolkata'] },
      { id: 'dalhousie', name: 'Lord Dalhousie', start: 1848, end: 1856, note: 'Annexed the Punjab and Awadh; brought railways and the telegraph.' },
    ],
  },
  {
    id: 'british-raj', name: 'British Crown', lane: 'east', start: 1858, end: 1947,
    builtAs: 'British Empire',
    capitals: [['Calcutta', 22.57, 88.36, 1858, 1911], ['New Delhi', 28.61, 77.21, 1911, 1947]],
    summary: 'India ruled by the Crown through a Viceroy, beside some 565 princely states.',
    built: ['kolkata-gpo', 'calcutta-high-court', 'bombay-high-court', 'csmt', 'madras-high-court', 'cellular-jail', 'mumbai-gpo', 'allahabad-high-court', 'gateway-of-india', 'old-parliament-house', 'secretariat-new-delhi', 'rashtrapati-bhavan', 'forest-research-institute', 'india-gate', 'karnataka-high-court', 'chennai-central', 'rajabai-clock-tower', 'senate-house-chennai', 'knesseth-eliyahoo-synagogue', 'bmc-building', 'soniji-ki-nasiyan', 'san-thome-basilica', 'howrah-station', 'ripon-building', 'charbagh-station', 'eros-cinema', 'st-stephens-college', 'howrah-bridge', 'kohima-war-cemetery', 'takht-sri-keshgarh-sahib', 'delhi-vidhan-sabha', 'vidhan-bhavan-nagpur', 'bihar-vidhan-sabha', 'himachal-vidhan-sabha', 'vidhan-bhavan-lucknow', 'west-bengal-assembly'],
    rulers: [
      { id: 'canning', name: 'Lord Canning', start: 1858, end: 1862, note: 'The first Viceroy, after the revolt of 1857.' },
      { id: 'dufferin', name: 'Lord Dufferin', start: 1884, end: 1888, note: 'Viceroy when the Indian National Congress first met, in 1885; the Viceregal Lodge at Shimla was built for him.', built: ['viceregal-lodge-shimla'] },
      { id: 'curzon', name: 'Lord Curzon', start: 1899, end: 1905, note: 'Partitioned Bengal and proposed the Victoria Memorial; restored the Taj Mahal.', built: ['victoria-memorial'] },
      { id: 'hardinge', name: 'Lord Hardinge', start: 1910, end: 1916, note: 'Moved the capital from Calcutta to Delhi in 1911; laid the stone of the Patna High Court and opened it.', built: ['patna-high-court'] },
      { id: 'mountbatten', name: 'Lord Mountbatten', start: 1947, end: 1947, note: 'The last Viceroy, who brought forward the date of independence.' },
    ],
  },
  {
    id: 'republic-india', name: 'Republic of India', lane: 'north', start: 1947, end: new Date().getFullYear(),
    builtAs: 'Government of India',
    capitals: [['New Delhi', 28.61, 77.21]],
    summary: 'India since independence, a republic from 26 January 1950; its rulers here are its Prime Ministers.',
    built: ['vidhana-soudha', 'supreme-court-of-india', 'capitol-complex', 'satish-dhawan-space-centre', 'kargil-war-memorial', 'national-war-memorial', 'statue-of-unity', 'chenab-rail-bridge', 'new-parliament-house', 'new-pamban-bridge', 'kirti-mandir', 'somnath-temple', 'takht-sri-patna-sahib', 'jallianwala-bagh', 'hemkund-sahib', 'vivekananda-rock-memorial', 'iim-ahmedabad', 'hazratbal-shrine', 'lotus-temple', 'nageshwar-temple', 'iskcon-temple-bangalore', 'namdroling-monastery', 'akshardham', 'matrimandir', 'bandra-worli-sea-link', 'prem-mandir', 'mumbai-airport-t2', 'adiyogi', 'solomons-temple-aizawl', 'bengaluru-airport-t2', 'statue-of-equality', 'ram-mandir', 'odisha-vidhan-sabha', 'vidhan-bhavan-mumbai', 'gujarat-vidhan-sabha', 'sikkim-assembly', 'vidhan-bhavan-bhopal', 'kerala-niyamasabha', 'goa-assembly', 'vidhan-bhavan-jaipur', 'tapovan-vidhan-sabha', 'nagaland-assembly', 'manipur-assembly', 'tripura-assembly', 'suvarna-vidhana-soudha', 'arunachal-assembly', 'jharkhand-vidhan-sabha', 'assam-assembly', 'chhattisgarh-vidhan-sabha'],
    rulers: [],
  },
];

// Each dynasty's rulers in full: those written up above, and the rest from the BharatRajya list of kings
// (js/atlas/ruler-lists.js, made by tools/import-rulers.py), in the order of their reigns. A listed ruler
// has a reign (or, if restored or re-elected, its reigns) and often a title; the best known of them have a
// note (js/atlas/ruler-notes.js). Reigns before 1000 are taken as approximate.
for (const d of DYNASTIES) {
  for (const [id, name, start, end, title, reigns] of LISTED[d.id] || []) {
    d.rulers.push({ id, name, start, end, ...(start < 1000 ? { c: true } : {}), ...(title ? { title } : {}), ...(reigns ? { reigns } : {}), ...(NOTES[id] ? { note: NOTES[id] } : {}), listed: true });
  }
  d.rulers.sort((a, b) => a.start - b.start || a.end - b.end);
}

// A ruler's reigns: most have one, from start to end.
export const reignsOf = (r) => r.reigns || [[r.start, r.end]];
// Who was ruling a dynasty in a year. Where reigns overlap (a regent and a king, a viceroy under an
// empress), the ruler written up in the atlas comes first, then the one who came to power last.
export function rulerAt(d, year) {
  const now = d.rulers.filter((r) => reignsOf(r).some(([a, b]) => a <= year && year <= b));
  return now.sort((p, q) => !!p.listed - !!q.listed || q.start - p.start)[0];
}

// The dynasties whose span holds a year, in lane order.
export const reigningAt = (year) => {
  const order = LANES.map((l) => l.id);
  return DYNASTIES.filter((d) => d.start <= year && year <= d.end).sort((a, b) => order.indexOf(a.lane) - order.indexOf(b.lane) || a.start - b.start);
};

// Capitals in use in a year.
export const capitalsAt = (year) => {
  const out = [];
  for (const d of DYNASTIES) {
    if (year < d.start || year > d.end) continue;
    for (const [name, lat, lng, from = d.start, to = d.end] of d.capitals) {
      if (from <= year && year <= to) out.push({ name, lat, lng, dynasty: d });
    }
  }
  return out;
};

export const RULERS = DYNASTIES.flatMap((d) => d.rulers.map((r) => ({ ...r, dynasty: d })));
