export interface RunicInscription {
  id: string;
  name: { tr: string; en: string };
  date: string;
  location: { tr: string; en: string };
  authorOrPatron: { tr: string; en: string };
  scriptVariant: { tr: string; en: string };
  discoveryAndDecipherment: { tr: string; en: string };
  historicalContext: { tr: string; en: string };
  grammarNotes: { tr: string; en: string };
  historicalContent: { tr: string; en: string };
  linguisticImportance: { tr: string; en: string };
  excerptOriginal: string;
  excerptTransliteration: string;
  excerptTranslation: { tr: string; en: string };
  modernExplanation: { tr: string; en: string };
  sourceIds: string[];
}

export const RUNIC_INSCRIPTIONS: RunicInscription[] = [
  {
    id: "coyr",
    name: { tr: "Çoyr (Choyr) Yazıtı", en: "Choyr Inscription" },
    date: "682 – 691",
    location: { tr: "Dornogovi / Çoyr, Moğolistan (Ulan Batur Müzesi)", en: "Dornogovi / Choyr, Mongolia (Ulaanbaatar Museum)" },
    authorOrPatron: { tr: "Tun Bilge & Tun Yegen Erkin anısına / Yazıcı: Toluk", en: "For Tun Bilge & Tun Yegen Erkin / Scribe: Toluk" },
    scriptVariant: { tr: "Erken Orhon Runiform (6 satır, insan heykeli üzerinde)", en: "Early Orkhon Runiform (6 lines on an anthropomorphic statue)" },
    discoveryAndDecipherment: {
      tr: "1928'de Moğolistan'ın Çoyr bölgesinde tespit edildi; S. E. Malov, S. G. Klyaştornıy, Osman Fikri Sertkaya (1998) ve F. Sema Barutcu Özönder tarafından neşredilerek İkinci Göktürk Kağanlığı'nın kuruluş on yılına tarihlendi.",
      en: "Found in Choyr (Mongolia) in 1928; critically edited by Klyashtorny, Osman Fikri Sertkaya (1998), and Barutcu Özönder, dating to the founding decade of the Second Khaganate.",
    },
    historicalContext: {
      tr: "İlteriş Kutluk Kağan'ın 682'de İkinci Türk Kağanlığı'nı yeniden kurduğu yıllarda ona katılan beylerin bağlılığını belgeleyen bilinen en erken tarihli Göktürk harfli taş anıttır.",
      en: "Oldest reliably dated Old Turkic runiform stone inscription, documenting allegiance to Ilterish Qutlugh Khagan during the 682–691 restoration.",
    },
    grammarNotes: {
      tr: "Erken runik imla (örn. ünlü yazımındaki tutumluluk), -kA yönelme eki (Elteriş qağanqa), -(X)p/-(X)n zarf-fiilleri ve 'ırk' (talih/fal) sözcüğünün en erken epigrafik tanıklığı.",
      en: "Early runiform orthography, dative -kA (Elteriş qağanqa), and the earliest epigraphic attestation of 'ırk' (fortune/omen).",
    },
    historicalContent: {
      tr: "İlteriş Kağan'a tâbi olma çağrısı, üçüncü ayın yedisinde dünyadan (attan davardan) ayrılış kaydı ve yazıcı Toluk'un kolofonu yer alır.",
      en: "Calls for allegiance to Ilterish Khagan, records a departure on the 7th day of the 3rd month, and concludes with scribe Toluk's colophon.",
    },
    linguisticImportance: {
      tr: "Kül Tigin ve Bilge Kağan'dan yaklaşık kırk yıl önce dikilmiş olması, Göktürk yazı sisteminin 7. yüzyıl sonunda zaten oturmuş olduğunu kanıtlar.",
      en: "Predating the major Orkhon stelae by ~40 years, it proves the runiform system was already well established by the late 7th century.",
    },
    excerptOriginal: "𐱃𐰆𐰞𐰆𐰴 𐰉𐰃𐱅𐰃𐰓𐰃𐰢",
    excerptTransliteration: "Toluk bitidim (devamı: ırk açu ayğıl baŋa)",
    excerptTranslation: {
      tr: "Ben Toluk yazdım (bana baht açıklığı dile).",
      en: "I, Toluk, wrote it (wish me good fortune).",
    },
    modernExplanation: {
      tr: "Eski Türkçe 'biti-' (yazmak) fiili 1. tekil şahıs geçmiş zaman eki (-dim) ile çekimlenmiştir; modern Türkçede 'bitik/betik' (kitap/mektup) kökünde yaşar.",
      en: "Old Turkic verb 'biti-' (to write) inflected in 1st singular past (-dim); survives in the literary root 'betik'.",
    },
    sourceIds: ["sertkaya-coyr-1998", "tekin-orhon-grameri", "erdal-2004"],
  },
  {
    id: "tonyukuk",
    name: { tr: "Tonyukuk (Tunyukuk) Yazıtı (I–II)", en: "Tonyukuk Inscription (I–II)" },
    date: "~720 – 726",
    location: { tr: "Bayn Tsokto, Tula Vadisi (Moğolistan)", en: "Bain Tsokto, Tuul Valley (Mongolia)" },
    authorOrPatron: { tr: "Bilge Tonyukuk (Devlet danışmanı / bizzat kendi kaleminden)", en: "Bilge Tonyukuk (Chief statesman, first-person author)" },
    scriptVariant: { tr: "Orhon Runiform (iki dört yüzlü dikilitaş, toplam 62 satır)", en: "Orkhon Runiform (twin four-sided stelae, 62 lines total)" },
    discoveryAndDecipherment: {
      tr: "1897'de Yelizaveta Klements tarafından Bayn Tsokto'da keşfedildi; W. Radloff (1899), V. Thomsen, Muharrem Ergin ve Talat Tekin (1994) tarafından yayımlandı.",
      en: "Discovered in 1897 by Elizaveta Klements at Bain Tsokto; edited by Radloff (1899), Thomsen, and Talat Tekin (1994).",
    },
    historicalContext: {
      tr: "İlteriş, Kapgan ve Bilge Kağan dönemlerinin başstratejisti Tonyukuk tarafından sağlığında diktirilen, Türk tarihindeki ilk kapsamlı siyasal hatırat ve strateji metnidir.",
      en: "Commissioned during Tonyukuk's lifetime as the chief advisor to Ilterish, Qapaghan, and Bilge Khagan—the earliest Turkic political memoir.",
    },
    grammarNotes: {
      tr: "Birinci tekil şahıs anlatımı ('ben özüm'), -sAr şart kipi, yalın ve özlü sözdizimi ile atasözü kalıpları ('yuyqa erikli topulğalı uçuz...') içerir.",
      en: "First-person narrative ('ben özüm'), conditional -sAr clauses, concise rhetoric, and attested Old Turkic proverbs.",
    },
    historicalContent: {
      tr: "İkinci Kağanlığın 682'de Çin egemenliğinden kurtuluşu, Ötüken'in stratejik savunması, Kırgız, Türgiş, Oğuz ve Soğd seferlerini anlatır.",
      en: "Details the 682 liberation from Tang rule, defense of Ötüken, and campaigns against the Kyrgyz, Türgesh, Oghuz, and Sogdians.",
    },
    linguisticImportance: {
      tr: "Kül Tigin ve Bilge Kağan'daki saray hitabetinden farklı olarak canlı bir konuşma-hatırat üslubu ve zengin bir askerî-coğrafi terim hazinesi sunar.",
      en: "Contrasts with imperial court rhetoric by preserving a vivid memoir style and rich military-geographic terminology.",
    },
    excerptOriginal: "𐰋𐰃𐰠𐰏𐰀 𐱃𐰆𐰪𐰸𐰸 𐰋𐰀𐰤 𐰇𐰔𐰇𐰢",
    excerptTransliteration: "Bilge Tuñuquq ben özüm (devamı: Tabğaç eliŋe qılıntım)",
    excerptTranslation: {
      tr: "Bilge Tonyukuk'um ben kendim (Çin ülkesinde doğdum/yetiştim).",
      en: "I myself am Bilge Tonyukuk (I was born/raised in the realm of Tabgač).",
    },
    modernExplanation: {
      tr: "Runik metinde 'ñ' (ny) sesi özel bir damak genizsili işaretle (𐰪) yazılır; 'ben özüm' (bizzat ben) vurgusu Eski Türkçede özne pekiştirmesinin tipik örneğidir.",
      en: "Uses the palatal nasal glyph 𐰪 (ñ) in Tuñuquq; 'ben özüm' (I myself) exemplifies Old Turkic emphatic pronominal phrasing.",
    },
    sourceIds: ["tekin-1991-1995", "tekin-orhon-grameri", "erdal-2004"],
  },
  {
    id: "kul-tigin",
    name: { tr: "Kül Tigin Yazıtı", en: "Kul Tigin Inscription" },
    date: "732",
    location: { tr: "Koşo Çaydam, Orhon Vadisi (Moğolistan)", en: "Khöshöö Tsaidam, Orkhon Valley (Mongolia)" },
    authorOrPatron: { tr: "Bilge Kağan (emreden) / Yollug Tigin (yazan ve yirmi günde kazıyan)", en: "Bilge Khagan (patron) / Yollug Tigin (author)" },
    scriptVariant: { tr: "Klasik Orhon Runiform (3,75 m mermer/kireçtaşı stel; batı yüzü Çince)", en: "Classical Orkhon Runiform (3.75 m stele; Chinese text on west face)" },
    discoveryAndDecipherment: {
      tr: "1889'da N. M. Yadrintsev tarafından Orhon Vadisi'nde keşfedildi; Danimarkalı dilbilimci Vilhelm Thomsen 15 Aralık 1893'te alfabeyi çözerek 'Teŋri' ve 'Türk' sözcüklerini ilk okunan anahtarlar olarak duyurdu.",
      en: "Discovered in 1889 by N. M. Yadrintsev; deciphered on Dec 15, 1893 by Vilhelm Thomsen, with 'Teŋri' and 'Türk' as breakthrough words.",
    },
    historicalContext: {
      tr: "Bilge Kağan, 731'de ölen kardeşi ve başkomutanı Kül Tigin adına 732'de bu anıtı diktirdi. Batı yüzündeki Çince metin, dönemin Tang İmparatoru Xuanzong'un taziye mesajıdır.",
      en: "Erected by Bilge Khagan in 732 to honor his brother and general Kul Tigin (d. 731), paired with a Tang imperial condolence inscription on the west face.",
    },
    grammarNotes: {
      tr: "Klasik Eski Türkçenin standart ölçütüdür: kalın/ince ünsüz uyumu kusursuzdur; söz içi ve sonu /d/ sesi korunur (adaq, edgü, bodun); -mIş ve -dI zaman ayrımları nettir.",
      en: "Benchmark of Classical Old Turkic: consistent back/front consonant harmony, retention of intervocalic/final /d/ (adaq, bodun), and clear aspectual contrasts.",
    },
    historicalContent: {
      tr: "Evrenin yaratılışı ('Üze kök teŋri asra yağız yer qılıntuqda...'), Bumin ve İstemi'nin devlet kuruluşu, elli yıllık Çin esareti, bağımsızlık uyarısı ve Kül Tigin'in savaşları anlatılır.",
      en: "Opens with Turkic cosmogony, recounts Bumin and Istämi's founding of the realm, warns against Tang assimilation, and chronicles Kul Tigin's campaigns.",
    },
    linguisticImportance: {
      tr: "Türk dilinin yazılı tarihinin temel taşıdır; gelişmiş mecaz, paralellik ve siyasal hitabet düzeyi, yazıt öncesi köklü bir sözlü edebiyat geleneğini kanıtlar.",
      en: "Cornerstone of attested Turkic linguistics; its rhetorical parallelism proves a deep pre-existing oral literary tradition.",
    },
    excerptOriginal: "𐱅𐰭𐰼𐰃 𐱅𐰀𐰏 𐱅𐰭𐰼𐰃𐰓𐰀 𐰉𐰆𐰞𐰢𐱁 𐱅𐰇𐰼𐰰 𐰋𐰃𐰠𐰏𐰀 𐰴𐰍𐰣",
    excerptTransliteration: "Teŋri teg teŋride bolmış Türk Bilge Qağan (Güney 1)",
    excerptTranslation: {
      tr: "Göğe benzer, gökte olmuş Türk Bilge Kağan.",
      en: "Heaven-like, heaven-conceived Turkic Bilge Khagan.",
    },
    modernExplanation: {
      tr: "Bu satır (KT Güney 1) kağanlık meşruiyetinin göksel kaynağını ('Teŋri') ifade eder; 'Türk' sözcüğü burada ilk kez runik harflerle resmî siyasal-etnik kimlik olarak belgelenir.",
      en: "Opening formula of KT South 1 expressing heavenly mandate ('Teŋri') and directly attesting the ethnonym 'Türk' in Old Turkic runiform.",
    },
    sourceIds: ["tdv-thomsen-2012", "unesco-orkhon-2004", "tekin-1991-1995", "tekin-orhon-grameri"],
  },
  {
    id: "bilge-kagan",
    name: { tr: "Bilge Kağan Yazıtı", en: "Bilge Khagan Inscription" },
    date: "735",
    location: { tr: "Koşo Çaydam, Orhon Vadisi (Moğolistan)", en: "Khöshöö Tsaidam, Orkhon Valley (Mongolia)" },
    authorOrPatron: { tr: "Tenri Kağan (oğlunun emriyle) / Yollug Tigin (bir ay dört günde yazan)", en: "Commissioned by Bilge's son / Author: Yollug Tigin" },
    scriptVariant: { tr: "Klasik Orhon Runiform (doğu, kuzey ve güney yüzleri)", en: "Classical Orkhon Runiform (East, North, and South faces)" },
    discoveryAndDecipherment: {
      tr: "1889'da Kül Tigin anıtının yaklaşık 1 km güneyinde bulundu; 1893'te Vilhelm Thomsen tarafından çözümlendi ve 2004'te Orhon Vadisi UNESCO Dünya Mirası kapsamına alındı.",
      en: "Discovered in 1889 ~1 km south of Kul Tigin; deciphered by Thomsen in 1893 and protected within the 2004 UNESCO Orkhon Valley World Heritage site.",
    },
    historicalContext: {
      tr: "734'te ölen Bilge Kağan'ın anısına 735'te dikildi. Kül Tigin anıtıyla paralel tarih anlatısına ek olarak 731–734 arası olayları ve kağanın halkına karşı sosyal sorumluluk bilançosunu verir.",
      en: "Erected in 735 after Bilge Khagan's death (734), paralleling Kul Tigin while extending the chronicle through 734 and detailing state welfare duties.",
    },
    grammarNotes: {
      tr: "Kül Tigin metniyle karşılaştırıldığında aynı yazıcı (Yollug Tigin) tarafından kaleme alınan varyant biçimler ve zengin ettirgen/geçişli fiil yapıları ('tirgürtüm', 'bay qıltım') görülür.",
      en: "Authored by the same scribe (Yollug Tigin), providing valuable comparative variants and causative/factitive verbal constructions.",
    },
    historicalContent: {
      tr: "Dağılan halkı toplama, çıplak halkı giydirme, yoksulu zengin etme, az halkı çoğaltma ilkeleriyle erken Türk sosyal devlet ve 'töre' anlayışını özetler.",
      en: "Articulates early Turkic welfare and 'töre' (customary law) governance: uniting scattered subjects, clothing the naked, and enriching the poor.",
    },
    linguisticImportance: {
      tr: "Kül Tigin metnindeki aşınmış satırların onarılmasını sağlamış, Eski Türkçenin siyasal ve toplumsal söz varlığını ('bodun', 'el', 'törü', 'bay', 'çıgañ') bütüncül biçimde korumuştur.",
      en: "Enables textual restoration of eroded passages in Kul Tigin and preserves core Old Turkic political vocabulary (bodun, el, törü).",
    },
    excerptOriginal: "𐰖𐰞𐰭 𐰉𐰆𐰑𐰣𐰍 𐱃𐰆𐰣𐰞𐰍 𐰲𐰍𐰪 𐰉𐰆𐰑𐰣𐰍 𐰉𐰖 𐰴𐰞𐱃𐰢",
    excerptTransliteration: "Yalıŋ bodunığ tonlığ, çıgañ bodunığ bay qıltım (Doğu 23)",
    excerptTranslation: {
      tr: "Çıplak milleti giyimli, yoksul milleti zengin kıldım.",
      en: "I made the naked nation clothed, and the poor nation wealthy.",
    },
    modernExplanation: {
      tr: "Eski Türkçe 'ton' (giysi/don), 'çıgañ' (yoksul), 'bodun' (halk/millet) ve 'qıl-' (etmek/kılmak) sözcükleri, 8. yüzyıldaki toplumsal refah idealini kısa ve ritmik bir paralellikle ifade eder.",
      en: "Uses Old Turkic 'ton' (garment), 'çıgañ' (poor), 'bodun' (people), and 'qıl-' (make) in a balanced parallel clause defining ruler responsibility.",
    },
    sourceIds: ["tekin-1991-1995", "tekin-orhon-grameri", "unesco-orkhon-2004"],
  },
  {
    id: "yenisei-inscriptions",
    name: { tr: "Yenisey Yazıtları (Elegeş I, Uyuk-Tarlak, Altın-Köl vb.)", en: "Yenisei Inscriptions (Elegest I, Uyuk-Tarlak, Altın-Köl)" },
    date: "8.–10. Yüzyıl",
    location: { tr: "Yukarı Yenisey Havzası (Hakasya ve Tuva)", en: "Upper Yenisei Basin (Khakassia & Tuva)" },
    authorOrPatron: { tr: "Yenisey Kırgız beyleri, yerel yöneticiler ve boy ileri gelenleri", en: "Yenisei Kyrgyz nobles and local elites" },
    scriptVariant: { tr: "Yenisey Runiform Varyantı (kapalı /ė/ dahil ek bölgesel işaretler)", en: "Yenisei Runiform Variant (includes distinct closed /ė/ sign)" },
    discoveryAndDecipherment: {
      tr: "1721–1722'de D. G. Messerschmidt ve P. J. von Strahlenberg tarafından Avrupa bilim dünyasına tanıtılan ilk Türk runik taşlarıdır; bugün 150'yi aşkın mezar steli bilinmektedir.",
      en: "First Old Turkic runic stones reported to European scholarship in 1721–1722 by Messerschmidt and Strahlenberg; over 150 funerary stelae are now cataloged.",
    },
    historicalContext: {
      tr: "Yenisey Kırgız Kağanlığı ve Güney Sibirya bozkır beylerinin mezar anıtlarıdır; devlet kroniği yerine ölen kişinin ağzından söylenen bireysel ağıtlardır.",
      en: "Funerary epitaphs of the Yenisei Kyrgyz sphere; unlike Orkhon state chronicles, they are personal elegies spoken in the voice of the deceased.",
    },
    grammarNotes: {
      tr: "Kapalı /ė/ (𐰅) işaretinin sistemli kullanımı, -(I)mA yönelme/iyelik biçimleri ('künimke ayımka'), 'bökmedim' (doyamadım) ve 'adırıltım' (ayrıldım) ağıt kalıpları tipiktir.",
      en: "Distinctive use of the closed /ė/ sign (𐰅), elegiac formulas ('bökmedim' 'I could not get enough of', 'adırıltım' 'I parted from').",
    },
    historicalContent: {
      tr: "Ölen beyin adı, unvanı, yaşı, devletine hizmeti, ailesi (eşi, oğulları) ve güneşe-aya doyamadan dünyadan ayrılış hüznünü işler.",
      en: "Records the deceased's name, rank, age, heroic deeds, and sorrow at parting from spouse, children, homeland, sun, and moon.",
    },
    linguisticImportance: {
      tr: "Eski Türkçenin yalnızca Orhon saray dilinden ibaret olmadığını, Güney Sibirya'da ağıt (sagu) üslubuyla bölgesel bir yazı dilinin yaşadığını gösterir.",
      en: "Demonstrates regional literary diversity in Old Turkic beyond the Orkhon court, preserving an early written elegiac (sagu) genre.",
    },
    excerptOriginal: "𐰀𐰼 𐰀𐰼𐰓𐰀𐰢𐰃𐰢 𐰇𐰲𐰇𐰤",
    excerptTransliteration: "Er erdemim üçün... (devamı: künimke ayımka adırıltım)",
    excerptTranslation: {
      tr: "Erkeklik/yiğitlik erdemim için... (günümden, ayımdan ayrıldım).",
      en: "For my manly valor... (I parted from my sun and my moon).",
    },
    modernExplanation: {
      tr: "'Er erdemi' (yiğitlik/fazilet) Yenisey mezar taşlarının en sık tekrarlanan ahlaki değeridir; 'adırıl-' fiili bugünkü Türkçede d > y ses değişimiyle 'ayrıl-' biçimine evrilmiştir.",
      en: "'Er erdemi' (valor/virtue) is the defining ethical motif of Yenisei stelae; Old Turkic 'adırıl-' evolved via d > y into modern Turkish 'ayrıl-'.",
    },
    sourceIds: ["brill-etlo-runiform", "tekin-yazim-1997", "erdal-2004"],
  },
  {
    id: "talas-inscriptions",
    name: { tr: "Talas ve Yedisu Runik Yazıtları (Talas I–XII)", en: "Talas & Semirechye Runic Inscriptions" },
    date: "8.–10. Yüzyıl",
    location: { tr: "Talas Vadisi (Kırgızistan) – Güney Kazakistan", en: "Talas Valley (Kyrgyzstan) & Southern Kazakhstan" },
    authorOrPatron: { tr: "Türgiş / Karluk sahasındaki yerel beyler ve topluluklar", en: "Local Türgesh / Karluk communities" },
    scriptVariant: { tr: "Talas Runiform Varyantı (dere taşları ve dört yüzlü ağaç çubuk üzerinde)", en: "Talas Runiform Variant (river boulders and a four-sided wooden stick)" },
    discoveryAndDecipherment: {
      tr: "1896'dan itibaren V. A. Kallaur, H. Heikel ve S. E. Malov tarafından belgelendi; çağdaş dönemlerde R. Alimov (2013) ve Erhan Aydın tarafından yeni okumaları yayımlandı.",
      en: "Documented since 1896 by Kallaur, Heikel, and Malov, with updated editions by R. Alimov (2013) and Erhan Aydın.",
    },
    historicalContext: {
      tr: "Orhon ve Yenisey'in binlerce kilometre batısında, Batı Türkistan (Yedisu–Talas) hattında runiform yazının taşlar ve ahşap üzerine işlendiğini kanıtlayan epigrafik külliyattır.",
      en: "Proves the western spread of Old Turkic runiform literacy thousands of kilometers west of Orkhon into Semirechye and Western Turkestan.",
    },
    grammarNotes: {
      tr: "Kısa mezar/anma cümleleri, kişi adları (Qara Bars, Qara Çor) ve bölgesel imla özellikleri taşır; bazı harf biçimleri Yenisey varyantıyla ortaktır.",
      en: "Features concise commemorative clauses, Turkic personal names (Qara Bars, Qara Çor), and paleographic links to the Yenisei variant.",
    },
    historicalContent: {
      tr: "Talas-1'de Qara Bars, Talas-2'de Qara Çor gibi beylerin anılması; Talas-3 ve 4'te geride kalan eş ('qara tul') ve oğulların üzüntüsü ile ahşap çubuk üzerindeki kısa kayıtlar yer alır.",
      en: "Commemorates local figures such as Qara Bars (Talas-1) and Qara Çor (Talas-2), along with bereavement notes ('qara tul') and the famous inscribed wooden stick.",
    },
    linguisticImportance: {
      tr: "Runik yazının yalnızca Moğolistan'la sınırlı kalmayıp Batı Türkistan'daki Karluk/Türgiş coğrafyasında da gündelik ve anıtsal kullanımda olduğunu gösterir.",
      en: "Confirms runiform literacy was active in Western Turkestan across Karluk and Türgesh territories on both stone and wood.",
    },
    excerptOriginal: "𐰴𐰺𐰀 𐰉𐰺𐰽",
    excerptTransliteration: "Qara Bars (Talas-1/3; ayrıca Talas-2: Qara Çor; Talas-3: qara tul)",
    excerptTranslation: {
      tr: "Kara Bars (Talas-1 yazıtında geçen Türk kişi adı ve unvanı).",
      en: "Qara Bars (personal name attested in Talas-1/3; cf. Qara Çor in Talas-2).",
    },
    modernExplanation: {
      tr: "Talas taşları aşınmış olduğu için tüm satırlar üzerinde farklı okumalar tartışılır; 'Qara Bars' ve 'Qara Çor' gibi adlar Batı Türkistan Türk onomastiğinin güvenilir belgeleridir.",
      en: "Due to stone weathering, readings of longer clauses vary among epigraphers; personal names like Qara Bars and Qara Çor are securely attested.",
    },
    sourceIds: ["brill-etlo-runiform", "tdv-thomsen-2012", "erdal-2004"],
  },
  {
    id: "sine-usu",
    name: { tr: "Şine Usu (Moyan Çor) Yazıtı", en: "Shine Usu (Bayan Chor) Inscription" },
    date: "759 – 760",
    location: { tr: "Şine Usu Gölü çevresi, Bulgan (Moğolistan)", en: "Near Shine Usu Lake, Bulgan (Mongolia)" },
    authorOrPatron: { tr: "Uygur Kağanı Moyan Çor / Bayan Çor (El Etmiş Bilge Kağan)", en: "Uyghur Khagan Bayan Chor (El Etmiş Bilge Khagan)" },
    scriptVariant: { tr: "Orhon Runiform (Uygur Kağanlığı dönemi, 4 yüzlü anıt)", en: "Orkhon Runiform (Uyghur Khaganate era, 4-sided stele)" },
    discoveryAndDecipherment: {
      tr: "1909'da Fin dilbilimci G. J. Ramstedt tarafından keşfedildi ve 1913'te yayımlandı; Türkiye'de Hüseyin Namık Orkun, Talat Tekin ve Erhan Aydın tarafından işlendi.",
      en: "Discovered in 1909 by Finnish scholar G. J. Ramstedt (published 1913); edited in Türkiye by Orkun, Tekin, and Aydın.",
    },
    historicalContext: {
      tr: "744'te İkinci Göktürk Kağanlığı'nın yerini alan Ötüken Uygur Kağanlığı'nın kuruluşunu, Dokuz Oğuz–On Uygur birliğini ve 755 An Lushan isyanındaki Tang–Uygur ilişkilerini anlatır.",
      en: "Chronicles the rise of the Ötüken Uyghur Khaganate after 744, the Toquz Oghuz–On Uyghur confederation, and Tang–Uyghur relations.",
    },
    grammarNotes: {
      tr: "Göktürk yazıtlarıyla büyük ölçüde aynı Orhon Türkçesi dilbilgisini kullanır; ancak Uygur dönemine özgü ses ve sözcük yenilikleri ('On Uyğur', 'Toquz Oğuz') belirginleşir.",
      en: "Largely shares Orkhon Turkic grammar while signaling early Uyghur-era lexical and political terminology.",
    },
    historicalContent: {
      tr: "Kağanın Orhon ve Selenge boylarında kurduğu şehirleri (Baybalık), Karluk ve Kırgız seferlerini ve Uygur Kağanlığı'nın siyasal hâkimiyetini belgeler.",
      en: "Documents urban foundations along the Selenge/Orkhon (Baybalık) and campaigns against the Karluks and Kyrgyz.",
    },
    linguisticImportance: {
      tr: "Göktürk Kağanlığı yıkıldıktan sonra da Göktürk runik alfabesinin Uygur Kağanlığı tarafından resmî devlet yazısı olarak sürdürüldüğünü gösteren en güçlü epigrafik köprüdür.",
      en: "Crucial epigraphic bridge proving the Uyghur Khaganate continued using the Old Turkic runiform script as an official state medium after 744.",
    },
    excerptOriginal: "𐰆𐰣 𐰆𐰖𐰍𐰆𐰺",
    excerptTransliteration: "On Uyğur (devamı: Toquz Oğuz üze yüz yıl olurup...)",
    excerptTranslation: {
      tr: "On Uygur (ve Dokuz Oğuz üzerinde yüz yıl hüküm sürüp...).",
      en: "Ten Uyghurs (and Nine Oghuz, having reigned for a hundred years...).",
    },
    modernExplanation: {
      tr: "Uygurların hem Orhon runik harflerini hem de Soğd kökenli Eski Uygur alfabesini eşzamanlı kullanması, Eski Türkçenin Göktürkten Uygura kesintisiz dil devamlılığını kanıtlar.",
      en: "Demonstrates direct linguistic continuity from Göktürk to Uyghur Old Turkic before the full shift to vertical Sogdian-Uyghur manuscripts.",
    },
    sourceIds: ["tekin-orhon-grameri", "erdal-2004", "tasagil-2023"],
  },
];
