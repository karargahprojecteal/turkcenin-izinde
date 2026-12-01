export interface LanguageAcademicMetadata {
  subgroup: { tr: string; en: string };
  standardization: { tr: string; en: string };
  historicalDevelopment: { tr: string; en: string };
  relations: { tr: string; en: string };
  sourceIds: string[];
}

export interface ClassificationDebateItem {
  id: string;
  topic: { tr: string; en: string };
  positions: { tr: string; en: string };
  scholars: string;
  sourceIds: string[];
}

export interface TerminologyDistinctionItem {
  term: { tr: string; en: string };
  definition: { tr: string; en: string };
  example: { tr: string; en: string };
}

export const TERMINOLOGY_DISTINCTION: TerminologyDistinctionItem[] = [
  {
    term: { tr: "Dil (Bağımsız Türk Dilleri)", en: "Language (Distinct Turkic Languages)" },
    definition: {
      tr: "Tarihsel ayrışma, ses-biçim farklılıkları, karşılıklı anlaşılabilirlik sınırları ve çoğu zaman ayrı yazı/standart gelenekleriyle tanımlanan akraba dillerdir. Uluslararası dilbilimde (Johanson, Tekin) çağdaş Türk lehçeleri tek bir Türkiye Türkçesinin alt ağızları değil, Türk dil ailesinin üyesi akraba dillerdir.",
      en: "Genetically related members of the Turkic family differentiated by historical divergence, phonology/morphology, mutual intelligibility limits, and literary standards—not mere dialects of Modern Turkish.",
    },
    example: {
      tr: "Türkiye Türkçesi, Kazakça, Özbekçe, Sahaca ve Çuvaşça aynı aileden ayrı Türk dilleridir.",
      en: "Turkish, Kazakh, Uzbek, Sakha, and Chuvash are distinct sister languages within Turkic.",
    },
  },
  {
    term: { tr: "Lehçe / Şive (Ekol Farkı)", en: "Dialect / Branch (Terminological Schools)" },
    definition: {
      tr: "Türkiye'deki geleneksel Türkoloji ekolünde 'lehçe' çok erken ayrılmış kollar (Çuvaşça, Sahaca), 'şive' ise yakın kollar (Kazakça, Özbekçe) için kullanılırken; uluslararası dilbilimde ve Talat Tekin ekolünde 'Türk dilleri' terimi tercih edilir.",
      en: "Traditional Turkish philology sometimes used 'lehçe' for distant branches (Chuvash, Sakha) and 'şive' for closer ones, whereas international Turkology (Johanson, Tekin) uses 'Turkic languages'.",
    },
    example: {
      tr: "Aynı dil (örn. Kazakça) bir kaynakta 'Kazak Türkçesi/lehçesi', diğerinde 'Kazak dili' olarak adlandırılabilir.",
      en: "Kazakh may be labeled a 'Turkic dialect/lehçe' in older Turkish works and a 'Turkic language' in international linguistics.",
    },
  },
  {
    term: { tr: "Ağız (Bölgesel Konuşma Çeşidi)", en: "Regional Variety / Subdialect (Ağız)" },
    definition: {
      tr: "Tek bir yazı/standart dilin coğrafi sınırları içinde yalnızca telaffuz, tonlama ve sınırlı yerel söz varlığıyla ayrılan konuşma çeşitleridir.",
      en: "Local spoken varieties within a single standardized language differing mainly in pronunciation and regional vocabulary.",
    },
    example: {
      tr: "Ege, Karadeniz, Erzurum veya Rumeli ağızları Türkiye Türkçesinin ağızlarıdır; Azerbaycan Türkçesi veya Türkmence ise ayrı standart dillerdir.",
      en: "Aegean, Black Sea, and Erzurum varieties are dialects (ağız) of Turkish; Azerbaijani and Turkmen are distinct standard languages.",
    },
  },
];

export const CLASSIFICATION_DEBATES: ClassificationDebateItem[] = [
  {
    id: "count-38-transparency",
    topic: {
      tr: "38 Türk Dili Sayımı ve Sınır Tartışmaları",
      en: "Why Turkic Language Counts Vary (~35–40 Varieties)",
    },
    positions: {
      tr: "Akademik kataloglarda (Johanson 2022, Glottolog, Ethnologue) Türk dilleri sayısı 35 ile 41 arasında değişir. Bu atlastaki 38 kayıt; 1 tarihsel Oğur dilini (İdil Bulgarcası) ve sınıflandırması tartışmalı geçiş/karma varyantları (Salarca, Aynuca, Afşarca, Urumca) şeffaf biçimde işaretleyerek bilimsel sınıflandırmayı yapay şişirmeden sunar.",
      en: "Scholarly catalogs count 35–41 Turkic varieties depending on whether historical Volga Bulgar, contact varieties (Äynu, Urum), or dialect clusters (Afshar, N/S Altai) are listed separately. All 38 entries here are transparently labeled.",
    },
    scholars: "Johanson & Csató (2022), Tekin (1991/2023), Savelyev & Robbeets (2020)",
    sourceIds: ["johanson-2020-classification", "tdk-tekin-2023", "savelyev-robbeets-2020"],
  },
  {
    id: "khalaj-position",
    topic: {
      tr: "Halaççanın (Arğu) Bağımsız Kol Statüsü",
      en: "Independent Branch Status of Khalaj (Arghu)",
    },
    positions: {
      tr: "Gerhard Doerfer (1978) ve Lars Johanson (2020) Halaççayı söz başı h- ve -d- korunumu nedeniyle Genel Türkçe içinde bağımsız bir Arğu kolu sayarken, bazı sınıflandırmalar erken ayrılmış Güney/Karluk etkileşimli bir ada olarak değerlendirir.",
      en: "Doerfer (1978) and Johanson (2020) classify Khalaj as an independent Arghu branch due to initial h- and medial -d-, while others debate its exact split timing.",
    },
    scholars: "Gerhard Doerfer, Lars Johanson, Michael Knüppel",
    sourceIds: ["doerfer-khalaj-1978", "iranica-khalaj-2010", "brill-etlo-classification"],
  },
  {
    id: "kyrgyz-altai-salar",
    topic: {
      tr: "Kırgızca, Güney Altayca ve Salarcanın Konumu",
      en: "Position of Kyrgyz, Southern Altai & Salar",
    },
    positions: {
      tr: "Kırgızca ve Güney Altayca tarihsel olarak Güney Sibirya (Yenisey) köklerine sahipken yoğun Kıpçaklaşma nedeniyle Kırgız-Kıpçak alt grubunda yer alır. Salarca ise tarihsel Oğuz köküne rağmen Çin-Tibet ve Karluk temaslarıyla melezleştiği için hem Oğuz hem Karluk bağlamında tartışılır.",
      en: "Kyrgyz and Southern Altai combine South Siberian ancestry with Kipchak convergence; Salar has Oghuz historical origins heavily reshaped by Karluk and Sino-Tibetan contact.",
    },
    scholars: "Samoylovič (1922), Talat Tekin (1991), Johanson (2020)",
    sourceIds: ["tekin-1991-1995", "johanson-2020-classification", "savelyev-robbeets-2020"],
  },
  {
    id: "oghur-rhotacism",
    topic: {
      tr: "Oğur–Genel Türkçe Ayrımı: Rotasizm mi Zetasizm mi?",
      en: "Oghur vs. Common Turkic: Rhotacism or Zetacism?",
    },
    positions: {
      tr: "Çuvaşça r/l ↔ Genel Türkçe z/š denkliğinde hangi sesin birincil olduğu tartışmalıdır: Altayistler ve bazı Türkologlar (Ramstedt, Tekin) *r/*l'yi birincil (zetasizm/sigmatizm), diğerleri (Clauson, Doerfer, Erdal) *z/*š'yi birincil (rotasizm/lambdasizm) kabul eder.",
      en: "Scholars debate whether *r/*l was original (zetacism: Ramstedt, Tekin) or *z/*š was original and shifted to r/l in Oghur (rhotacism: Clauson, Doerfer, Erdal).",
    },
    scholars: "Talat Tekin, Gerard Clauson, Marcel Erdal, Lars Johanson",
    sourceIds: ["brill-etlo-classification", "tekin-1991-1995", "erdal-2004"],
  },
];

export const LANGUAGE_METADATA: Record<string, LanguageAcademicMetadata> = {
  chuvash: {
    subgroup: { tr: "Oğur (Bulgar) Alt Grubu", en: "Oghur (Bulgar) Subgroup" },
    standardization: { tr: "Resmî standart yazı dili (Çuvaşistan Cumhuriyeti)", en: "Official standard literary language (Chuvash Republic)" },
    historicalDevelopment: { tr: "Proto-Türkçeden ilk ayrılan Oğur kolunun İdil Bulgarcası üzerinden günümüze ulaşan tek yaşayan devamıdır; 19. yy.'da İvan Yakovlev alfabesiyle standartlaşmıştır.", en: "Sole living descendant of the early-diverged Oghur branch via Volga Bulgar; standardized in the 19th c." },
    relations: { tr: "Tarihsel İdil Bulgarcasına doğrudan bağlı; tüm Genel Türk dilleriyle *r/*l ↔ *z/*š denkliği üzerinden akrabadır.", en: "Directly tied to historical Volga Bulgar; linked to all Common Turkic languages via r/l ↔ z/š." },
    sourceIds: ["johanson-csato-2022", "brill-etlo-classification", "tdk-tekin-2023"],
  },
  "volga-bulgar": {
    subgroup: { tr: "Tarihsel Oğur (Bulgar) Alt Grubu", en: "Historical Oghur (Bulgar) Subgroup" },
    standardization: { tr: "Tarihsel epigrafik dil (13.–14. yy. mezar kitabeleri)", en: "Historical epigraphic language (13th–14th c. tombstones)" },
    historicalDevelopment: { tr: "İdil Bulgar Devleti döneminde gelişmiş, 14. yüzyıldan sonra Altın Orda Kıpçakçası (Tatarca) lehine yerini bırakırken Çuvaşçada devam etmiştir.", en: "Flourished in Volga Bulgaria before receding after the 14th c. while continuing in Chuvash." },
    relations: { tr: "Çuvaşçanın doğrudan tarihsel atası veya en yakın kardeş koludur.", en: "Direct historical ancestor or closest sister variety to Chuvash." },
    sourceIds: ["brill-etlo-classification", "erdal-2004"],
  },
  turkish: {
    subgroup: { tr: "Batı Oğuz Alt Grubu", en: "West Oghuz Subgroup" },
    standardization: { tr: "Resmî ulusal standart dil (Türkiye & KKTC; İstanbul ağzı temelli)", en: "Official national standard (Türkiye & Cyprus; Istanbul-based)" },
    historicalDevelopment: { tr: "Eski Anadolu Türkçesi (13.–15. yy.) → Osmanlı Türkçesi (16.–20. yy.) → 1928 Harf Devrimi ve Cumhuriyet dönemiyle çağdaş Türkiye Türkçesi.", en: "Old Anatolian Turkish → Ottoman Turkish → Modern Turkish following 1928 script and language reforms." },
    relations: { tr: "Gagavuzca ve Azerbaycan Türkçesi ile en yüksek karşılıklı anlaşılabilirliğe sahiptir.", en: "Highest mutual intelligibility with Gagauz and Azerbaijani." },
    sourceIds: ["johanson-csato-2022", "yilmaz-2011", "karahan-1996", "lewis-1999"],
  },
  azerbaijani: {
    subgroup: { tr: "Batı Oğuz Alt Grubu", en: "West Oghuz Subgroup" },
    standardization: { tr: "Azerbaycan'da resmî standart (Latin); İran'da geniş bölgesel kullanım (Arap)", en: "Official standard in Azerbaijan (Latin); major regional language in Iran (Arabic)" },
    historicalDevelopment: { tr: "14.–16. yy. Eski Oğuz (Nesîmî, Şah İsmail Hatâî, Fuzûlî) geleneğinden gelişerek 19.–20. yy.'da modern standart biçimini kazanmıştır.", en: "Evolved from 14th–16th c. West Oghuz (Nesimi, Khata'i, Fuzuli) into a modern literary standard." },
    relations: { tr: "Türkiye Türkçesi, Kaşkayca ve Horasan Türkçesi ile çok yakındır.", en: "Closely related to Turkish, Qashqai, and Khorasan Turkic." },
    sourceIds: ["johanson-csato-2022", "tdv-fuzuli-1996", "iranica-turkic-persia-2006"],
  },
  turkmen: {
    subgroup: { tr: "Doğu Oğuz Alt Grubu", en: "East Oghuz Subgroup" },
    standardization: { tr: "Resmî ulusal standart dil (Türkmenistan, 1993 Latin)", en: "Official national standard (Turkmenistan, 1993 Latin)" },
    historicalDevelopment: { tr: "Orta Asya'da kalan Doğu Oğuz boylarının dili; 18. yy.'da Mahtumkulu Firakî ile klasik edebî kimlik kazanmıştır.", en: "Eastern Oghuz lineage remaining in Central Asia, canonized by Magtymguly Pyragy (18th c.)." },
    relations: { tr: "Horasan Türkçesi ve Harezm Oğuz ağızlarıyla doğrudan bağlantılıdır; birincil uzun ünlüleri korur.", en: "Directly linked to Khorasan Turkic; preserves Proto-Turkic primary long vowels." },
    sourceIds: ["johanson-csato-2022", "tekin-1991-1995"],
  },
  gagauz: {
    subgroup: { tr: "Batı Oğuz (Balkan) Alt Grubu", en: "West Oghuz (Balkan) Subgroup" },
    standardization: { tr: "Gagavuzya Özerk Bölgesi resmî dili (1996 Latin)", en: "Official regional standard in Gagauzia, Moldova (1996 Latin)" },
    historicalDevelopment: { tr: "Balkan Oğuz Türkçesi tabanı üzerinde Slav ve Romen dilleriyle yoğun sözdizimsel temasla şekillenmiştir.", en: "Developed from Balkan Oghuz Turkish with intense Slavic and Romance syntactic contact." },
    relations: { tr: "Türkiye Türkçesinin Rumeli/Balkan ağızlarına son derece yakındır.", en: "Very closely related to Balkan/Rumelian Turkish." },
    sourceIds: ["johanson-csato-2022", "tdk-tekin-2023"],
  },
  "khorasan-turkic": {
    subgroup: { tr: "Doğu–Batı Oğuz Geçiş Alt Grubu", en: "Transitional East–West Oghuz Subgroup" },
    standardization: { tr: "Resmî standartlaşması sınırlı; sözlü gelenek ağırlıklı", en: "Limited official standardization; primarily spoken" },
    historicalDevelopment: { tr: "Selçuklu döneminden itibaren Horasan'a yerleşen Oğuz boylarının dili; Gerhard Doerfer'in saha çalışmalarıyla bağımsız Oğuz birimi olarak tanımlanmıştır.", en: "Descended from Oghuz migrations to Khorasan; documented as a distinct Oghuz unit by Doerfer." },
    relations: { tr: "Azerbaycan Türkçesi ile Türkmence arasında yapısal köprü oluşturur.", en: "Forms a structural bridge between Azerbaijani and Turkmen." },
    sourceIds: ["iranica-turkic-persia-2006", "johanson-csato-2022"],
  },
  qashqai: {
    subgroup: { tr: "Güney Oğuz Alt Grubu", en: "South Oghuz Subgroup" },
    standardization: { tr: "Resmî eğitim dili değil; zengin sözlü şiir ve müzik geleneği", en: "Non-official; rich oral poetry and musical heritage" },
    historicalDevelopment: { tr: "Güney İran'daki (Fars) göçebe ve yarı-göçebe Oğuz boy konfederasyonunun tarihsel dilidir.", en: "Historical language of the Qashqai tribal confederation in southern Iran." },
    relations: { tr: "Güney Azerbaycan Türkçesi ve Afşarca ile yüksek yakınlık gösterir.", en: "Closely related to South Azerbaijani and Afshar." },
    sourceIds: ["iranica-turkic-persia-2006", "johanson-csato-2022"],
  },
  salar: {
    subgroup: { tr: "Tartışmalı Doğu Oğuz / Karluk Temaslı Alt Grup", en: "Disputed East Oghuz / Contact-Reshaped Subgroup" },
    standardization: { tr: "Çin'de sınırlı yerel Pinyin/Arap yazımı; sözlü kullanım baskın", en: "Limited local orthography in China; predominantly spoken" },
    historicalDevelopment: { tr: "14. yy.'da Orta Asya'dan Qinghai/Gansu'ya göç eden Salır Oğuzlarının dilidir; Çince ve Tibetçe ile uzun süreli temasla derinden değişmiştir.", en: "Descended from 14th c. Oghuz migrants to Qinghai/Gansu, heavily reshaped by Chinese and Tibetan contact." },
    relations: { tr: "Tarihsel kökeni Oğuz (Türkmenceye yakın), çağdaş yapısı Karluk ve Çin-Tibet temas izleri taşır.", en: "Historically Oghuz, synchronously shaped by Karluk and Sino-Tibetan contact." },
    sourceIds: ["johanson-2020-classification", "savelyev-robbeets-2020"],
  },
  afshar: {
    subgroup: { tr: "Güney Oğuz Alt Grubu (Tartışmalı Dil/Lehçe Statüsü)", en: "South Oghuz Subgroup (Debated Language/Dialect Status)" },
    standardization: { tr: "Standart yazı dili yok; bölgesel sözlü kullanım", en: "Unstandardized regional spoken variety" },
    historicalDevelopment: { tr: "Safevî ve Afşar dönemlerinde İran ve Afganistan'a yayılan Avşar Oğuz boylarının konuşma dilidir.", en: "Spoken by Afshar Oghuz communities across Iran and Kabul, Afghanistan." },
    relations: { tr: "Pek çok sınıflandırmada Güney Azerbaycan/Güney Oğuz kümesinin bir üyesi sayılır.", en: "Often grouped within the South Azerbaijani / South Oghuz cluster." },
    sourceIds: ["iranica-turkic-persia-2006", "johanson-csato-2022"],
  },
  kazakh: {
    subgroup: { tr: "Güney (Aral-Hazar) Kıpçak Alt Grubu", en: "South (Aralo-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Resmî ulusal standart dil (Kazakistan; Kiril → 2031 Latin geçişi)", en: "Official national standard (Kazakhstan; Cyrillic → phased Latin)" },
    historicalDevelopment: { tr: "Altın Orda sonrası 15. yy.'da Kazak Hanlığı çevresinde şekillenmiş, 19. yy.'da Abay Kunanbayulı ile modern edebî standart kazanmıştır.", en: "Crystallized under the Kazakh Khanate (15th c.) and modernized by Abai Qunanbaiuly (19th c.)." },
    relations: { tr: "Karakalpakça ve Nogayca ile en yakın Güney Kıpçak üçlüsünü oluşturur.", en: "Forms the tightest South Kipchak triad with Karakalpak and Nogai." },
    sourceIds: ["johanson-csato-2022", "turkic-academy-cta-2024"],
  },
  kyrgyz: {
    subgroup: { tr: "Kırgız–Kıpçak (Doğu Kıpçak) Alt Grubu", en: "Kyrgyz–Kipchak (East Kipchak) Subgroup" },
    standardization: { tr: "Resmî ulusal standart dil (Kırgızistan; Kiril, Sincan'da Arap)", en: "Official national standard (Kyrgyzstan; Cyrillic, Arabic in Xinjiang)" },
    historicalDevelopment: { tr: "Yenisey–Altay kökenli olup Tanrı Dağları'na göç sonrası Kıpçak grubuyla bütünleşmiştir; Manas Destanı sözlü kültürünün zirvesidir.", en: "Combines Yenisei–Altai heritage with Kipchak convergence in the Tian Shan; home of the Manas epic." },
    relations: { tr: "Güney Altayca ve Kazakça ile yüksek yakınlık gösterir.", en: "Closely related to Southern Altai and Kazakh." },
    sourceIds: ["johanson-csato-2022", "tekin-1991-1995"],
  },
  tatar: {
    subgroup: { tr: "Kuzey (İdil-Ural) Kıpçak Alt Grubu", en: "North (Volga-Ural) Kipchak Subgroup" },
    standardization: { tr: "Tataristan Cumhuriyeti resmî standart dili (Kiril)", en: "Official standard language of Tatarstan (Cyrillic)" },
    historicalDevelopment: { tr: "Altın Orda ve Kazan Hanlığı yazı kültüründen beslenmiş, 19.–20. yy.'da Ceditçilik hareketiyle güçlü bir basın ve edebiyat dili olmuştur.", en: "Rooted in Golden Horde/Kazan Khanate literacy and 19th-c. Jadid print culture." },
    relations: { tr: "Başkurtça ile çok yüksek karşılıklı anlaşılabilirliğe sahiptir.", en: "Very high mutual intelligibility with Bashkir." },
    sourceIds: ["johanson-csato-2022", "tdk-tekin-2023"],
  },
  bashkir: {
    subgroup: { tr: "Kuzey (İdil-Ural) Kıpçak Alt Grubu", en: "North (Volga-Ural) Kipchak Subgroup" },
    standardization: { tr: "Başkurdistan Cumhuriyeti resmî standart dili (Kiril)", en: "Official standard language of Bashkortostan (Cyrillic)" },
    historicalDevelopment: { tr: "1920'lerde Güney ve Doğu ağızları temelinde bağımsız edebî standart kazanmıştır.", en: "Standardized as an independent literary language in the 1920s." },
    relations: { tr: "Tatarca ile aynı İdil-Ural ünlü kaymasını paylaşır; ünsüz değişimleriyle (s- > h-) ayrılır.", en: "Shares the Volga-Ural vowel shift with Tatar while diverging in consonant shifts (s- > h-)." },
    sourceIds: ["johanson-csato-2022", "tdk-tekin-2023"],
  },
  karakalpak: {
    subgroup: { tr: "Güney (Aral-Hazar) Kıpçak Alt Grubu", en: "South (Aralo-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Karakalpakistan Özerk Cumhuriyeti resmî dili (Latin/Kiril)", en: "Official standard in Karakalpakstan, Uzbekistan (Latin/Cyrillic)" },
    historicalDevelopment: { tr: "Aral Gölü güneyindeki Kıpçak boylarının dili olarak 20. yy.'da standartlaşmıştır.", en: "Standardized in the 20th c. among Aral basin Kipchak communities." },
    relations: { tr: "Kazakçaya ses ve biçim bakımından son derece yakındır.", en: "Very closely allied phonologically and morphologically to Kazakh." },
    sourceIds: ["johanson-csato-2022"],
  },
  nogai: {
    subgroup: { tr: "Güney (Aral-Hazar) Kıpçak Alt Grubu", en: "South (Aralo-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Kuzey Kafkasya'da bölgesel yazı dili (Kiril)", en: "Regional written standard in the North Caucasus (Cyrillic)" },
    historicalDevelopment: { tr: "Nogay Ordası mirasçılarının dili; Karagaş (Astrahan), Ak Nogay ve Kara Nogay ağızlarını kapsar.", en: "Descended from the Nogai Horde; includes Karagash (Astrakhan) and North Caucasian dialects." },
    relations: { tr: "Kazakça ve Karakalpakça ile aynı Güney Kıpçak ses yasalarını paylaşır.", en: "Shares South Kipchak sound shifts (š > s, č > š) with Kazakh and Karakalpak." },
    sourceIds: ["ldd-karagash-2025", "johanson-csato-2022"],
  },
  kumyk: {
    subgroup: { tr: "Batı (Ponto-Hazar) Kıpçak Alt Grubu", en: "West (Ponto-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Dağıstan Cumhuriyeti resmî dillerinden biri (Kiril)", en: "Official regional language in Dagestan (Cyrillic)" },
    historicalDevelopment: { tr: "Kuzeydoğu Kafkasya'da yüzyıllar boyunca halklar arası ortak iletişim dili (lingua franca) işlevi görmüştür.", en: "Served for centuries as an interethnic lingua franca in northeastern Caucasia." },
    relations: { tr: "Karaçay-Balkarca ve Kırım Tatarcası ile Batı Kıpçak grubunu oluşturur.", en: "Forms the West Kipchak subgroup with Karachay-Balkar and Crimean Tatar." },
    sourceIds: ["johanson-csato-2022"],
  },
  "karachay-balkar": {
    subgroup: { tr: "Batı (Ponto-Hazar) Kıpçak Alt Grubu", en: "West (Ponto-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Karaçay-Çerkes ve Kabardino-Balkarya'da resmî standart dil (Kiril)", en: "Official standard in Karachay-Cherkessia and Kabardino-Balkaria" },
    historicalDevelopment: { tr: "Kafkas dağ vadilerinde Kıpçak tabanı ile Alan/Kafkas temasları sonucunda özgün biçim kazanmıştır.", en: "Developed in the central Caucasus combining a Kipchak core with Alanic/Caucasian contacts." },
    relations: { tr: "Kumukça ve tarihsel Codex Cumanicus Kıpçakçasına yakındır.", en: "Closely linked to Kumyk and historical Cuman-Kipchak." },
    sourceIds: ["johanson-csato-2022"],
  },
  "crimean-tatar": {
    subgroup: { tr: "Batı (Ponto-Hazar) Kıpçak Alt Grubu (Oğuz Etkili)", en: "West Kipchak Subgroup (with Oghuz Layer)" },
    standardization: { tr: "Standart yazı dili (Latin & Kiril); UNESCO tehlike listesinde", en: "Standardized literary language (Latin & Cyrillic); UNESCO endangered" },
    historicalDevelopment: { tr: "Kırım Hanlığı mirası; İsmail Gaspıralı'nın Tercüman gazetesiyle 19. yy.'da Türk dünyasında öncü rol oynamıştır.", en: "Rooted in the Crimean Khanate; pioneered 19th-c. Turkic print modernization via Ismail Gasprinski." },
    relations: { tr: "Çöl ağızları Nogaycaya, Yalıboyu ağızları Türkiye Türkçesine yakındır.", en: "Steppe dialects align with Nogai, coastal dialects with Turkish." },
    sourceIds: ["johanson-csato-2022", "iranica-codex-cumanicus-1992"],
  },
  karaim: {
    subgroup: { tr: "Batı (Ponto-Hazar) Kıpçak Alt Grubu", en: "West (Ponto-Caspian) Kipchak Subgroup" },
    standardization: { tr: "Tarihsel İbrani harfli dinî edebiyat; günümüzde canlandırma (Latin)", en: "Historic Hebrew-script liturgy; modern Latin revitalization efforts" },
    historicalDevelopment: { tr: "14. yy.'da Kırım'dan Litvanya (Trakai) ve Galiçya'ya yerleşen Karay topluluklarının koruduğu arkaik Kıpçakçadır.", en: "Archaic Kipchak preserved by Karaite communities migrating from Crimea to Lithuania/Galicia in the 14th c." },
    relations: { tr: "Codex Cumanicus Kıpçakçasına en yakın yaşayan dil tanıklıklarındandır.", en: "Among the closest living relatives to the Kipchak of the Codex Cumanicus." },
    sourceIds: ["johanson-csato-2022", "tekin-yazim-1997"],
  },
  krymchak: {
    subgroup: { tr: "Batı Kıpçak Alt Grubu", en: "West Kipchak Subgroup" },
    standardization: { tr: "Tarihsel İbrani/Kiril metinler; kritik tehlike altında", en: "Historical Hebrew/Cyrillic texts; critically endangered" },
    historicalDevelopment: { tr: "Kırım'daki Rabbani Musevi topluluğun dili; II. Dünya Savaşı kayıpları nedeniyle konuşur sayısı kritik düzeye inmiştir.", en: "Language of Crimean Rabbinite Jews; severely impacted by WWII." },
    relations: { tr: "Kırım Tatarcasının orta lehçesine çok yakındır.", en: "Very close to Central Crimean Tatar." },
    sourceIds: ["johanson-csato-2022"],
  },
  "siberian-tatar": {
    subgroup: { tr: "Sibirya Kıpçak Alt Grubu", en: "Siberian Kipchak Subgroup" },
    standardization: { tr: "Bölgesel sözlü çeşitler (Baraba, Tobol-İrtiş, Tomsk); sınırlı standartlaşma", en: "Regional spoken varieties (Baraba, Tobol-Irtysh, Tomsk); limited standard" },
    historicalDevelopment: { tr: "Sibir Hanlığı sahasındaki Batı Sibirya Türk topluluklarının dilidir.", en: "Historically associated with the Khanate of Sibir in Western Siberia." },
    relations: { tr: "Kazan Tatarcası ile Güney Sibirya Türk dilleri arasında geçiş özellikleri taşır.", en: "Transitional between Volga Tatar and South Siberian Turkic." },
    sourceIds: ["johanson-csato-2022", "tdk-tekin-2023"],
  },
  urum: {
    subgroup: { tr: "Batı Kıpçak–Oğuz Karma Alt Grubu (Tartışmalı)", en: "West Kipchak–Oghuz Contact Variety (Debated)" },
    standardization: { tr: "Sözlü gelenek ağırlıklı; sınırlı Kiril/Yunan yazımı", en: "Primarily oral; limited Cyrillic/Greek documentation" },
    historicalDevelopment: { tr: "18. yy.'da Kırım'dan Azak kıyılarına göç eden Ortodoks Hristiyan Türkçe konuşurları ile Gürcistan Urumlarının dilidir.", en: "Spoken by Orthodox Christian Turkic communities from Crimea/Azov and Georgia." },
    relations: { tr: "Kırım Tatarcası (Kıpçak) ve Anadolu Türkçesi (Oğuz) ağızlarıyla temas hâlindedir.", en: "Bridges Crimean Tatar (Kipchak) and Anatolian Turkish (Oghuz) traits." },
    sourceIds: ["johanson-csato-2022"],
  },
  uzbek: {
    subgroup: { tr: "Batı Karluk Alt Grubu", en: "West Karluk Subgroup" },
    standardization: { tr: "Resmî ulusal standart dil (Özbekistan; 1993 Latin + Kiril)", en: "Official national standard (Uzbekistan; Latin & Cyrillic)" },
    historicalDevelopment: { tr: "Karahanlı–Harezm–Çağatay yüksek yazı geleneğinin doğrudan mirasçısıdır; 20. yy.'da Taşkent–Fergana şehir ağızları temelinde standartlaşmıştır.", en: "Direct heir to Karakhanid–Khwarazmian–Chagatai; standardized on urban Tashkent–Fergana dialects." },
    relations: { tr: "Yeni Uygurca ile en yakın Karluk kardeş dilidir; Kıpçak ve Oğuz (Harezm) ağız katmanları da barındırır.", en: "Closest Karluk sister to Modern Uyghur, also containing Kipchak and Oghuz dialect strata." },
    sourceIds: ["johanson-csato-2022", "tdv-cagatay-1993", "turkic-academy-cta-2024"],
  },
  uyghur: {
    subgroup: { tr: "Doğu Karluk Alt Grubu", en: "East Karluk Subgroup" },
    standardization: { tr: "Sincan Uygur Özerk Bölgesi resmî standart dili (Kona Yéziq Arap)", en: "Official regional standard in Xinjiang (vocalized Kona Yéziq Arabic)" },
    historicalDevelopment: { tr: "Adına rağmen doğrudan Eski Uygurcanın değil, Karahanlı–Çağatay Karluk çizgisinin modern devamıdır.", en: "Despite its name, descends from the Karakhanid–Chagatai Karluk line rather than directly from Old Uyghur." },
    relations: { tr: "Özbekçe ve İli Türkçesi ile aynı Karluk kolundadır.", en: "Shares the Karluk branch with Uzbek and Ili Turki." },
    sourceIds: ["johanson-csato-2022", "tdv-cagatay-1993"],
  },
  "ili-turki": {
    subgroup: { tr: "Doğu Karluk (Kıpçak Etkili) Alt Grubu", en: "East Karluk (Kipchak-Influenced) Subgroup" },
    standardization: { tr: "Yazı dili yok; kritik tehlike altında sözlü vaha dili", en: "Unwritten, critically endangered oasis language" },
    historicalDevelopment: { tr: "18. yy.'da Fergana'dan İli Vadisi'ne göç eden toplulukların koruduğu izole Karluk çeşididir.", en: "Isolated Karluk variety descended from 18th-c. Fergana migrants to the Ili Valley." },
    relations: { tr: "Özbekçe ve Yeni Uygurca ile yakın, Kazakça ile temas hâlindedir.", en: "Close to Uzbek/Uyghur with strong Kazakh lexical contact." },
    sourceIds: ["johanson-csato-2022"],
  },
  aynu: {
    subgroup: { tr: "Karluk Temelli Karma/Gizli Dil (Tartışmalı)", en: "Karluk-Frame Mixed Language (Debated)" },
    standardization: { tr: "Yazı dili yok; yalnızca grup içi sözlü kullanım", en: "Unwritten; strictly in-group spoken cryptolect" },
    historicalDevelopment: { tr: "Güney Tarım Havzası'ndaki Abdal/Aynu topluluklarında Uygurca dilbilgisi çatısı üzerine İrani söz varlığının yerleşmesiyle oluşmuştur.", en: "Arose in southern Xinjiang combining Uyghur morphosyntax with an Iranian core lexicon." },
    relations: { tr: "Dilbilgisel yapısı bakımından Yeni Uygurcaya (Karluk) bağlıdır; karma dil statüsü vurgulanır.", en: "Morphosyntactically Karluk-Uyghur; explicitly flagged as a contact/mixed language." },
    sourceIds: ["johanson-2020-classification", "johanson-csato-2022"],
  },
  sakha: {
    subgroup: { tr: "Kuzey Sibirya (Lena) Alt Grubu", en: "North Siberian (Lena) Subgroup" },
    standardization: { tr: "Saha Cumhuriyeti (Yakutistan) resmî standart dili (Kiril)", en: "Official standard language of the Sakha Republic (Cyrillic)" },
    historicalDevelopment: { tr: "Baykal çevresinden Lena Havzası'na erken göç ederek Genel Türkçeden çok erken ayrışmış, Moğolca ve Tunguzca ile yoğun temas kurmuştur.", en: "Migrated early from Lake Baikal to the Lena Basin, diverging sharply from Common Turkic under Mongolic/Tungusic contact." },
    relations: { tr: "Dolganca ile tek Kuzey Sibirya ikilisini oluşturur.", en: "Forms the North Siberian pair together with Dolgan." },
    sourceIds: ["johanson-csato-2022", "brill-etlo-classification"],
  },
  dolgan: {
    subgroup: { tr: "Kuzey Sibirya (Arktik) Alt Grubu", en: "North Siberian (Arctic) Subgroup" },
    standardization: { tr: "Bölgesel yazılı standart (1970'lerden itibaren Kiril)", en: "Regional written standard (Cyrillic since 1970s)" },
    historicalDevelopment: { tr: "Sahaca konuşan topluluklar ile Evenkilerin Taymır Yarımadası'nda kaynaşmasıyla doğmuştur.", en: "Emerged from Sakha–Evenki ethnolinguistic synthesis on the Taymyr Peninsula." },
    relations: { tr: "Sahacaya son derece yakındır; bazılarınca Sahacanın kuzey kolu sayılır.", en: "Closest relative to Sakha; sometimes viewed as a divergent northern variety." },
    sourceIds: ["johanson-csato-2022"],
  },
  tuvan: {
    subgroup: { tr: "Güney Sibirya (Sayan) Alt Grubu", en: "South Siberian (Sayan) Subgroup" },
    standardization: { tr: "Tuva Cumhuriyeti resmî standart dili (Kiril)", en: "Official standard language of the Tuva Republic (Cyrillic)" },
    historicalDevelopment: { tr: "Yukarı Yenisey epigrafisi coğrafyasında Eski Türkçe -d- sesini (adak) koruyarak günümüze ulaşmıştır.", en: "Retains Old Turkic intervocalic -d- (adak) in the historic Upper Yenisei region." },
    relations: { tr: "Tofalarca ve Duhaca ile Sayan Türkçesi grubunu oluşturur.", en: "Forms the Sayan subgroup alongside Tofa and Dukhan." },
    sourceIds: ["johanson-csato-2022", "tekin-1991-1995"],
  },
  tofa: {
    subgroup: { tr: "Güney Sibirya (Sayan / Tayga) Alt Grubu", en: "South Siberian (Sayan / Taiga) Subgroup" },
    standardization: { tr: "1980'lerde geliştirilen sınırlı Kiril yazımı; kritik tehlike altında", en: "Limited 1980s Cyrillic orthography; critically endangered" },
    historicalDevelopment: { tr: "Doğu Sayan dağlarındaki geleneksel ren geyiği çobanı Tofaların arkaik dilidir.", en: "Archaic Sayan language of Eastern Sayan reindeer herders." },
    relations: { tr: "Tuvacaya en yakın Sayan Türk dilidir.", en: "Closest Sayan relative to Tuvan." },
    sourceIds: ["johanson-csato-2022"],
  },
  khakas: {
    subgroup: { tr: "Güney Sibirya (Abakan / Hakas) Alt Grubu", en: "South Siberian (Abakan / Khakas) Subgroup" },
    standardization: { tr: "Hakasya Cumhuriyeti resmî standart dili (Kiril)", en: "Official standard language of Khakassia (Cyrillic)" },
    historicalDevelopment: { tr: "Sagay, Kaça, Kızıl ve Beltir boy ağızlarının 1920'lerde ortak yazı dilinde birleştirilmesiyle standartlaşmıştır.", en: "Standardized in the 1920s unifying Sagai, Kacha, Kyzyl, and Beltir dialects." },
    relations: { tr: "Şorca, Çulımca ve Fuyü Kırgızcası ile z-Türkçesi (d > z) grubunu paylaşır.", en: "Shares the d > z shift with Shor, Chulym, and Fuyu Kyrgyz." },
    sourceIds: ["johanson-csato-2022", "brill-etlo-classification"],
  },
  shor: {
    subgroup: { tr: "Güney Sibirya (Hakas–Şor) Alt Grubu", en: "South Siberian (Khakas–Shor) Subgroup" },
    standardization: { tr: "Bölgesel yazı dili (Kiril); tehlike altında", en: "Regional written language (Cyrillic); endangered" },
    historicalDevelopment: { tr: "Kuznetsk Aladağları'ndaki tarihsel demirci Türk topluluklarının dilidir (Mrassa ve Kondoma ağızları).", en: "Language of traditional iron-working communities of Kuznetsk Alatau." },
    relations: { tr: "Hakasça ve Kuzey Altayca ile yakındır.", en: "Closely related to Khakas and Northern Altai." },
    sourceIds: ["johanson-csato-2022"],
  },
  altai: {
    subgroup: { tr: "Güney & Kuzey Altay Alt Grupları", en: "Southern & Northern Altai Subgroups" },
    standardization: { tr: "Altay Cumhuriyeti resmî standart dili (Güney Altay temelli Kiril)", en: "Official standard in the Altai Republic (South Altai-based Cyrillic)" },
    historicalDevelopment: { tr: "Güney Altayca Kırgız-Kıpçak etkileşimiyle, Kuzey Altayca (Tubalar, Kumandı, Çalkandı) ise Sibirya özellikleriyle gelişmiştir.", en: "Southern Altai aligns toward Kyrgyz-Kipchak while Northern Altai retains core Siberian traits." },
    relations: { tr: "Bazı dilbilimciler Güney ve Kuzey Altaycayı iki ayrı dil olarak sınıflandırır.", en: "Several linguists classify Southern and Northern Altai as two separate languages." },
    sourceIds: ["johanson-2020-classification", "johanson-csato-2022"],
  },
  chulym: {
    subgroup: { tr: "Güney Sibirya (Hakas–Çulım) Alt Grubu", en: "South Siberian (Khakas–Chulym) Subgroup" },
    standardization: { tr: "Sınırlı belgeleme ve Kiril denemeleri; kritik tehlike altında", en: "Limited documentation; critically endangered" },
    historicalDevelopment: { tr: "Batı Sibirya'daki Çulım Irmağı boylarında korunmuş, günümüzde yok olma eşiğindeki Türk dilidir.", en: "Surviving along the Chulym River in Western Siberia; critically endangered." },
    relations: { tr: "Hakasça ve Şorca ile yakın akrabadır.", en: "Closely allied to Khakas and Shor." },
    sourceIds: ["johanson-csato-2022"],
  },
  "western-yugur": {
    subgroup: { tr: "Güney Sibirya / Arkaik Uygur Alt Grubu", en: "South Siberian / Archaic Uyghur Subgroup" },
    standardization: { tr: "Yazı dili yok; sözlü ve bilimsel transkripsiyonla belgeli", en: "Unwritten; documented via scholarly transcription" },
    historicalDevelopment: { tr: "Kansu (Hexi Koridoru) Eski Uygur geleneğinin z-Türkçesi arkaik izlerini taşıyan yaşayan mirasçısıdır.", en: "Living Gansu heir preserving archaic Old Uyghur/Siberian z-Turkic features." },
    relations: { tr: "Modern Uygurcadan (Karluk) ayrı olup Hakasça ve Eski Uygurcaya yakındır.", en: "Genetically distinct from Modern Uyghur; closer to Khakas and Old Uyghur." },
    sourceIds: ["johanson-csato-2022", "brill-etlo-classification"],
  },
  "fuyu-kyrgyz": {
    subgroup: { tr: "Güney Sibirya (Hakas–Yenisey) Alt Grubu", en: "South Siberian (Khakas–Yenisei) Subgroup" },
    standardization: { tr: "Yazı dili yok; kritik tehlike altında", en: "Unwritten; critically endangered" },
    historicalDevelopment: { tr: "18. yy.'da Çing Hanedanı döneminde Yenisey/Cungarya'dan Mançurya'ya (Heilongjiang) taşınan topluluğun dilidir.", en: "Descended from communities relocated from Yenisei/Dzungaria to Manchuria in the 18th c." },
    relations: { tr: "Adına rağmen Tanrı Dağları Kırgızcasından çok Hakasçaya (z-Türkçesi) yakındır.", en: "Despite its name, linguistically much closer to Khakas than to Kyrgyz." },
    sourceIds: ["johanson-csato-2022"],
  },
  khalaj: {
    subgroup: { tr: "Bağımsız Arğu (Halaç) Kolu", en: "Independent Arghu (Khalaj) Branch" },
    standardization: { tr: "Yazı dili standartlaşmamış; Farsça baskısı altında tehlike altında", en: "Unstandardized; endangered under Persian dominance" },
    historicalDevelopment: { tr: "Kaşgarlı Mahmud'un 11. yy.'da kaydettiği Arğu lehçesiyle bağlantılı olup Orta İran'da arkaik bir dil adası olarak korunmuştur (Doerfer 1978).", en: "Linked to 11th-c. Arghu recorded by Kashgari; preserved as an archaic linguistic island in central Iran." },
    relations: { tr: "Söz başı *h- ve söz içi -d- (hadaq) korumasıyla tüm diğer Türk dillerinden erken ayrışmıştır.", en: "Uniquely preserves initial *h- and medial -d- (hadaq), marking an early split." },
    sourceIds: ["doerfer-khalaj-1978", "iranica-khalaj-2010", "brill-etlo-classification"],
  },
};
