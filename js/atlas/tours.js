// Guided tours: short stories told a step at a time, each step a year on the map and a few lines of text.
// `open` links a step to an item of the atlas (an address such as 'ruler/ashoka' or 'monument/lothal').
// The map then shows that item and what belongs with it, and nothing else: see tourScene in
// js/timeline.js. `layers` adds what else of that kind is tied to the step's dynasties (['trade'] adds
// their roads). A step may also give `show: { dynasties, monuments, battles, art, routes, travellers }`,
// lists of ids to add; `show.borders` ('focus', 'all' or 'none'; 'all' draws every territory of the year
// with its name); `show.units`, the provinces or states the step is about, by their names on the year's
// map (data/units/), which alone are then lit and named; `show.names: 'open'`, to write the name of the
// opened monument only, where the step pins many; and `view`: 'india' for the whole subcontinent,
// or [[south, west], [north, east]] in degrees, where the map should not find its own frame.
// Each tour opens at #tour/<id> and each step at #tour/<id>/<n> (from 1).
// `node tools/check-atlas.mjs` checks that every link goes somewhere real.

// The houses of the state and territory assemblies, all shown at the end of the tour of the states.
const ASSEMBLIES = ['puducherry-assembly', 'delhi-vidhan-sabha', 'vidhan-bhavan-nagpur', 'telangana-assembly', 'bihar-vidhan-sabha',
  'himachal-vidhan-sabha', 'vidhan-bhavan-lucknow', 'west-bengal-assembly', 'vidhana-soudha', 'capitol-complex', 'odisha-vidhan-sabha',
  'vidhan-bhavan-mumbai', 'gujarat-vidhan-sabha', 'sikkim-assembly', 'vidhan-bhavan-bhopal', 'kerala-niyamasabha', 'goa-assembly',
  'vidhan-bhavan-jaipur', 'tapovan-vidhan-sabha', 'nagaland-assembly', 'manipur-assembly', 'tripura-assembly', 'suvarna-vidhana-soudha',
  'arunachal-assembly', 'jharkhand-vidhan-sabha', 'assam-assembly'];

export const TOURS = [
  {
    id: 'cities-and-caves', name: 'Cities, caves and pillars',
    summary: 'Three thousand years of India’s oldest monuments, from the planned cities of the Indus to the cave temples of the Deccan.',
    steps: [
      { year: -2500, title: 'A city in the Rann', text: 'On an island in the salt flats of Kutch, the builders of Dholavira cut great stone reservoirs to catch every drop of rain, and set a signboard of ten Harappan signs over the north gate.', open: 'monument/dholavira' },
      { year: -2400, title: 'A port on the Sabarmati', text: 'Lothal’s brick basin may be the oldest dock in the world. Its workshops made beads of carnelian, a Harappan export found as far away as Mesopotamia.', open: 'monument/lothal' },
      { year: -2200, title: 'Seals and a script', text: 'Square seals carved with a bull or a “unicorn” over a line of signs travelled with Harappan goods. The script is still unread.', open: 'art/harappan', layers: ['art'] },
      { year: -250, title: 'Caves polished like glass', text: 'Ashoka and his grandson give the Ajivika ascetics caves cut into the granite of Barabar and polished like glass. The doorway of the Lomas Rishi cave copies a hut of wood and thatch: the first chaitya arch in stone.', open: 'monument/barabar-caves' },
      { year: -250, title: 'A lion at Vaishali', text: 'At Vaishali, where the Buddha preached his last sermon, a single lion faces north on top of a polished stone pillar of Ashoka.', open: 'monument/ashokan-pillar-vaishali' },
      { year: 120, title: 'Teak in the rock', text: 'A merchant from Vaijayanti, his inscription says, had the Great Chaitya at Karla cut beside a road over the Western Ghats. It is the largest rock-cut prayer hall in India, and ribs of teak still line its vault.', open: 'monument/karla-caves', layers: ['trade'] },
      { year: 550, title: 'Shiva in the harbour', text: 'On an island off what is now Mumbai, cave temples to Shiva are cut into the basalt, with the great three-faced bust of Sadashiva in the main cave.', open: 'monument/elephanta-caves' },
    ],
  },
  {
    id: 'first-empire', name: 'The first empire',
    summary: 'How Magadha grew into the Maurya empire, and how Ashoka turned from war to the dhamma.',
    steps: [
      { year: -460, title: 'Magadha rises', text: 'Of the sixteen great states of the Ganga plain, Magadha, with its iron and elephants, swallows its neighbours. Ajatashatru fortifies a village on the Ganga that becomes Pataliputra.', open: 'ruler/ajatashatru' },
      { year: -326, title: 'Alexander at the Hydaspes', text: 'Alexander defeats Porus on the Jhelum, but his army will go no further than the Beas. The Nandas rule the plain beyond.', open: 'battle/hydaspes', layers: ['battles'] },
      { year: -302, title: 'Chandragupta’s empire', text: 'Chandragupta Maurya has overthrown the Nandas and taken the north-west from Seleucus. The Greek envoy Megasthenes comes to Pataliputra and describes its walls and officials.', open: 'traveller/megasthenes', layers: ['travellers'] },
      { year: -261, title: 'The Kalinga war', text: 'Ashoka conquers Kalinga. A hundred thousand die, by his own count, and the king turns to the dhamma.', open: 'battle/kalinga', layers: ['battles'] },
      { year: -250, title: 'Ashoka’s edicts', text: 'Edicts carved on rocks and pillars from Kandahar to Karnataka mark the widest empire India would see for two thousand years. Roads of the Uttarapatha and Dakshinapatha bind it together.', open: 'ruler/ashoka', layers: ['trade'] },
      { year: -250, title: 'The Lion Capital', text: 'Polished stone pillars crowned with animals: the Lion Capital at Sarnath is now India’s national emblem.', open: 'art/mauryan', layers: ['art'] },
      { year: -185, title: 'The end of the Mauryas', text: 'The last Maurya is killed by his general Pushyamitra Shunga, and the empire breaks into regional kingdoms.', open: 'ruler/pushyamitra-shunga' },
    ],
  },
  {
    id: 'pilgrims', name: 'Pilgrims’ India',
    summary: 'The Buddhist world of north India through the eyes of two Chinese monks, three centuries apart.',
    steps: [
      { year: -250, title: 'Sanchi', text: 'Ashoka builds the first stupas over the Buddha’s relics. Their gateways, carved later, tell his life without ever showing him.', open: 'monument/sanchi-stupa' },
      { year: 127, title: 'Kanishka and the Silk Road', text: 'Under the Kushans, the passes of the north-west join India to the Silk Road, and Buddhism begins its journey to China.', open: 'route/silk-road', layers: ['trade'] },
      { year: 405, title: 'Faxian walks to India', text: 'Faxian crosses the mountains to find the monastic rules. He finds the Gupta lands peaceful, with free hospitals at Pataliputra.', open: 'traveller/faxian', layers: ['travellers'] },
      { year: 450, title: 'The Gupta Buddha', text: 'At Sarnath and Mathura, sculptors give the Buddha the calm, inward face that becomes the model across Asia.', open: 'art/gupta-sculpture', layers: ['art'] },
      { year: 637, title: 'Xuanzang at Nalanda', text: 'Xuanzang studies at Nalanda, where thousands of monks learn logic, grammar and medicine as well as the Buddha’s teaching.', open: 'traveller/xuanzang', layers: ['travellers'] },
      { year: 643, title: 'Harsha’s assembly', text: 'Harsha holds a great assembly at Kannauj in Xuanzang’s honour, and then a gift-giving at Prayag where he gives away all he has.', open: 'ruler/harsha' },
      { year: 800, title: 'The Palas', text: 'The Pala kings of Bengal and Bihar are the last great patrons of Buddhism in India; Vikramashila and Nalanda send teachers to Tibet.', open: 'dynasty/pala', layers: ['art'] },
    ],
  },
  {
    id: 'many-faiths', name: 'Houses of many faiths',
    summary: 'Mosque, Jain temple, church, synagogue, gurdwara, monastery, fire temple and Baháʼí house: the faiths that have made their homes in India.',
    steps: [
      { year: 629, title: 'A mosque like a temple', text: 'By tradition the first mosque in India rises at Kodungallur, the old port of the Kerala coast. It is built like a Kerala temple, under tiled gables and a timber ceiling.', open: 'monument/cheraman-juma-masjid' },
      { year: 1031, title: 'Marble at Mount Abu', text: 'Vimala, a minister of the Chaulukya king, builds the first of the Jain temples at Dilwara. Their marble ceilings hang down in carved lotuses.', open: 'monument/dilwara-temples' },
      { year: 1516, title: 'The first church of Europe', text: 'The Portuguese rebuild their church at Kochi in stone: the oldest European church in India. Vasco da Gama will be buried in it in 1524.', open: 'monument/st-francis-church-kochi' },
      { year: 1568, title: 'A synagogue in Kochi', text: 'The Paradesi Jews build a synagogue beside the raja’s palace. Its floor is laid with blue tiles from China, no two alike.', open: 'monument/paradesi-synagogue' },
      { year: 1604, title: 'The Harmandir', text: 'Guru Arjan installs the Adi Granth in the Harmandir at Amritsar, standing in its pool with doors open on all four sides.', open: 'monument/golden-temple' },
      { year: 1681, title: 'A monastery in the clouds', text: 'At the wish of the fifth Dalai Lama, Merak Lama founds the monastery of Tawang on a ridge 3,000 m up: today the largest in India.', open: 'monument/tawang-monastery' },
      { year: 1830, title: 'A Parsi fire temple', text: 'In Bombay the Wadias, the city’s shipbuilders, consecrate an Atash Behram, a fire temple of the highest grade, for the Parsis, whose forebears had sailed from Persia to Gujarat many centuries before.', open: 'monument/wadiaji-atash-behram' },
      { year: 1986, title: 'Open to all', text: 'In Delhi the Baháʼís open a House of Worship of 27 marble petals, its doors open to people of every faith.', open: 'monument/lotus-temple' },
    ],
  },
  {
    id: 'temple-builders', name: 'Temple builders of the south',
    summary: 'A thousand years of temples, from the rock-cut shrines of the Pallavas to the towering gateways of Madurai.',
    steps: [
      { year: 650, title: 'Mamallapuram', text: 'The Pallavas carve whole boulders into temples and a cliff into the Descent of the Ganga, and later build the Shore Temple in stone.', open: 'art/pallava-sculpture', layers: ['art'] },
      { year: 773, title: 'Ellora', text: 'The Rashtrakutas cut the Kailasa temple out of a hillside from the top down: a whole temple carved, not built.', open: 'monument/kailasa-temple' },
      { year: 1010, title: 'Thanjavur', text: 'Rajaraja Chola completes the Brihadeeswara temple, its vimana the tallest of its day, and its walls painted inside.', open: 'ruler/rajaraja-i' },
      { year: 1025, title: 'Across the sea', text: 'Rajendra Chola sends his fleet across the Bay of Bengal against Srivijaya. Indian merchants and gods have long gone the same way.', open: 'route/bay-of-bengal', layers: ['trade'] },
      { year: 1117, title: 'Belur', text: 'The Hoysalas carve soft soapstone like ivory, with dancers on the brackets of the Chennakeshava temple.', open: 'art/hoysala-sculpture', layers: ['art'] },
      { year: 1520, title: 'Vijayanagara', text: 'Under Krishnadevaraya, Domingo Paes finds a city as large as Rome, with markets of gems and the Vittala temple rising.', open: 'traveller/domingo-paes', layers: ['travellers'] },
      { year: 1630, title: 'Madurai', text: 'The Nayaks rebuild the Meenakshi temple as a city of its own, behind gopurams painted with hundreds of figures.', open: 'ruler/thirumalai-nayak' },
    ],
  },
  {
    id: 'north-east', name: 'Kingdoms of the North-East',
    summary: 'Six centuries of the Ahom, Koch, Manikya and Meitei kings, the bridges of the Khasi hills, and the battle that stopped Japan at Kohima.',
    steps: [
      { year: 1228, title: 'Over the Patkai', text: 'Sukaphaa leads the Tai Ahom over the Patkai hills into the upper Brahmaputra valley, and founds a kingdom that will last six centuries.', open: 'ruler/sukaphaa', layers: ['capitals'] },
      { year: 1565, title: 'The temple on Nilachal hill', text: 'The Koch king Nara Narayan’s brother Chilarai rebuilds the temple of Kamakhya above Guwahati, under a dome shaped like a beehive.', open: 'monument/kamakhya-temple' },
      { year: 1671, title: 'Saraighat', text: 'On the Brahmaputra by Guwahati, Lachit Borphukan’s boats beat a Mughal fleet. The Mughals never take Assam.', open: 'battle/saraighat', layers: ['battles'] },
      { year: 1750, title: 'The games of Bihu', text: 'At Rangpur, Pramatta Singha builds the Rang Ghar, a pavilion roofed like an upturned royal boat, to watch the buffalo fights of Rongali Bihu.', open: 'monument/rang-ghar' },
      { year: 1850, title: 'Bridges that grow', text: 'In the Khasi hills, villagers train the roots of rubber figs across the streams. The double-decker bridge at Nongriat has been growing for about two hundred years.', open: 'monument/living-root-bridge-nongriat' },
      { year: 1901, title: 'A palace in Agartala', text: 'Radha Kishore Manikya builds a new palace for Tripura after the earthquake of 1897, and his friend Rabindranath Tagore names it Ujjayanta.', open: 'monument/ujjayanta-palace' },
      { year: 1944, title: 'Kohima', text: 'The Japanese advance into India is stopped at Kohima and Imphal. The war cemetery rises in terraces round the tennis court where the two lines met.', open: 'monument/kohima-war-cemetery', layers: ['battles'] },
      { year: 2006, title: 'Kangla restored', text: 'Kangla, the seat of the Meitei kings, was a British and then an army post after the war of 1891. Handed back to Manipur in 2004, it is a park again, and its two great guardian beasts, the Kangla Sha, are raised anew.', open: 'monument/kangla-fort' },
    ],
  },
  {
    id: 'mughals-to-company', name: 'From the Mughals to the Company',
    summary: 'How a Central Asian prince founded an empire, and how a trading company took it over.',
    steps: [
      { year: 1526, title: 'Panipat', text: 'Babur’s guns and cavalry defeat Ibrahim Lodi. The Mughal empire begins.', open: 'battle/panipat-1', layers: ['battles'] },
      { year: 1540, title: 'Sher Shah’s road', text: 'Sher Shah drives out Humayun, reforms the revenue, and rebuilds the Grand Trunk Road from Bengal to the Indus.', open: 'route/grand-trunk-road', layers: ['trade'] },
      { year: 1600, title: 'Akbar’s empire', text: 'Akbar rules from Kabul to the Deccan through alliances with the Rajputs and a single system of ranks and revenue. His painters make a new art.', open: 'ruler/akbar', layers: ['art'] },
      { year: 1616, title: 'An English embassy', text: 'Sir Thomas Roe follows Jahangir’s court for three years to win trading rights at Surat for a small English company.', open: 'traveller/thomas-roe', layers: ['travellers'] },
      { year: 1665, title: 'Bernier’s Mughal empire', text: 'Aurangzeb has won the war of succession. The French doctor Bernier travels with him to Kashmir and writes the account Europe will read.', open: 'traveller/bernier', layers: ['travellers'] },
      { year: 1707, title: 'Aurangzeb dies', text: 'After decades of war in the Deccan, the empire is at its widest and most strained. Within a generation the Marathas, the Nizam and Awadh go their own way.', open: 'ruler/aurangzeb' },
      { year: 1757, title: 'Plassey', text: 'Robert Clive wins Bengal by a plot in the Nawab’s camp. The Company becomes a ruler.', open: 'battle/plassey', layers: ['battles'] },
      { year: 1857, title: 'The revolt', text: 'The Company’s sepoys rise; Delhi is besieged and retaken, the last Mughal is exiled, and the Crown takes over India.', open: 'battle/delhi-1857', layers: ['battles'] },
    ],
  },
  {
    id: 'cities-of-the-raj', name: 'Cities of the Raj',
    summary: 'How a trading company’s forts on the coast grew into Madras, Calcutta and Bombay, and how the Crown built itself a capital at New Delhi.',
    steps: [
      { year: 1644, title: 'A fort on the beach', text: 'The East India Company builds Fort St George, its first fortress in India. Madras grows up round it.', open: 'monument/fort-st-george' },
      { year: 1780, title: 'The Company’s clerks', text: 'After Plassey the Company rules Bengal from Calcutta. Its writers, the junior clerks, are housed in a long block on Tank Square.', open: 'monument/writers-building' },
      { year: 1803, title: 'A palace for the governor', text: 'Lord Wellesley builds Government House on the plan of an English country house. India, he held, should be ruled from a palace, not a counting-house.', open: 'monument/raj-bhavan-kolkata' },
      { year: 1888, title: 'Gothic Bombay', text: 'Bombay has pulled down its fort walls and built a Gothic city by the sea: the High Court, the University’s Rajabai Tower and now the Victoria Terminus.', open: 'style/gothic-revival' },
      { year: 1892, title: 'An Indian dress', text: 'In Madras, Chisholm, Brassington and Irwin give British courts and colleges domes, arches and kiosks drawn from Indian building: the Indo-Saracenic.', open: 'style/indo-saracenic' },
      { year: 1931, title: 'A new capital', text: 'George V announced at the Delhi Durbar of 1911 that the capital would move from Calcutta to Delhi. Lutyens and Baker built New Delhi round Raisina Hill, and it is opened in 1931.', open: 'monument/rashtrapati-bhavan' },
      { year: 1947, title: 'A tryst with destiny', text: 'At midnight on 14 August 1947, in the Central Hall of the Parliament House, Nehru tells the Constituent Assembly that India awakes to life and freedom.', open: 'monument/old-parliament-house' },
    ],
  },
  {
    id: 'making-of-the-states', name: 'The making of the states',
    summary: 'How the provinces and princely states of 1950 became today’s 28 states, and the houses their assemblies meet in.',
    steps: [
      { year: 1950, title: 'States of four kinds', text: 'On Republic Day the provinces of British India and the unions of princely states become states of Parts A, B, C and D. Their assemblies meet where the councils of the Raj met: at Lucknow behind a front of Chunar sandstone, and at Patna, Calcutta and Nagpur.', open: 'monument/vidhan-bhavan-lucknow', show: { monuments: ['bihar-vidhan-sabha', 'west-bengal-assembly', 'vidhan-bhavan-nagpur'] }, view: 'india' },
      { year: 1953, title: 'A state for a language', text: 'Potti Sriramulu fasts for a Telugu state and dies on the fifty-eighth day, in December 1952. On 1 October 1953 the Telugu districts of Madras become Andhra State, the first drawn round a language, with its capital at Kurnool.', show: { units: ['Andhra'] } },
      { year: 1956, title: 'The map redrawn', text: 'The States Reorganisation Act of 1 November 1956 ends Parts A, B and C: there are now 14 states and 6 union territories, most of them drawn round a language. Mysore takes in Coorg and the Kannada districts of Bombay, Hyderabad and Madras, and finishes its Vidhana Soudha in Bangalore the same year.', open: 'monument/vidhana-soudha', show: { borders: 'all' }, view: 'india' },
      { year: 1956, title: 'Hyderabad divided', text: 'The Nizam’s old state is shared out by language among three neighbours. Its Telugu districts join Andhra as Andhra Pradesh, and the new Assembly sits in Hyderabad’s white Town Hall of 1913.', open: 'monument/telangana-assembly', show: { units: ['Andhra Pradesh'] } },
      { year: 1960, title: 'Bombay divided', text: 'After years of marches for a Marathi and a Gujarati state, bilingual Bombay becomes Maharashtra and Gujarat on 1 May 1960. Nagpur, a state capital until 1956, has the legislature for a session every winter, as the Nagpur Pact of 1953 promised.', open: 'monument/vidhan-bhavan-nagpur', show: { units: ['Gujarat', 'Maharashtra'] }, view: [[15.5, 68.5], [24.5, 84]] },
      { year: 1966, title: 'The Punjab divided', text: 'The Punjabi Suba movement wins a Punjabi-speaking state on 1 November 1966. Haryana becomes a state, the hill districts go to Himachal Pradesh, and Chandigarh is a union territory and the capital of both: two assemblies share Le Corbusier’s Assembly building.', open: 'monument/capitol-complex', show: { units: ['Punjab', 'Haryana', 'Chandigarh'] } },
      { year: 1971, title: 'A state in the hills', text: 'Himachal Pradesh, made in 1948 of thirty hill states, becomes the eighteenth state of the Union on 25 January 1971. Its Vidhan Sabha sits in Shimla’s Council Chamber of 1925, built for the summer sessions of the Central Legislative Assembly.', open: 'monument/himachal-vidhan-sabha', show: { units: ['Himachal Pradesh'] } },
      { year: 1972, title: 'The North-East', text: 'Nagaland has been a state since 1963. In January 1972 Manipur and Tripura become states too, Meghalaya is made of Assam’s Khasi, Jaintia and Garo hills, and Mizoram and Arunachal Pradesh become union territories. Tripura’s Assembly will sit in the Ujjayanta Palace until 2011.', open: 'monument/ujjayanta-palace', show: { units: ['Nagaland', 'Manipur', 'Tripura', 'Meghalaya', 'Mizoram', 'Arunachal Pradesh'] } },
      { year: 1993, title: 'Sikkim’s house', text: 'Sikkim, a kingdom under India’s protection, voted in 1975 to end its monarchy and became the twenty-second state. Its Assembly house in Gangtok opens in 1993, with the stepped window surrounds and painted door of Sikkimese building.', open: 'monument/sikkim-assembly', show: { units: ['Sikkim'] } },
      { year: 2000, title: 'Goa on the plateau', text: 'Goa, taken from Portugal in December 1961, was a union territory until it became the twenty-fifth state on 30 May 1987. In 2000 its Assembly leaves Adil Shah’s old palace in Panaji for tiled roofs on the Porvorim plateau.', open: 'monument/goa-assembly', show: { units: ['Goa'] } },
      { year: 2000, title: 'Three new states', text: 'In November 2000 three states are cut from three of the largest: Chhattisgarh from Madhya Pradesh, Uttaranchal (Uttarakhand from 2007) from Uttar Pradesh, and Jharkhand from Bihar. Each begins in a borrowed hall.', show: { units: ['Chhattisgarh', 'Uttaranchal', 'Jharkhand'] } },
      { year: 2014, title: 'Telangana', text: 'After decades of agitation the Telugu districts of the old Hyderabad State leave Andhra Pradesh on 2 June 2014 as Telangana, the twenty-ninth state. Its legislature keeps the Public Gardens of Hyderabad, and Andhra Pradesh sets out to build a new capital at Amaravati.', open: 'monument/telangana-assembly', show: { units: ['Telangana', 'Andhra Pradesh'] } },
      { year: 2025, title: 'Twenty-eight states', text: 'Jammu and Kashmir became two union territories in 2019, and since 2020 India has 28 states and 8 union territories. The youngest states now have houses of their own: Jharkhand’s opened in 2019, and Chhattisgarh’s at Nava Raipur on 1 November 2025, the state’s twenty-fifth birthday.', open: 'monument/chhattisgarh-vidhan-sabha', show: { borders: 'all', monuments: ASSEMBLIES, names: 'open' }, view: 'india' },
    ],
  },
];
