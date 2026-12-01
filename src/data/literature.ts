export interface LiteraturePeriod {
  id: string;
  order: number;
  name: { tr: string; en: string };
  era: string;
  languageAndScript: { tr: string; en: string };
  keyGenres: { tr: string; en: string };
  historicalBackground: { tr: string; en: string };
  linguisticFeatures: { tr: string; en: string };
  culturalInfluences: { tr: string; en: string };
  laterImpact: { tr: string; en: string };
  summary: { tr: string; en: string };
  majorAuthorsAndWorks: string[];
  sourceIds: string[];
}

export interface LiteraryMasterwork {
  id: string;
  title: string;
  author: string;
  period: { tr: string; en: string };
  date: string;
  language: { tr: string; en: string };
  script: { tr: string; en: string };
  manuscriptInfo: { tr: string; en: string };
  significance: { tr: string; en: string };
  sourceIds: string[];
}

export interface OralTraditionGenre {
  id: string;
  term: { tr: string; en: string };
  category: { tr: string; en: string };
  desc: { tr: string; en: string };
  examples: string;
}

export const ORAL_TRADITION_PILLARS: OralTraditionGenre[] = [
  {
    id: "ozan-baksi",
    term: { tr: "Ozan, Baksı, Kam ve Âşık Geleneği", en: "Ozan, Bakhshi, Kam & Ashik Tradition" },
    category: { tr: "Taşıyıcı Sözlü Sanatçılar", en: "Oral Performers" },
    desc: {
      tr: "Yazı öncesi çağlardan günümüze kopuz, dombra, kobız ve bağlama eşliğinde toplumsal hafızayı, destanları ve töreyi kuşaktan kuşağa aktaran sanatçı-bilge geleneğidir.",
      en: "Poet-musicians transmitting collective memory, epics, and customary lore across generations with qopuz, dombra, and bağlama.",
    },
    examples: "Oğuz ozanları · Kazak/Kırgız akın & manasçıları · Anadolu âşıkları (Karacaoğlan, Âşık Veysel)",
  },
  {
    id: "sav-sagu-kosuk",
    term: { tr: "Sav (Atasözü), Sagu (Ağıt) ve Koşuk", en: "Sav (Proverbs), Sagu (Elegies) & Koshuk" },
    category: { tr: "Erken Sözlü Türler", en: "Early Oral Genres" },
    desc: {
      tr: "11. yüzyılda Kaşgarlı Mahmud'un Dîvânu Lugâti't-Türk'te derlemesi sayesinde yazılı kayda geçen en eski sözlü Türk şiir ve özdeyiş türleridir.",
      en: "Earliest recorded Turkic oral genres preserved in Mahmud al-Kashgari's 11th-century Diwan Lughat al-Turk.",
    },
    examples: "Alp Er Tunga Sagusu · ~290 erken Türkçe sav (atasözü) · Bahar ve av koşukları",
  },
  {
    id: "epics",
    term: { tr: "Türk Destan Geleneği (Mit ≠ Tarihsel Belge)", en: "Turkic Epic Cycles (Myth ≠ Primary Record)" },
    category: { tr: "Kahramanlık & Köken Destanları", en: "Heroic & Origin Epics" },
    desc: {
      tr: "Oğuz Kağan, Ergenekon, Manas, Alpamış, Köroğlu ve Saha Olonho destanları ortak bozkır kültür motiflerini yaşatır; ancak bilimsel metodolojide destansı anlatı ile birincil tarihî belge birbirinden ayrılır.",
      en: "Oghuz Khagan, Ergenekon, Manas, Alpamysh, Köroğlu, and Sakha Olonkho preserve shared steppe motifs; scholarship carefully separates epic myth from primary historical records.",
    },
    examples: "Manas (Kırgız) · Alpamış (Özbek/Kazak/Karakalpak) · Olonho (Saha, UNESCO) · Oğuz Kağan (Uygur harfli Paris yazması)",
  },
  {
    id: "folk-narratives",
    term: { tr: "Halk Anlatıları, Masal, Bilmece ve Meddahlık", en: "Folk Tales, Riddles & Storytelling" },
    category: { tr: "Sözlü Nesir & Gösteri", en: "Oral Prose & Performance" },
    desc: {
      tr: "Dede Korkut boyları, Codex Cumanicus'taki 46 Kuman bilmecesi, Nasreddin Hoca fıkraları, Kerem ile Aslı ve Köroğlu kolları sözlü kültürden yazılı edebiyata köprü kurar.",
      en: "Dede Korkut stories, 46 Cuman riddles in Codex Cumanicus, Nasreddin Hodja anecdotes, and folk romances bridge oral and written culture.",
    },
    examples: "Dede Korkut (UNESCO 2018) · 46 Kuman Bilmecesi (14. yy.) · Anadolu Halk Hikâyeleri",
  },
];

export const LITERATURE_PERIODS: LiteraturePeriod[] = [
  {
    id: "pre-islamic-gokturk",
    order: 1,
    name: { tr: "Göktürk Dönemi Anıtsal Yazılı Edebiyatı", en: "Göktürk Monumental Written Literature" },
    era: "7.–8. yy. (682–745)",
    languageAndScript: { tr: "Orhon Türkçesi (Göktürk Runiform Alfabesi)", en: "Orkhon Turkic (Old Turkic Runiform)" },
    keyGenres: { tr: "Anıtsal siyasal hitabet, tarihî hatırat, mezar ağıtı (sagu)", en: "Monumental political oratory, historical memoir, funerary elegy" },
    historicalBackground: {
      tr: "İkinci Göktürk Kağanlığı'nın bağımsızlık mücadelesi ve devlet birliğini koruma çabası içinde taş dikilitaşlara kazınan ilk yazılı Türk edebiyatı ürünlerini verir.",
      en: "Produced during the Second Turkic Khaganate's struggle for independence and state consolidation.",
    },
    linguisticFeatures: {
      tr: "Aliterasyon, koşutluk (paralelizm), kısa ve güçlü cümleler, birinci şahıs anlatım (Tonyukuk, Bilge Kağan) ve arı Eski Türkçe söz varlığı.",
      en: "Alliteration, rhetorical parallelism, crisp clauses, first-person discourse, and pure Old Turkic lexicon.",
    },
    culturalInfluences: {
      tr: "Sözlü bozkır ozan/töre geleneği ile Tang Çin'i ve Soğd kâtip kültürleriyle diplomatik temas.",
      en: "Oral steppe oratorical tradition alongside diplomatic contact with Tang China and Sogdian scribal arts.",
    },
    laterImpact: {
      tr: "Türk siyasetname, hitabet ve tarih yazıcılığının en eski yazılı modelini oluşturmuştur.",
      en: "Established the earliest written model for Turkic political discourse and historiography.",
    },
    summary: {
      tr: "Yollug Tigin ve Bilge Tonyukuk'un kaleminden çıkan Orhon anıtları ile Yenisey mezar taşları, Türkçenin doğrudan belgelenmiş ilk yazılı edebiyat evresidir.",
      en: "The Orkhon monuments of Yollug Tigin and Tonyukuk, together with Yenisei epitaphs, open directly attested Turkic literature.",
    },
    majorAuthorsAndWorks: ["Yollug Tigin (Kül Tigin & Bilge Kağan)", "Bilge Tonyukuk", "Çoyr & Yenisey Yazıtları"],
    sourceIds: ["tekin-1991-1995", "tekin-orhon-grameri", "unesco-orkhon-2004"],
  },
  {
    id: "old-uyghur-lit",
    order: 2,
    name: { tr: "Eski Uygur Edebiyatı ve İpek Yolu Çeviri Çağı", en: "Old Uyghur Literature & Silk Road Translation Age" },
    era: "8.–13. yy.",
    languageAndScript: { tr: "Eski Uygurca (Uygur, Runik, Mani, Brahmi, Süryani)", en: "Old Uyghur (Multi-script)" },
    keyGenres: { tr: "Budist/Maniheist çeviriler, lirik ilahi/şiir, fal kitabı, hikâye, dramatik anlatı (Maitrisimit), hukuk & tıp metinleri", en: "Religious translations, lyric verse, omen codex, narratives, dramatic Maitrisimit, law & medicine" },
    historicalBackground: {
      tr: "Ötüken Uygur Kağanlığı (744–840) ve yerleşik Turfan (Koço) kent medeniyeti, çok dinli İpek Yolu ticaret ağı içinde kitap, rulo ve tahta blok baskı edebiyatını doğurdu.",
      en: "The Uyghur Khaganate and settled Turfan oasis cities nurtured a cosmopolitan Silk Road manuscript and block-print culture.",
    },
    linguisticFeatures: {
      tr: "Sanskrit, Çince, Soğdca ve Toharca metinlerden yapılan çevirilerle gelişen felsefe, hukuk ve tıp terimleri; dörtlük ve aliterasyonlu şiir geleneği.",
      en: "Developed rich philosophical, legal, and medical terminology through translations alongside alliterative stanzaic poetry.",
    },
    culturalInfluences: {
      tr: "Hint Budizmi, İran/Mezopotamya Maniheizm'i, Nasturi Hristiyanlık ve Çin kâğıt/baskı teknolojisi.",
      en: "Indic Buddhism, Manichaeism, Church of the East Christianity, and Chinese papermaking/woodblock printing.",
    },
    laterImpact: {
      tr: "Türk kitapçılık, çeviri kuramı ve hukuk yazıcılığının kurucu temelini atmış, Uygur yazısıyla Moğol ve Timurlu dönemine kadar yaşamıştır.",
      en: "Laid the foundation for Turkic book arts, translation theory, and civil contract writing.",
    },
    summary: {
      tr: "Adı bilinen ilk Türk şairlerinden Aprın Çor Tigin'in şiirleri, Irk Bitig, Altun Yaruk, Maitrisimit, hukuk belgeleri ve tıp metinleriyle çok yönlü bir kent edebiyatıdır.",
      en: "A multifaceted urban literature featuring poet Aprın Çor Tigin, Irk Bitig, Altun Yaruk, Maitrisimit, legal deeds, and medical lore.",
    },
    majorAuthorsAndWorks: ["Aprın Çor Tigin", "Şıŋko Şeli Tutung (Altun Yaruk)", "Irk Bitig", "Kalyanamkara ve Papamkara", "Maitrisimit"],
    sourceIds: ["erdal-2004", "raschmann-2024", "bbaw-turfan", "keskin-uygur-hukuk-2022", "rachmati-heilkunde-1930"],
  },
  {
    id: "karakhanid-lit",
    order: 3,
    name: { tr: "Karahanlı (İlk İslami Dönem) Edebiyatı", en: "Karakhanid (Early Islamic) Literature" },
    era: "11.–12. yy.",
    languageAndScript: { tr: "Karahanlı (Hakaniye) Türkçesi (Arap ve Eski Uygur Yazısı)", en: "Karakhanid Turkic (Arabic & Old Uyghur)" },
    keyGenres: { tr: "Siyasetname mesnevisi, karşılaştırmalı sözlük, ahlak/didaktik şiir, tasavvufi hikmet", en: "Political masnavi, comparative dictionary, ethical verse, Sufi wisdom poetry" },
    historicalBackground: {
      tr: "Karahanlıların İslamiyet'i kabulü sonrası Kaşgar ve Balasagun'da eski Türk töre/kut kavramları ile İslam ahlak ve bilim düşüncesi sentezlendi.",
      en: "Following Karakhanid conversion to Islam, Kashgar and Balasagun synthesized Turkic statecraft with Islamic ethics and scholarship.",
    },
    linguisticFeatures: {
      tr: "Aruz vezninin Türkçeye ilk başarılı uygulanışı (Kutadgu Bilig) ile hece vezninin (Dîvân-ı Hikmet) paralel yürüyüşü; Arapça-Farsça kavramların Türkçe köklerle dengelenmesi.",
      en: "First successful adaptation of quantitative aruz meter alongside native syllabic meter, balancing Islamic terms with Turkic roots.",
    },
    culturalInfluences: {
      tr: "Fars mesnevi geleneği (Şehname vezni), Arap sözlükçülük yöntemi ve Orta Asya tasavvuf kültürü.",
      en: "Persian masnavi metrics, Arabic lexicographical methods, and Central Asian Sufism.",
    },
    laterImpact: {
      tr: "Hem Orta Asya Harezm–Çağatay hem de Anadolu Yunus Emre–Divan edebiyatlarının ortak klasik kaynağı olmuştur.",
      en: "Served as the shared classical bedrock for both Central Asian Chagatai and Anatolian Turkish literatures.",
    },
    summary: {
      tr: "Yusuf Has Hacib, Kaşgarlı Mahmud, Edib Ahmed Yüknekî ve Ahmed Yesevî, İslami dönem Türk edebiyatının dört temel eserini oluşturmuştur.",
      en: "Yusuf Khass Hajib, Mahmud al-Kashgari, Edib Ahmed Yüknekî, and Ahmad Yasawi forged the four pillars of Islamic Turkic literature.",
    },
    majorAuthorsAndWorks: ["Yusuf Has Hacib (Kutadgu Bilig)", "Kaşgarlı Mahmud (DLT)", "Edib Ahmed Yüknekî (Atebetü'l-Hakâyık)", "Ahmed Yesevî (Dîvân-ı Hikmet)"],
    sourceIds: ["tdv-kutadgu-2002", "unesco-diwan-2017", "yildirim-capa-2022-atebet", "tdv-divan-hikmet-1994"],
  },
  {
    id: "khwarazm-kipchak-lit",
    order: 4,
    name: { tr: "Harezm ve Kıpçak Edebiyatı", en: "Khwarazmian & Kipchak Literature" },
    era: "13.–15. yy.",
    languageAndScript: { tr: "Harezm & Kıpçak Türkçesi (Arap, Uygur, Latin, Ermeni)", en: "Khwarazmian & Kipchak (Arabic, Uyghur, Latin, Armenian)" },
    keyGenres: { tr: "Kısas-ı enbiyâ, kırk hadis nesri, aşk mesnevisi, sözlük-gramer, bilmece ve hukuk kaydı", en: "Prophet stories, didactic prose, romance, glossaries, riddles, and legal registers" },
    historicalBackground: {
      tr: "Altın Orda'nın İdil–Harezm sahası ile Mısır-Suriye'deki Memlük Sultanlığı ve Karadeniz kuzeyindeki ticaret kentlerinde çok merkezli bir edebiyat gelişti.",
      en: "Multicentric literary output across the Golden Horde, Mamluk Egypt–Syria, and Pontic trade ports.",
    },
    linguisticFeatures: {
      tr: "Yalın ve öğretici mensur anlatım (Nehcü'l-Ferâdis), Farsça klasiklerin Türkçeye başarılı aktarımı (Kutb, Seyf-i Sarâyî) ve çok dilli sözlükçülük.",
      en: "Clear didactic prose, skilled translations of Persian classics, and multilingual lexicography.",
    },
    culturalInfluences: {
      tr: "Nizâmî ve Sâdî gibi Fars klasikleri, Arap filoloji geleneği, İtalyan/Fransisken tüccar-misyoner temasları.",
      en: "Persian literary models (Nizami, Sa'di), Arabic philology, and Latin-European mercantile contacts.",
    },
    laterImpact: {
      tr: "Klasik Çağatay edebiyatına ve modern Tatar, Kazak, Kırım Tatar yazılı geleneklerine doğrudan zemin hazırladı.",
      en: "Prepared the ground for Classical Chagatai and modern Kipchak national literatures.",
    },
    summary: {
      tr: "Rabgûzî'nin Kısasü'l-Enbiyâ'sı, Nehcü'l-Ferâdis, Hârezmî'nin Muhabbetnâme'si ve Codex Cumanicus bu geçiş döneminin temel yapıtlarıdır.",
      en: "Anchored by Rabghuzi's Qisas al-Anbiya, Nahj al-Faradis, Khwarazmi's Mahabbatnama, and the Codex Cumanicus.",
    },
    majorAuthorsAndWorks: ["Rabgûzî (Kısasü'l-Enbiyâ)", "Mahmud b. Ali (Nehcü'l-Ferâdis)", "Hârezmî (Muhabbetnâme)", "Kutb & Seyf-i Sarâyî", "Codex Cumanicus"],
    sourceIds: ["tdv-nehcul-feradis-2006", "iranica-codex-cumanicus-1992", "ercilasun-2004"],
  },
  {
    id: "chagatai-lit",
    order: 5,
    name: { tr: "Çağatay Klasik Edebiyatı", en: "Classical Chagatai Literature" },
    era: "15.–19. yy.",
    languageAndScript: { tr: "Çağatay Türkçesi (Arap Yazısı; 15. yy.'a dek yer yer Uygur)", en: "Chagatai Turkic (Arabic; occasional Uyghur)" },
    keyGenres: { tr: "Hamse, divan, şairler tezkiresi, otobiyografik hatırat, dil karşılaştırması, şecere-tarih", en: "Khamsa, divan, biographical anthology, autobiography, comparative linguistics, chronicles" },
    historicalBackground: {
      tr: "Timurlu hükümdarı Hüseyin Baykara'nın Herat sarayı ile Semerkant ve Hindistan'daki Babürlü çevresi, Türkçenin yüksek bir saray ve bilim edebiyatı olarak zirveye çıkmasını sağladı.",
      en: "Timurid Herat under Husayn Bayqara and Mughal India elevated Chagatai into a prestige transregional literary canon.",
    },
    linguisticFeatures: {
      tr: "İşlenmiş aruz tekniği, zengin türetim ve deyim kullanımı (Nevâî), yanında Bâbürnâme'nin sade, gözlemci ve gerçekçi nesri.",
      en: "Masterful aruz prosody and lexical craft (Nava'i) paired with Baburnama's candid, observant prose.",
    },
    culturalInfluences: {
      tr: "Câmî çevresindeki Herat Fars edebiyatı ile bilinçli rekabet ve sentez; tezhip/minyatür kitap sanatı.",
      en: "Creative synthesis and rivalry with Herat Persian letters (Jami) and Timurid manuscript arts.",
    },
    laterImpact: {
      tr: "Yalnızca Özbek ve Uygur edebiyatlarını değil, Osmanlı Divan şairlerini (Fuzûlî, Ahmed Paşa, Nedîm) de derinden etkilemiştir.",
      en: "Shaped Uzbek and Uyghur literatures as well as Ottoman classical poets (Fuzuli, Ahmed Pasha, Nedim).",
    },
    summary: {
      tr: "Ali Şîr Nevâî'nin beş mesnevilik Hamsesi ve Muhâkemetü'l-Lugateyn'i ile Bâbür Şah'ın Bâbürnâme'si Çağatay edebiyatını dünya edebiyatı düzeyine taşımıştır.",
      en: "Ali-Shir Nava'i's Khamsa and Muhakamat al-Lughatayn alongside Babur's Baburnama represent the apex of Central Asian classical Turkic letters.",
    },
    majorAuthorsAndWorks: ["Ali Şîr Nevâî (Hamse, Muhâkemetü'l-Lugateyn)", "Bâbür Şah (Bâbürnâme)", "Lutfî", "Hüseyin Baykara", "Ebu'l-Gazi Bahadır Han"],
    sourceIds: ["tdv-cagatay-1993", "tdv-baburname", "johanson-csato-2022"],
  },
  {
    id: "anatolian-ottoman-lit",
    order: 6,
    name: { tr: "Anadolu ve Osmanlı Sahası: Divan, Tekke ve Halk Edebiyatı", en: "Anatolian & Ottoman Divan, Sufi & Folk Literature" },
    era: "13.–19. yy.",
    languageAndScript: { tr: "Eski Anadolu & Osmanlı Türkçesi (Arap Yazısı; azınlıklarda Yunan/Ermeni)", en: "Old Anatolian & Ottoman Turkish (Arabic; confessional Greek/Armenian)" },
    keyGenres: { tr: "Tasavvuf ilahisi, Dede Korkut, gazel/kaside/mesnevi, seyahatname, koşma/semai/türkü", en: "Sufi hymns, Dede Korkut, ghazal/qasida/masnavi, travelogue, folk lyric" },
    historicalBackground: {
      tr: "Anadolu Beylikleri ve Osmanlı İmparatorluğu döneminde saray/medrese çevresinde Divan, tekkelerde Tasavvuf, şehir ve kırsalda ise Âşık/Halk edebiyatı paralel üç büyük kol olarak gelişti.",
      en: "Three complementary literary streams flourished across the Beyliks and Ottoman Empire: courtly Divan, Sufi Tekke, and vernacular Ashik/Folk.",
    },
    linguisticFeatures: {
      tr: "Yunus Emre ve Karacaoğlan'da arı, lirik Anadolu Oğuzcası; Klasik Divan'da zengin mazmun ve Arapça-Farsça terkipler; Evliya Çelebi'de canlı ağız ve konuşma dili.",
      en: "Luminous plain Turkish in Yunus Emre and Karacaoğlan, intricate classical imagery in Divan poetry, and rich dialect documentation in Evliya Çelebi.",
    },
    culturalInfluences: {
      tr: "İran-İslam klasik estetiği, Anadolu-Balkan halk kültürü ve 1727 Müteferrika Matbaası ile başlayan basılı kültür.",
      en: "Islamic classical poetics, Anatolian–Balkan folkways, and post-1727 Ottoman print culture.",
    },
    laterImpact: {
      tr: "Modern Türkiye ve Azerbaycan şiirinin ritim, imge ve söz varlığı hazinesini beslemiştir.",
      en: "Nourished the poetic diction, imagery, and lexical depth of modern Turkish and Azerbaijani literatures.",
    },
    summary: {
      tr: "Yunus Emre, Dede Korkut, Fuzûlî, Bâkî, Nef'î, Nedîm, Şeyh Galip, Evliya Çelebi ve Karacaoğlan bu altı yüzyıllık çok katmanlı edebiyatın başlıca ustalarıdır.",
      en: "Six centuries of multilayered literature uniting Yunus Emre, Dede Korkut, Fuzuli, Baki, Nedim, Evliya Çelebi, and Karacaoğlan.",
    },
    majorAuthorsAndWorks: ["Yunus Emre", "Âşık Paşa", "Dede Korkut Kitabı", "Fuzûlî & Bâkî", "Evliya Çelebi (Seyahatnâme)", "Karacaoğlan & Pir Sultan"],
    sourceIds: ["tdv-fuzuli-1996", "tdv-muteferrika", "unesco-dede-qorqud-2018", "ercilasun-2004"],
  },
  {
    id: "tanzimat-milliedebiyat",
    order: 7,
    name: { tr: "Tanzimat, Servetifünun ve Millî Edebiyat Dönemi", en: "Tanzimat, Servetifünun & National Literature Era" },
    era: "1860 – 1923",
    languageAndScript: { tr: "Geç Osmanlı & Yeni Lisan Türkçesi (Arap Yazısı)", en: "Late Ottoman & Yeni Lisan Turkish (Arabic Script)" },
    keyGenres: { tr: "Gazete, modern roman, hikâye, modern tiyatro, edebî eleştiri, deneme", en: "Journalism, modern novel, short story, drama, literary criticism" },
    historicalBackground: {
      tr: "Tanzimat reformları, özel basının doğuşu (1860) ve II. Meşrutiyet (1908) sonrasında edebiyat toplumsal modernleşme ve dilde sadeleşme mücadelesinin ana sahnesi oldu.",
      en: "Following Tanzimat reforms, private newspapers (1860), and the 1908 revolution, literature spearheaded modernization and language simplification.",
    },
    linguisticFeatures: {
      tr: "Gazetecilikle sadeleşen nesir, Servetifünun'da estetik ağırlaşma ve 1911 Genç Kalemler / Yeni Lisan hareketiyle İstanbul konuşma Türkçesinin kalıcı zaferi.",
      en: "Press-driven prose simplification, a brief ornate interlude in Servetifünun, and the lasting triumph of spoken Istanbul Turkish via 1911 Yeni Lisan.",
    },
    culturalInfluences: {
      tr: "Fransız romantizm/realizm akımları, Batı tiyatro-roman biçimleri ve 19. yy. Osmanlı sözlükçülüğü.",
      en: "European Romanticism and Realism, modern prose/drama forms, and late Ottoman lexicography.",
    },
    laterImpact: {
      tr: "Cumhuriyet dönemi romanı, öykücülüğü ve modern Türkçe nesir dilinin doğrudan temelini atmıştır.",
      en: "Directly laid the stylistic and generic groundwork for Republican Turkish fiction and prose.",
    },
    summary: {
      tr: "Şinasi'nin ilk gazetesi ve tiyatrosuyla başlayan modernleşme, Namık Kemal, Ahmet Mithat, Halit Ziya, Ömer Seyfettin ve Ziya Gökalp ile yeni bir dil ve edebiyat bilinci doğurdu.",
      en: "Modernization beginning with Şinasi culminated in the clear national prose of Ömer Seyfettin and Ziya Gökalp.",
    },
    majorAuthorsAndWorks: ["Şinasi (Şair Evlenmesi)", "Namık Kemal & Ziya Paşa", "Ahmet Mithat Efendi", "Halit Ziya Uşaklıgil", "Ömer Seyfettin & Ziya Gökalp (Genç Kalemler)"],
    sourceIds: ["tdv-genc-kalemler-1996", "lewis-1999", "ercilasun-2004"],
  },
  {
    id: "republic-contemporary-world",
    order: 8,
    name: { tr: "Cumhuriyet Dönemi & 2026 Çağdaş Türk Dünyası Edebiyatları", en: "Republican Era & Contemporary Turkic World Literatures (to 2026)" },
    era: "1923 – 2026",
    languageAndScript: { tr: "Türkiye Türkçesi (1928 Latin) & Çağdaş Türk Dilleri (Latin/Kiril/Arap)", en: "Modern Turkish (1928 Latin) & Contemporary Turkic Languages" },
    keyGenres: { tr: "Modernist ve toplumcu roman, serbest ve hece şiiri, deneme, çağdaş Türk dünyası edebiyatı", en: "Modernist & social novel, free verse, essay, global Turkic fiction" },
    historicalBackground: {
      tr: "1928 Harf Devrimi ve Cumhuriyet eğitimiyle okur kitlesi hızla genişlerken, 20. ve 21. yüzyılda Azerbaycan, Kırgızistan, Kazakistan, Özbekistan ve Tataristan edebiyatları da evrensel eserler verdi.",
      en: "Post-1928 mass literacy in Türkiye coincided with globally acclaimed literary movements across Kyrgyzstan, Kazakhstan, Azerbaijan, Uzbekistan, and Tatarstan.",
    },
    linguisticFeatures: {
      tr: "Konuşma Türkçesinin tüm anlatım imkânları, Anadolu ağızlarının edebî zenginliği (Yaşar Kemal), modernist anlatım (Tanpınar, Oğuz Atay) ve çağdaş dijital çağ dili.",
      en: "Full expressive range of spoken Turkish, Anatolian dialectal richness, modernist experimentation, and 21st-century digital-age registers.",
    },
    culturalInfluences: {
      tr: "Dünya modernizmi, toplumsal gerçekçilik, bozkır sözlü hafızasının çağdaş yeniden yorumu (Aytmatov) ve 21. yüzyıl küresel çeviri ağı.",
      en: "Global modernism, social realism, contemporary reinterpretation of steppe oral memory (Aitmatov), and international translation.",
    },
    laterImpact: {
      tr: "Türkçe ve kardeş Türk dilleri, Nobel (Orhan Pamuk, 2006) ve dünya klasikleri (Cengiz Aytmatov) aracılığıyla 2026'da küresel edebiyat sahnesinde güçlü biçimde temsil edilmektedir.",
      en: "Turkish and sister Turkic literatures maintain a vibrant global presence in 2026 through Nobel laureate Orhan Pamuk, Chingiz Aitmatov, and contemporary authors.",
    },
    summary: {
      tr: "Nâzım Hikmet, Ahmet Hamdi Tanpınar, Yaşar Kemal, Oğuz Atay, Orhan Pamuk, Cengiz Aytmatov, Muhtar Avezov ve Bahtiyar Vahabzade çağdaş Türk dünyası edebiyatının evrensel sesleridir.",
      en: "Unites modern Turkish masters with global Turkic voices such as Chingiz Aitmatov, Mukhtar Auezov, and Bakhtiyar Vahabzadeh.",
    },
    majorAuthorsAndWorks: ["Nâzım Hikmet", "Ahmet Hamdi Tanpınar", "Yaşar Kemal", "Oğuz Atay", "Orhan Pamuk", "Cengiz Aytmatov", "Muhtar Avezov"],
    sourceIds: ["yilmaz-2011", "lewis-1999", "johanson-csato-2022"],
  },
];

export const LITERARY_MASTERWORKS: LiteraryMasterwork[] = [
  {
    id: "kutadgu-bilig-work",
    title: "Kutadgu Bilig",
    author: "Yusuf Has Hacib (1017–1077)",
    period: { tr: "Karahanlı", en: "Karakhanid" },
    date: "1069–1070",
    language: { tr: "Karahanlı (Hakaniye) Türkçesi", en: "Karakhanid Turkic" },
    script: { tr: "Uygur (Viyana) ve Arap (Kahire, Fergana) harfli nüshalar", en: "Old Uyghur (Vienna) & Arabic (Cairo, Fergana) MSS" },
    manuscriptInfo: { tr: "6.645 beyit, 173 dörtlük · Viyana, Kahire ve Fergana nüshaları", en: "6,645 couplets · Vienna, Cairo, and Fergana MSS" },
    significance: {
      tr: "İslami Türk edebiyatının ilk büyük siyasetname ve ahlak mesnevisi; adalet (Kün Togdı), devlet/kut (Ay Toldı), akıl (Ögdülmiş) ve akıbet (Odgurmış) dörtlüsüyle devlet felsefesini işler.",
      en: "First major Islamic Turkic political-ethical masnavi exploring justice, fortune, intellect, and fate.",
    },
    sourceIds: ["tdv-kutadgu-2002", "erdal-2004"],
  },
  {
    id: "dlt-work",
    title: "Dîvânu Lugâti't-Türk",
    author: "Kaşgarlı Mahmud (11. yy.)",
    period: { tr: "Karahanlı", en: "Karakhanid" },
    date: "1072–1074",
    language: { tr: "Karahanlı Türkçesi (Arapça açıklamalı)", en: "Karakhanid Turkic (with Arabic commentary)" },
    script: { tr: "Harekeli Arap Yazısı", en: "Vocalized Arabic Script" },
    manuscriptInfo: { tr: "İstanbul Millet Yazma Eser Kütüphanesi (1266 tarihli tek nüsha) · UNESCO 2017", en: "Millet Manuscript Library, Istanbul (unique 1266 MS) · UNESCO 2017" },
    significance: {
      tr: "Yaklaşık 7.500 Türkçe sözcük, Oğuz–Kıpçak–Çigil–Yağma ağız karşılaştırmaları, ~290 sav, sagu-koşuk örnekleri ve bilinen ilk Türk dünyası haritasıyla karşılaştırmalı Türkoloji'nin kurucu eseridir.",
      en: "Foundational work of comparative Turkology with ~7,500 entries, dialect comparisons, early oral verse, and the earliest Turkic world map.",
    },
    sourceIds: ["unesco-diwan-2017", "erdal-2004"],
  },
  {
    id: "atabetul-hakayik",
    title: "Atebetü'l-Hakâyık",
    author: "Edib Ahmed Yüknekî",
    period: { tr: "Karahanlı", en: "Karakhanid" },
    date: "12. Yüzyıl (Semerkand nüshası: 1444)",
    language: { tr: "Karahanlı Türkçesi", en: "Karakhanid Turkic" },
    script: { tr: "Eski Uygur ve Arap harfli nüshalar", en: "Old Uyghur & Arabic scripts" },
    manuscriptInfo: { tr: "Süleymaniye Ayasofya 4012 (1444 Uygur harfli), Topkapı ve Ankara nüshaları", en: "Ayasofya 4012 (1444 Uyghur copy), Topkapı, Ankara MSS" },
    significance: {
      tr: "Bilginin değeri, dilin korunması, cömertlik ve tevazu konularını işleyen didaktik manzum eser; 1444 Semerkand nüshası Karahanlı metinlerinin Uygur yazısıyla 15. yüzyılda bile kopyalandığını kanıtlar.",
      en: "Didactic ethical verse praising knowledge and humility; its 1444 Uyghur-script copy demonstrates bi-script continuity.",
    },
    sourceIds: ["yildirim-capa-2022-atebet", "tdv-karahanlilar-2001"],
  },
  {
    id: "divan-i-hikmet",
    title: "Dîvân-ı Hikmet",
    author: "Hoca Ahmed Yesevî (ö. 1166) & Yesevî Geleneği",
    period: { tr: "Karahanlı / Yesevî Geleneği", en: "Karakhanid / Yasawi Tradition" },
    date: "12. yy. geleneği · Eldeki yazmalar: 16.–17. yy.",
    language: { tr: "Karahanlı–Orta Asya Türkçesi (geç nüshalarda Çağatay/Kıpçak katmanlı)", en: "Karakhanid–Central Asian Turkic (later Chagatai/Kipchak layers)" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "Taşkent, Kazan, İstanbul ve Londra yazmaları (12. yy. müellif hattı yoktur)", en: "Tashkent, Kazan, Istanbul & London MSS (no 12th-c. autograph)" },
    significance: {
      tr: "Türk tasavvuf halk şiirinin kurucu metin geleneğidir; dörtlük ve hece vezniyle yalın Türkçeyi Orta Asya bozkırlarından Anadolu'ya (Yunus Emre çizgisine) taşımıştır.",
      en: "Foundational Turkic Sufi verse tradition using syllabic quatrains that bridged Central Asian mysticism and Anatolian Turkish poetry.",
    },
    sourceIds: ["tdv-divan-hikmet-1994", "ercilasun-2004"],
  },
  {
    id: "kisasul-enbiya",
    title: "Kısasü'l-Enbiyâ",
    author: "Nâsırüddin bin Burhânüddin Rabgûzî",
    period: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    date: "1310",
    language: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "British Library (Londra), St. Petersburg, Bakü ve Tahran yazmaları", en: "British Library, St. Petersburg, Baku & Tehran MSS" },
    significance: {
      tr: "Harezm Türkçesinin en erken tarihli büyük mensur-manzum eseridir; peygamber kıssalarının içinde yer alan bahariye şiirleri ve canlı anlatımıyla Orta Türkçe nesrinin zirvelerindendir.",
      en: "Earliest dated monumental Khwarazmian Turkic work, blending lively prophet narratives with lyrical Turkish verse.",
    },
    sourceIds: ["ercilasun-2004", "tdv-cagatay-1993"],
  },
  {
    id: "nehcul-feradis",
    title: "Nehcü'l-Ferâdis",
    author: "Mahmud bin Ali el-Kerderî",
    period: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    date: "~1358 (Yeni Cami nüshası: 1360)",
    language: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    script: { tr: "Harekeli Arap Yazısı", en: "Vocalized Arabic Script" },
    manuscriptInfo: { tr: "Süleymaniye Kütüphanesi Yeni Cami 879 (1360), Kazan ve Kırım nüshaları", en: "Süleymaniye Yeni Cami 879 (1360) & Kazan MSS" },
    significance: {
      tr: "Dört ana bölümde kırk hadisi yalın Harezm nesriyle açıklayan temel eser; 1360 tarihli tamamen harekeli nüshası 14. yüzyıl Orta Türkçe sesbilgisini belgeleyen başlıca kaynaktır.",
      en: "Clear 14th-century Khwarazmian prose exposition of forty hadiths; its fully vocalized 1360 copy is a key phonological witness.",
    },
    sourceIds: ["tdv-nehcul-feradis-2006", "ercilasun-2004"],
  },
  {
    id: "muhabbetname",
    title: "Muhabbetnâme",
    author: "Hârezmî",
    period: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    date: "1353",
    language: { tr: "Harezm Türkçesi (Oğuz–Kıpçak izli)", en: "Khwarazmian Turkic (with Oghuz–Kipchak traits)" },
    script: { tr: "Eski Uygur (1432) ve Arap (1509) harfli nüshalar", en: "Old Uyghur (1432) & Arabic (1509) MSS" },
    manuscriptInfo: { tr: "British Library (Londra) Uygur ve Arap harfli nüshaları", en: "British Library Uyghur- and Arabic-script MSS" },
    significance: {
      tr: "Altın Orda beyi Muhammed Hoca Beg'e sunulan 11 mektupluk (nâme) lirik mesnevi; Çağatay öncesi Harezm şiir estetiğini ve çift alfabeli istinsah geleneğini belgeler.",
      en: "Lyrical 11-epistle masnavi illustrating pre-Chagatai Golden Horde court poetry in both Uyghur and Arabic scripts.",
    },
    sourceIds: ["tdv-cagatay-1993", "ercilasun-2004"],
  },
  {
    id: "codex-cumanicus-work",
    title: "Codex Cumanicus",
    author: "İtalyan Tüccarlar & Fransisken Misyonerler",
    period: { tr: "Tarihsel Kıpçak", en: "Historical Kipchak" },
    date: "13.–14. yy. (~1303–1362)",
    language: { tr: "Kuman–Kıpçak Türkçesi (Latince–Farsça–Almanca karşılıklı)", en: "Cuman–Kipchak Turkic (with Latin, Persian, German)" },
    script: { tr: "Orta Çağ Latin Yazısı", en: "Medieval Latin Script" },
    manuscriptInfo: { tr: "Biblioteca Nazionale Marciana (Venedik), 82 parşömen yaprak", en: "Biblioteca Marciana (Venice), 82 parchment folios" },
    significance: {
      tr: "Türkçenin Latin alfabesiyle kaydedilen ilk kapsamlı sözlük, dilbilgisi ve metin derlemesi; içerdiği 46 Kuman bilmecesi Türk halk edebiyatının en eski yazılı bilmece külliyatıdır.",
      en: "Earliest extensive Latin-script Turkic lexicon and grammar, containing 46 Cuman riddles—the oldest recorded Turkic riddle corpus.",
    },
    sourceIds: ["iranica-codex-cumanicus-1992", "johanson-csato-2022"],
  },
  {
    id: "muhakemetul-lugateyn-work",
    title: "Muhâkemetü'l-Lugateyn & Hamse",
    author: "Ali Şîr Nevâî (1441–1501)",
    period: { tr: "Klasik Çağatay", en: "Classical Chagatai" },
    date: "1499 (Muhâkemetü'l-Lugateyn)",
    language: { tr: "Klasik Çağatay Türkçesi", en: "Classical Chagatai Turkic" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "İstanbul, Herat, Tahran, Paris ve St. Petersburg yazmaları", en: "Istanbul, Herat, Tehran, Paris & St. Petersburg MSS" },
    significance: {
      tr: "Türkçe ile Farsçayı ses, fiil türetimi (100 Türkçe fiil örneği) ve ifade inceliği bakımından karşılaştıran klasik dilbilim savunusu; Çağataycayı yüzyıllarca süren yüksek edebiyat standardı yaptı.",
      en: "Landmark comparative defense of Turkic's expressive and derivational richness vis-à-vis Persian, canonizing Classical Chagatai.",
    },
    sourceIds: ["tdv-cagatay-1993", "johanson-csato-2022"],
  },
  {
    id: "baburname-work",
    title: "Bâbürnâme (Vekāyi')",
    author: "Zahîrüddîn Muhammed Bâbür (1483–1530)",
    period: { tr: "Klasik Çağatay", en: "Classical Chagatai" },
    date: "16. Yüzyıl (1494–1529 olayları)",
    language: { tr: "Klasik Çağatay Türkçesi (yalın nesir)", en: "Classical Chagatai Turkic (plain prose)" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "Haydarabad, Elphinstone ve Londra yazmaları (R. R. Arat & W. M. Thackston çevirileri)", en: "Hyderabad & Elphinstone MSS" },
    significance: {
      tr: "Türk edebiyatının en ünlü otobiyografik hatıratı; Fergana'dan Kabil ve Hindistan'a uzanan coğrafyanın flora, fauna, tarih ve dil çeşitliliğini süssüz ve akıcı Çağatay nesriyle belgeler.",
      en: "Renowned imperial autobiography documenting Central Asia and India in lucid, realistic Chagatai prose.",
    },
    sourceIds: ["tdv-baburname", "tdv-cagatay-1993"],
  },
  {
    id: "dede-korkut",
    title: "Kitâb-ı Dede Korkut",
    author: "Anonim Oğuz Sözlü Geleneği",
    period: { tr: "Eski Anadolu / Oğuz", en: "Old Anatolian / Oghuz" },
    date: "Yazıya geçiriliş: 15.–16. yy.",
    language: { tr: "Eski Oğuz (Anadolu–Azerbaycan) Türkçesi", en: "Old Oghuz Turkic" },
    script: { tr: "Harekeli Arap Yazısı", en: "Vocalized Arabic Script" },
    manuscriptInfo: { tr: "Dresden (12 boy), Vatikan (6 boy) ve Günbed nüshaları · UNESCO 2018", en: "Dresden, Vatican, and Gonbad MSS · UNESCO 2018" },
    significance: {
      tr: "Destandan halk hikâyeciliğine geçişin başyapıtı; Oğuz boylarının sözlü kültür hafızasını, atasözlerini ve nazım-nesir anlatımını yaşatır.",
      en: "Masterpiece bridging heroic epic and folk narrative in the Oghuz world.",
    },
    sourceIds: ["unesco-dede-qorqud-2018", "johanson-csato-2022"],
  },
  {
    id: "yunus-emre-divan",
    title: "Risâletü'n-Nushiyye ve Divan",
    author: "Yunus Emre (~1240–1320)",
    period: { tr: "Eski Anadolu Türkçesi", en: "Old Anatolian Turkish" },
    date: "13.–14. Yüzyıl (Risâletü'n-Nushiyye: 1307–1308)",
    language: { tr: "Eski Anadolu Türkçesi", en: "Old Anatolian Turkish" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "Fatih, Karaman ve Yahya Efendi yazmaları", en: "Fatih, Karaman, and Istanbul MSS" },
    significance: {
      tr: "Anadolu Türkçesini duru, yalın ve derin bir tasavvuf ve insan sevgisi şiir diline dönüştüren kurucu şair; hem hece hem aruzla Türkçe şiirin yolunu açmıştır.",
      en: "Foundational poet who transformed Anatolian Turkish into an enduring lyrical language of humanism and mysticism.",
    },
    sourceIds: ["ercilasun-2004", "johanson-csato-2022"],
  },
  {
    id: "fuzuli-leyla",
    title: "Leylâ vü Mecnûn ve Türkçe Divan",
    author: "Fuzûlî (~1483–1556)",
    period: { tr: "Klasik Divan / Azerî–Osmanlı", en: "Classical Divan" },
    date: "16. Yüzyıl (1535)",
    language: { tr: "Batı Oğuz (Azerî–Osmanlı) Türkçesi", en: "West Oghuz (Azerbaijani–Ottoman)" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "İstanbul, Bakü, Londra ve Tahran kütüphanelerinde yüzlerce yazma", en: "Hundreds of MSS in Istanbul, Baku, London, Tehran" },
    significance: {
      tr: "Türkçe, Farsça ve Arapça divan sahibi Fuzûlî, klasik Türk şiirinin lirizm zirvesi ve Anadolu–Azerbaycan ortak edebî köprüsüdür.",
      en: "Trilingual master representing the lyrical zenith of classical West Oghuz poetry.",
    },
    sourceIds: ["tdv-fuzuli-1996"],
  },
  {
    id: "evliya-seyahatname",
    title: "Seyahatnâme (10 Cilt)",
    author: "Evliya Çelebi (1611–1682)",
    period: { tr: "Osmanlı Klasik Nesri", en: "Ottoman Classical Prose" },
    date: "17. Yüzyıl",
    language: { tr: "Osmanlı Türkçesi (yerel ağız ve dil örnekleriyle)", en: "Ottoman Turkish (with dialectal samples)" },
    script: { tr: "Arap Yazısı", en: "Arabic Script" },
    manuscriptInfo: { tr: "Topkapı Sarayı Bağdat Köşkü & Süleymaniye yazmaları", en: "Topkapı Palace & Süleymaniye MSS" },
    significance: {
      tr: "Anadolu, Balkanlar, Kafkasya, Kırım ve Orta Doğu dilleri, ağızları, söz varlığı ve gündelik kültürü için 17. yüzyılın eşsiz dilbilimsel tanıklığıdır.",
      en: "Unparalleled 17th-century linguistic, dialectological, and cultural travelogue across Eurasia.",
    },
    sourceIds: ["johanson-csato-2022", "ercilasun-2004"],
  },
  {
    id: "aytmatov-gun-olur",
    title: "Gün Olur Asra Bedel / Cengiz Aytmatov Külliyatı",
    author: "Cengiz Aytmatov (1928–2008)",
    period: { tr: "Çağdaş Türk Dünyası", en: "Contemporary Turkic World" },
    date: "1980",
    language: { tr: "Kırgızca / Rusça (çift dilli üretim)", en: "Kyrgyz / Russian" },
    script: { tr: "Kiril", en: "Cyrillic" },
    manuscriptInfo: { tr: "170'i aşkın dile çevrilmiş uluslararası külliyat", en: "Translated into 170+ languages worldwide" },
    significance: {
      tr: "Bozkır sözlü hafızasını ('mankurt' metaforu, Nayman Ana) modern dünya romanına taşıyan çağdaş Türk dünyası klasiğidir.",
      en: "Contemporary Turkic world classic carrying steppe oral memory into world literature.",
    },
    sourceIds: ["johanson-csato-2022"],
  },
];
