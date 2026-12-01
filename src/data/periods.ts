import type { EvidenceLevel } from "./bibliography";

export type EpistemicStatus = "reconstructed" | "attested";

export interface HistoricalPeriod {
  id: string;
  slug: string;
  order: number;
  status: EpistemicStatus;
  confidenceLevel: EvidenceLevel;
  evidenceType: { tr: string; en: string };
  startYear: number;
  endYear: number | null; // null means present (2026)
  dateLabel: { tr: string; en: string };
  title: { tr: string; en: string };
  subtitle: { tr: string; en: string };
  region: { tr: string; en: string };
  coordinates: { lat: number; lng: number };
  scripts: string[]; // must match ALPHABET_SYSTEMS ids
  keyFigures: string[];
  keyWorks: string[];
  linguisticHighlights: { tr: string[]; en: string[] };
  summary: { tr: string; en: string };
  academicNote: { tr: string; en: string };
  sourceIds: string[];
}

export interface MiddleTurkicComparisonRow {
  dimension: { tr: string; en: string };
  khwarazmian: { tr: string; en: string };
  kipchak: { tr: string; en: string };
  chagatai: { tr: string; en: string };
  oldAnatolian: { tr: string; en: string };
}

export const MIDDLE_TURKIC_COMPARISON: MiddleTurkicComparisonRow[] = [
  {
    dimension: { tr: "Ses Bilgisi (Fonoloji)", en: "Phonology" },
    khwarazmian: {
      tr: "Eski Türkçe /d/ > /ð/ > /y/ geçişinin tamamlanması (adaq > ayaq); t- korunur; yer yer Oğuz/Kıpçak ikilikleri.",
      en: "Completion of Old Turkic /d/ > /ð/ > /y/ (adaq > ayaq); initial t- retained alongside Oghuz/Kipchak doublets.",
    },
    kipchak: {
      tr: "Hece sonu -g/-ğ > -w/-y (tağ > taw, suğ > suw); y- > c-/j- eğilimleri; t- korunur.",
      en: "Syllable-final -g > -w/-y (tağ > taw); initial t- preserved; regional y- > j-/c- tendencies.",
    },
    chagatai: {
      tr: "t- ve k- korunur (tağ, kel-); söz sonu -ğ/-g büyük ölçüde sürer; Farsça temaslı ünlü dengelenmesi.",
      en: "Initial t- and k- retained (tağ, kel-); final -ğ/-g largely preserved; Persian-contact vowel adjustments.",
    },
    oldAnatolian: {
      tr: "Söz başı t- > d-, k- > g- ötümlüleşmesi (tağ > dağ, kel- > gel-); ek başı ve söz içi -g- erimesi (-ğan > -an).",
      en: "Initial t- > d- and k- > g- voicing (dağ, gel-); loss of medial/suffix-initial -g- (-ğan > -an).",
    },
  },
  {
    dimension: { tr: "Biçim Bilgisi (Morfoloji)", en: "Morphology" },
    khwarazmian: {
      tr: "Karahanlı temeli üzerinde -gAn sıfat-fiili, -(X)p turur birleşik yapıları ve -dIn ayrılma eki.",
      en: "Karakhanid morphological core with -gAn participle, -(X)p turur aspectuals, and -dIn ablative.",
    },
    kipchak: {
      tr: "-gAn sıfat-fiili, -mAq/-mA mastarları, güçlü ünsüz benzeşmesi ve -dAn ayrılma eki.",
      en: "-gAn participle, strong suffixal consonant assimilation, and -dAn ablative.",
    },
    chagatai: {
      tr: "Klasik Doğu Türkçesi çekimi: -dIn ayrılma, -gAn geçmiş, -Adur şimdiki zaman, -gAy gelecek zaman.",
      en: "Classical Eastern Turkic inflection: -dIn ablative, -gAn past, -Adur present, -gAy future.",
    },
    oldAnatolian: {
      tr: "Oğuz çekimleri: -(y)An sıfat-fiili, -dAn ayrılma, -mIş öğrenilen geçmiş, -dXk/-AcAk yapıları.",
      en: "Oghuz inflection: -(y)An participle, -dAn ablative, -mIş evidential, and -dXk/-AcAk forms.",
    },
  },
  {
    dimension: { tr: "Söz Varlığı (Leksikon)", en: "Lexicon" },
    khwarazmian: {
      tr: "Karahanlı İslami terimleri + Moğolca idari sözcükler + Arapça/Farsça dinî-edebî kavramlar.",
      en: "Karakhanid Islamic lexicon enriched with Mongolic administrative terms and Arabic/Persian religious vocabulary.",
    },
    kipchak: {
      tr: "Bozkır günlük yaşam söz varlığı; Memlük sahasında Arapça, Codex Cumanicus'ta Latince/İtalyanca, Lehistan'da Slavca/Ermenice temaslar.",
      en: "Steppe vernacular lexicon interacting with Arabic (Mamluk), Latin/Italian (Codex Cumanicus), and Slavic/Armenian.",
    },
    chagatai: {
      tr: "Yüksek Timurlu saray kültürü; Farsça ve Arapça edebî söz varlığıyla birlikte Ali Şîr Nevâî'nin bilinçli Türkçe sözcük savunusu.",
      en: "High Timurid literary vocabulary combining Persian/Arabic terms with Nava'i's conscious cultivation of Turkic lexicon.",
    },
    oldAnatolian: {
      tr: "Duru Oğuz halk Türkçesi ve tasavvuf terimleri (Yunus Emre, Dede Korkut); Anadolu Beylikleri döneminde bilinçli Türkçe tercihi.",
      en: "Accessible Oghuz vernacular and Sufi vocabulary (Yunus Emre, Dede Korkut) alongside conscious Beylik-era Turkish patronage.",
    },
  },
  {
    dimension: { tr: "Yazı & İmla Geleneği", en: "Script & Orthography" },
    khwarazmian: {
      tr: "Arap yazısı (genellikle harekeli/okutuculu) ve paralel olarak Eski Uygur yazısı (Altın Orda yarlıkları).",
      en: "Arabic script (often vocalized) alongside Old Uyghur script (Golden Horde decrees).",
    },
    kipchak: {
      tr: "Çok alfabeli: Latin (Codex Cumanicus), Arap (Memlük sözlükleri) ve Ermeni yazısı (Ermeni Kıpçakçası).",
      en: "Multi-script: Latin (Codex Cumanicus), Arabic (Mamluk grammars), and Armenian script (Armeno-Kipchak).",
    },
    chagatai: {
      tr: "Standartlaşmış Arap yazısı (nasta'lik/nesih) ve 15. yüzyıla dek Timurlu bahşılarının Eski Uygur yazısı.",
      en: "Standardized Arabic script (nasta'liq/naskh) plus Timurid bakhshi Old Uyghur manuscripts into the 15th c.",
    },
    oldAnatolian: {
      tr: "Harekeli Arap yazısı; Türkçenin ünlülerini göstermek için yoğun hareke kullanımı ve gelişen Osmanlı imla zemini.",
      en: "Vocalized Arabic script with heavy use of vowel diacritics (harakat), laying the base for Ottoman orthography.",
    },
  },
];

export const HISTORICAL_PERIODS: HistoricalPeriod[] = [
  {
    id: "proto-turkic",
    slug: "proto-turkce",
    order: 1,
    status: "reconstructed",
    confidenceLevel: "strong_consensus",
    evidenceType: {
      tr: "Karşılaştırmalı tarihsel dilbilim rekonstrüksiyonu (doğrudan yazılı metin yok; arkeoloji ≠ dilbilim ayrımı)",
      en: "Comparative-historical linguistic reconstruction (no direct texts; archaeology ≠ linguistics)",
    },
    startYear: -1000,
    endYear: 500,
    dateLabel: { tr: "MÖ ~1. Binyıl – MS ilk yüzyıllar (Kuramsal)", en: "~1st Millennium BCE – Early CE (Theoretical)" },
    title: { tr: "Proto-Türkçe ve Tarih Öncesi Dönem", en: "Proto-Turkic & Prehistoric Era" },
    subtitle: { tr: "Ana Türkçe–Proto-Türkçe Ayrımı ve Oğur–Ortak Türkçe Ayrışması", en: "Pre-Proto-Turkic vs. Common Turkic & Oghur Split" },
    region: { tr: "Batı Moğolistan – Güney Sibirya – İç Asya Bozkır Kuşağı (Hipotez)", en: "Western Mongolia – South Siberia – Inner Asian Steppe (Hypothesis)" },
    coordinates: { lat: 48.0, lng: 92.0 },
    scripts: [],
    keyFigures: ["Karşılaştırmalı Türkoloji Geleneği (Tekin, Johanson, Erdal, Clauson)"],
    keyWorks: ["Karşılaştırmalı Ses Denkliği Modelleri (*r/*l ↔ *z/*š)", "Ortak Temel Söz Varlığı Rekonstrüksiyonu"],
    linguisticHighlights: {
      tr: [
        "Terminolojik ayrım: 'Proto-Türkçe' (Ön Türkçe) Oğur ayrışması öncesindeki en eski ata dili; 'Ana Türkçe' (Common Turkic / Genel Türkçe) ise Oğur (Çuvaş/Bulgar) kolu ayrıldıktan sonraki ortak evreyi ifade eder.",
        "Oğur (*r / *l) ve Ortak Türkçe (*z / *š) ses denklikleri (örn. Çuvaşça tăxăr / xĕl ↔ Türkçe dokuz / kış) ailenin en erken dallanmasını kanıtlar.",
        "Birincil uzun ünlüler (Türkmence, Sahaca ve Halaççada korunur), söz başı *h- (Halaçça hadaq) ve sondan eklemeli (agglutinative) yapı bu evreye geri götürülür.",
        "Arkeolojik kültürler (kurgan, metalurji, göçebe ekonomisi) tek başına dil kimliğini kanıtlamaz; arkeoloji ile dilbilim farklı kanıt türleridir.",
      ],
      en: [
        "Terminological distinction: Proto-Turkic precedes the Oghur split, whereas Common Turkic denotes the shared ancestor after Oghur (Bulgar/Chuvash) diverged.",
        "Oghur (*r/*l) vs. Common Turkic (*z/*š) correspondences (e.g., Chuvash tăxăr/xĕl vs. Turkish dokuz/kış) mark the earliest split.",
        "Primary long vowels (retained in Turkmen, Sakha, Khalaj), initial *h- (Khalaj hadaq), and agglutinative morphology reconstruct to this stage.",
        "Archaeological cultures alone do not prove linguistic identity; archaeology and comparative linguistics constitute distinct types of evidence.",
      ],
    },
    summary: {
      tr: "Proto-Türkçe, yaşayan ve tarihsel tüm Türk dillerinin ortak kuramsal atasıdır. Bu dönemden doğrudan yazılı metin kalmamıştır; kesin tarihler verilmez. Dilbilimciler, Çuvaşça (Oğur) ve Ortak Türkçe verilerindeki düzenli ses denklikleri ile temel söz varlığını karşılaştırarak ata dilin yapısını ve erken coğrafi dağılım hipotezlerini yeniden kurarlar.",
      en: "Proto-Turkic is the reconstructed common ancestor of all Turkic languages. No direct written texts survive and exact dates remain approximate; linguists reconstruct its structure through regular sound correspondences between Oghur (Chuvash) and Common Turkic.",
    },
    academicNote: {
      tr: "Bilimsel sınır: Proto-Türkçe için kesin miladi tarihler verilemez. Savelyev & Robbeets (2020) gibi Bayesçi filogenetik tahminler ve Altay/Transavrasya akrabalık tezleri akademik tartışma konusudur.",
      en: "Epistemic boundary: Exact calendar dates cannot be assigned to Proto-Turkic; Bayesian estimates (Savelyev & Robbeets 2020) and Altaic/Transeurasian proposals remain actively debated.",
    },
    sourceIds: ["brill-etlo-classification", "johanson-2020-classification", "savelyev-robbeets-2020", "robbeets-2023", "clauson-1972"],
  },
  {
    id: "xiongnu-era",
    slug: "hunlar-ve-mete-han",
    order: 2,
    status: "reconstructed",
    confidenceLevel: "debated",
    evidenceType: {
      tr: "Birincil Çin yıllık kayıtları (Shiji, Hanshu) + arkeoloji; doğrudan Türkçe yazılı metin yok (dilsel kimlik tartışmalı)",
      en: "Primary Chinese dynastic annals (Shiji, Hanshu) + archaeology; no direct Turkic texts (linguistic identity debated)",
    },
    startYear: -209,
    endYear: 216,
    dateLabel: { tr: "MÖ 209 civarı – MS 216 (Tarihsel Referans)", en: "c. 209 BCE – 216 CE (Historical Reference)" },
    title: { tr: "Asya Hunları (Xiongnu) ve Mete Han Dönemi", en: "Asian Huns (Xiongnu) & Modu Chanyu Era" },
    subtitle: { tr: "Bozkır Devlet Geleneğinin Başlangıcı & Dilsel Kimlik Tartışmaları", en: "Origins of Steppe Statecraft & Linguistic Identity Debates" },
    region: { tr: "Ötüken, Moğolistan Platosu, Ordos, Baykal–Tanrı Dağları", en: "Ötüken, Mongolian Plateau, Ordos, Baikal–Tian Shan" },
    coordinates: { lat: 47.0, lng: 105.0 },
    scripts: [],
    keyFigures: ["Teoman (Touman)", "Mete Han (Modu Chanyu, MÖ 209–174)", "Laoshang Chanyu"],
    keyWorks: ["Sima Qian — Shiji (Bölüm 110)", "Ban Gu — Hanshu", "Noin-Ula Kurgan Buluntuları"],
    linguisticHighlights: {
      tr: [
        "Mete Han'ın MÖ 209'da tahta çıkışı, Sağ-Sol Kanat ikili idaresi ve Onlu Askerî Teşkilat birincil Çin kaynaklarıyla (Shiji) belgelenmiştir.",
        "Çin yıllıklarında Xiongnu unvan ve sözcükleri (Chanyu/Tanhu, Chengli/Tengri, Qutu/Kut, Tegin) Çince karakterlerle aktarılır; ancak Hun döneminden kalma doğrudan Türkçe bir metin yoktur.",
        "Xiongnu yönetici dilinin niteliği akademik olarak tartışmalıdır: Proto-Türkçe/Erken Türkçe (Golden, Taşağıl, Tekin tartışmaları), Yeniseyce (Pulleyblank, Vovin) ve çok dilli bozkır konfederasyonu görüşleri bir arada değerlendirilir.",
        "Tarihsel/siyasal kimlik ile dilsel kimlik farklıdır: Xiongnu bozkır devlet geleneği sonraki Türk kağanlıklarını derinden etkilemiş olsa da Hunların kesin olarak yalnızca Türkçe konuştuğu kanıtlanmış bir olgu olarak sunulamaz.",
      ],
      en: [
        "Modu Chanyu's c. 209 BCE accession, dual Left/Right wing governance, and decimal military system are securely attested in Sima Qian's Shiji.",
        "Chinese annals transcribe Xiongnu titles and glosses (Chanyu, Chengli, Qutu), yet zero direct Turkic-language texts survive from the Xiongnu era.",
        "The Xiongnu ruling language remains debated among Proto-Turkic, Yeniseian (Pulleyblank, Vovin), and multilingual steppe confederation hypotheses.",
        "Political/historical continuity differs from proven linguistic identity; Xiongnu cannot be presented as conclusively proven monolingual Turkic.",
      ],
    },
    summary: {
      tr: "Mete Han'ın MÖ 209 civarında kurumsallaştırdığı Asya Hun (Xiongnu) İmparatorluğu, İç Asya bozkır devlet geleneğinin tarihsel referans noktasıdır. Ancak Hun döneminden günümüze doğrudan Türkçe yazılı metin ulaşmadığından, Xiongnu konfederasyonunun dilsel bileşimi üzerine bilimsel tartışmalar ve kanıt sınırları açık biçimde belirtilmelidir.",
      en: "The Xiongnu Empire centralized by Modu Chanyu around 209 BCE serves as a pivotal historical reference point for Inner Asian steppe statehood. Because no direct Turkic texts survive from this period, scholarly debates and evidential limits regarding Xiongnu linguistic identity are transparently presented.",
    },
    academicNote: {
      tr: "Önemli bilimsel uyarı: Mete Han'ın siyasal tarihi birincil Çin yıllıklarıyla kesindir; fakat Xiongnu dilinin kesin olarak Türkçe olduğu kanıtlanmamıştır. Çok kavimli ve çok dilli konfederasyon modeli günümüzde geniş destek görmektedir.",
      en: "Key scholarly caution: Modu Chanyu's political history is attested in Chinese annals, but Xiongnu's exact linguistic affiliation remains unproven; a multi-ethnic confederation model is widely favored.",
    },
    sourceIds: ["sima-qian-shiji", "tasagil-2023", "vovin-xiongnu", "golden-1992"],
  },
  {
    id: "gokturk",
    slug: "gokturk-donemi",
    order: 3,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Birincil epigrafik taş yazıtlar (Çoyr, Tonyukuk, Kül Tigin, Bilge Kağan, Bugut) + Çin/Bizans yıllıkları",
      en: "Primary stone epigraphy (Choyr, Tonyukuk, Kul Tigin, Bilge Khagan, Bugut) + Tang & Byzantine annals",
    },
    startYear: 552,
    endYear: 745,
    dateLabel: { tr: "552 – 745 (Yazıtlar: 682–735)", en: "552 – 745 CE (Inscriptions: 682–735)" },
    title: { tr: "Göktürk Dönemi (I. ve II. Kağanlık · Orhon Türkçesi)", en: "Göktürk Period (1st & 2nd Khaganates · Orkhon Turkic)" },
    subtitle: { tr: "Yazılı Belgelerle Kanıtlanan İlk Türk Edebiyat ve Devlet Dili", en: "Earliest Directly Attested Turkic State & Literary Language" },
    region: { tr: "Ötüken, Orhon Vadisi, Tula Vadisi (Moğolistan) ve Batı Türkistan", en: "Ötüken, Orkhon & Tuul Valleys (Mongolia) & Western Turkestan" },
    coordinates: { lat: 47.55, lng: 102.84 },
    scripts: ["gokturk-runic", "sogdian"],
    keyFigures: ["Bumin Kağan", "İstemi Yabgu", "İlteriş Kutluk Kağan", "Bilge Kağan", "Kül Tigin", "Bilge Tonyukuk", "Yollug Tigin"],
    keyWorks: ["Bugut Yazıtı (581, Soğdca)", "Çoyr Yazıtı (682–691)", "Tonyukuk Yazıtı (~720–726)", "Kül Tigin Yazıtı (732)", "Bilge Kağan Yazıtı (735)"],
    linguisticHighlights: {
      tr: [
        "552'de Bumin Kağan ve İstemi Yabgu tarafından kurulan Birinci Göktürk Kağanlığı ile 'Türk' (Türük) adı tarihte ilk kez resmî devlet adı olarak kayda geçti.",
        "682'de İlteriş Kutluk Kağan önderliğinde kurulan İkinci Göktürk Kağanlığı, Çoyr, Tonyukuk, Kül Tigin ve Bilge Kağan anıtlarıyla doğrudan belgelenmiş ilk büyük Türkçe metin külliyatını bıraktı.",
        "38 harfli Göktürk runiform alfabesi, kalın/ince ünsüz çiftleriyle Türkçenin ünlü uyumuna kusursuz biçimde uyarlanmıştır; 1893'te Vilhelm Thomsen tarafından çözümlenmiştir.",
        "Söz içi/sonu /d/ sesi korunur (adaq 'ayak', edgü 'iyi', bodun 'millet'); gelişmiş hitabet üslubu, yazıt öncesi köklü bir sözlü ve idari geleneği yansıtır.",
      ],
      en: [
        "The First Turkic Khaganate (552, Bumin Khagan & Istämi Yabgu) marks the first official state use of the name 'Türk' (Türük).",
        "The Second Khaganate (682, Ilterish Qutlugh) produced the Choyr, Tonyukuk, Kul Tigin, and Bilge Khagan stelae—the earliest extensive Turkic texts.",
        "The 38-sign Old Turkic runiform script pairs back/front consonants to match vowel harmony; deciphered by Vilhelm Thomsen in 1893.",
        "Retains intervocalic/final /d/ (adaq, edgü, bodun); refined political rhetoric testifies to a mature pre-existing oral tradition.",
      ],
    },
    summary: {
      tr: "Birinci Göktürk Kağanlığı (552–630/659) Türk siyasal kimliğini Avrasya çapında kurumsallaştırırken, İkinci Göktürk Kağanlığı (682–744) Orhon ve Tula vadilerinde dikilen anıtlarla Türkçenin doğrudan belgelenmiş yazılı tarihini başlatır. Bilge Kağan, Kül Tigin, Tonyukuk ve Yollug Tigin'in metinleri hem tarihsel hem dilbilimsel temel ölçüttür.",
      en: "While the First Turkic Khaganate established 'Türk' as an imperial identity across Eurasia, the Second Khaganate inaugurated directly attested Turkic written history through the monumental inscriptions of Tonyukuk, Kul Tigin, and Bilge Khagan.",
    },
    academicNote: {
      tr: "Orhon Vadisi Kültürel Peyzajı 2004'te UNESCO Dünya Mirası Listesi'ne alınmıştır. I. Kağanlık dönemindeki Bugut Yazıtı'nın (581) Soğdca olması, erken dönem bürokrasisinde Soğd kâtiplerinin rolünü gösterir.",
      en: "The Orkhon Valley was inscribed as a UNESCO World Heritage site in 2004; the 581 Bugut stele in Sogdian reflects early reliance on Sogdian scribes.",
    },
    sourceIds: ["erdal-2004", "tekin-1991-1995", "tekin-orhon-grameri", "sertkaya-coyr-1998", "unesco-orkhon-2004", "tdv-thomsen-2012"],
  },
  {
    id: "old-uyghur",
    slug: "eski-uygurca",
    order: 4,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "~8.000 Turfan ve Dunhuang el yazması, 538 sivil hukuk sözleşmesi, tıp reçeteleri, tahta blok baskılar ve Uygur yazıtları",
      en: "~8,000 Turfan & Dunhuang manuscripts, 538 civil legal contracts, medical recipes, woodblock prints, and stelae",
    },
    startYear: 745,
    endYear: 1300,
    dateLabel: { tr: "745 – 13. Yüzyıl", en: "745 – 13th Century" },
    title: { tr: "Eski Uygur Türkçesi", en: "Old Uyghur Turkic" },
    subtitle: { tr: "İpek Yolu Çok Alfabeli Yazma, Çeviri, Hukuk ve Tıp Geleneği", en: "Silk Road Multi-Script Manuscript, Translation, Law & Medicine" },
    region: { tr: "Ötüken–Karabalgasun, Turfan (Koço), Beşbalık, Dunhuang, Kansu", en: "Ötüken–Karabalghasun, Turfan (Qocho), Beshbalik, Dunhuang, Gansu" },
    coordinates: { lat: 42.95, lng: 89.19 },
    scripts: ["old-uyghur", "sogdian", "gokturk-runic", "manichaean", "brahmi", "syriac", "regional-traditions"],
    keyFigures: ["Moyan Çor (Bayan Çor)", "Bögü Kağan", "Şıŋko Şeli Tutung", "Aprın Çor Tigin", "Pratyaya Şiri"],
    keyWorks: [
      "Irk Bitig (Runik kâğıt kodeks, 9.–10. yy.)",
      "Altun Yaruk & Säkiz Yükmäk Yaruk (Budist çeviriler)",
      "Huastuanift (Maniheist tövbe duası)",
      "538 Eski Uygur Hukuk Belgesi (alım-satım, borç, vasiyet)",
      "Uygur Tıp ve Farmakoloji Metinleri (Zur Heilkunde der Uiguren)",
    ],
    linguisticHighlights: {
      tr: [
        "Yalnızca dinî (Budizm, Maniheizm, Nasturi Hristiyanlık) metinlerle sınırlı değildir: günümüze 538 sivil hukuk sözleşmesi (alım-satım, borç, kira, vasiyet, evlat edinme), tıp/reçete metinleri, astronomi/takvim kayıtları ve şiirler ulaşmıştır.",
        "Sanskrit, Çince, Soğdca, Toharca ve Tibetçeden yapılan sistemli çevirilerle Türkçenin ilk gelişmiş felsefe, hukuk ve tıp terim hazinesi kuruldu.",
        "Aynı dil Eski Uygur, Runik (Irk Bitig), Mani, Brahmi ve Süryani alfabeleriyle yazıldı (allografi); Turfan'da tahta blok baskı tekniği uygulandı.",
        "Sesbilgisinde y- ~ n- diyalektolojik katmanları (y- ve n- ağızları) ile /d/ sesinin korunumu izlenir; Modern Uygurca doğrudan Eski Uygurcanın değil, Karahanlı–Çağatay çizgisinin devamıdır.",
      ],
      en: [
        "Far beyond religious texts (Buddhism, Manichaeism, Church of the East): preserves 538 civil legal contracts (sales, loans, wills, adoptions), medical prescriptions, astronomy, and poetry.",
        "Systematic translations from Sanskrit, Chinese, Sogdian, Tocharian, and Tibetan forged Turkic's earliest philosophical, legal, and medical terminologies.",
        "Written across Old Uyghur, Runiform (Irk Bitig), Manichaean, Brahmi, and Syriac scripts, including early woodblock printing.",
        "Modern Uyghur descends from the Karakhanid–Chagatai line rather than directly from Old Uyghur.",
      ],
    },
    summary: {
      tr: "Uygur Kağanlığı (744–840) ve ardından Turfan (Koço) vaha devletlerinde gelişen Eski Uygur Türkçesi, Türkçeyi bozkır taş yazıtlarından yerleşik kâğıt kitap, rulo, blok baskı, hukuk sözleşmesi ve tıp reçetesi diline dönüştürdü. Berlin Turfan Koleksiyonu'ndaki ~8.000 fragman ve Dunhuang yazmaları bu zengin medeniyetin birinci el tanıklarıdır.",
      en: "Developing in the Uyghur Khaganate (744–840) and the settled Turfan (Qocho) kingdom, Old Uyghur transformed Turkic into a mature Silk Road language of manuscripts, block prints, translations, civil law, and medicine.",
    },
    academicNote: {
      tr: "Berker Keskin (2022, TDK) 538 Eski Uygur hukuk belgesini, R. Rahmeti Arat (Rachmati 1930–1932) ise Uygur tıp metinlerini sistematik biçimde yayımlamıştır. Bu durum Eski Uygurcanın çok yönlü bir kent ve bilim dili olduğunu kanıtlar.",
      en: "538 legal documents (Keskin 2022) and Turfan medical prescriptions (Rachmati 1930–1932; Orientalia Suecana) prove Old Uyghur was a full civic and scientific language.",
    },
    sourceIds: ["erdal-2004", "raschmann-2024", "bbaw-turfan", "keskin-uygur-hukuk-2022", "rachmati-heilkunde-1930", "brill-etlo-runiform"],
  },
  {
    id: "karakhanid",
    slug: "karahanli-turkcesi",
    order: 5,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Birincil el yazmaları (Millet Ktp. DLT, Viyana/Kahire/Fergana Kutadgu Bilig, Ayasofya Atebetü'l-Hakâyık) ve UNESCO kayıtları",
      en: "Primary manuscripts (DLT, Kutadgu Bilig, Atebetü'l-Hakâyık) and later Yasawi manuscript collections",
    },
    startYear: 1000,
    endYear: 1250,
    dateLabel: { tr: "11.–13. Yüzyıl", en: "11th–13th Century" },
    title: { tr: "Karahanlı Türkçesi (Hakaniye)", en: "Karakhanid Turkic (Khakani)" },
    subtitle: { tr: "İslamiyet, Arap Yazısına Geçiş ve Kurucu Dört Büyük Eser", en: "Islamic Synthesis, Arabic Script Adoption & Four Foundational Works" },
    region: { tr: "Kaşgar, Balasagun, Semerkant, Özkent, Yesi", en: "Kashgar, Balasagun, Samarkand, Uzgen, Yasi" },
    coordinates: { lat: 39.47, lng: 75.99 },
    scripts: ["arabic", "old-uyghur"],
    keyFigures: ["Yusuf Has Hacib", "Kaşgarlı Mahmud", "Edib Ahmed Yüknekî", "Hoca Ahmed Yesevî"],
    keyWorks: [
      "Kutadgu Bilig (1069–1070, Yusuf Has Hacib)",
      "Dîvânu Lugâti't-Türk (1072–1074, Kaşgarlı Mahmud)",
      "Atebetü'l-Hakâyık (12. yy., Edib Ahmed Yüknekî)",
      "Dîvân-ı Hikmet geleneği (Ahmed Yesevî, ö. 1166)",
    ],
    linguisticHighlights: {
      tr: [
        "İslamiyet'in kabulüyle Arapça ve Farsçadan dinî, felsefi ve ilmî terimler girmeye başladı; Arap alfabesi okutucu harflerle (hurûf-ı imlâ) Türkçeye uyarlanırken Eski Uygur yazısı da paralel olarak sürdü.",
        "Kutadgu Bilig (6.645 beyit) ilk İslami Türk siyasetnamesi; Dîvânu Lugâti't-Türk (~7.500 madde, ilk Türk dünyası haritası) karşılaştırmalı Türk dilbiliminin kurucu başyapıtıdır.",
        "Atebetü'l-Hakâyık 1444 Semerkand Uygur harfli nüshasıyla çift alfabeli aktarımı; Dîvân-ı Hikmet ise hece vezni ve tasavvuf halk şiiri geleneğinin başlangıcını temsil eder.",
        "Eski Türkçe /d/ sesinin peltek /ð/ üzerinden /y/'ye doğru geçiş evresi (adaq > aðaq) bu dönemde açıkça belgelenir.",
      ],
      en: [
        "Islamic conversion introduced Arabic/Persian scholarly vocabulary and Arabic script adaptation while Old Uyghur script persisted in parallel.",
        "Kutadgu Bilig (6,645 couplets) founded Islamic Turkic statecraft poetry; Diwan Lughat al-Turk (~7,500 entries + earliest Turkic map) founded comparative Turkology.",
        "Atebetü'l-Hakâyık (1444 Uyghur-script Samarkand copy) reflects bi-script transmission; Divan-ı Hikmet anchored Turkic Sufi vernacular verse.",
        "Documents the phonological transition of Old Turkic /d/ > /ð/ toward /y/ (adaq > aðaq).",
      ],
    },
    summary: {
      tr: "Karahanlı Devleti döneminde Türkçe, İslam medeniyetiyle kurduğu derin kültürel sentez sonucunda Hakaniye yazı diliyle büyük bir bilimsel ve edebî atılım gerçekleştirdi. Yusuf Has Hacib, Kaşgarlı Mahmud, Edib Ahmed Yüknekî ve Ahmed Yesevî, sonraki yüzyılların Türk dili ve edebiyatını belirleyen dört ana sütunu oluşturdu.",
      en: "Under the Karakhanids, Turkic underwent a landmark scholarly and literary synthesis with Islamic civilization through the four foundational legacies of Yusuf Khass Hajib, Mahmud al-Kashgari, Edib Ahmed Yüknekî, and Ahmad Yasawi.",
    },
    academicNote: {
      tr: "Metin tenkidi notu: Dîvânu Lugâti't-Türk 2017'de UNESCO Dünya Belleği'ne alınmıştır. Dîvân-ı Hikmet'in ise 12. yüzyıldan kalma doğrudan nüshası yoktur; eldeki yazmalar 16.–17. yüzyıllarda Yesevî geleneği içinde derlenmiş geç dönem kopyalarıdır (Eraslan 1994).",
      en: "Textual note: Diwan Lughat al-Turk entered UNESCO Memory of the World in 2017. For Divan-ı Hikmet, no 12th-century autograph survives; extant manuscripts are 16th–17th century compilations of the Yasawi tradition.",
    },
    sourceIds: ["unesco-diwan-2017", "tdv-kutadgu-2002", "yildirim-capa-2022-atebet", "tdv-divan-hikmet-1994", "tdv-karahanlilar-2001", "erdal-2004"],
  },
  {
    id: "khwarazmian",
    slug: "harezm-turkcesi",
    order: 6,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Birincil el yazmaları (Kısasü'l-Enbiyâ, Nehcü'l-Ferâdis, Muhabbetnâme, Hüsrev ü Şîrîn) ve Altın Orda yarlıkları",
      en: "Primary manuscripts (Qisas al-Anbiya, Nahj al-Faradis, Mahabbatnama, Khosrow and Shirin) and Golden Horde decrees",
    },
    startYear: 1250,
    endYear: 1400,
    dateLabel: { tr: "13.–14. Yüzyıl (Orta Türkçe I)", en: "13th–14th Century (Middle Turkic I)" },
    title: { tr: "Harezm Türkçesi", en: "Khwarazmian Turkic" },
    subtitle: { tr: "Karahanlıdan Çağataycaya Geçiş Köprüsü", en: "Transitional Literary Bridge from Karakhanid to Chagatai" },
    region: { tr: "Harezm, Aşağı Seyhun, Altın Orda Doğusu (Saray, Ürgenç)", en: "Khwarazm, Lower Syr Darya, Eastern Golden Horde" },
    coordinates: { lat: 41.55, lng: 60.63 },
    scripts: ["arabic", "old-uyghur"],
    keyFigures: ["Nâsırüddin Rabgûzî", "Mahmud bin Ali el-Kerderî", "Hârezmî", "Kutb"],
    keyWorks: [
      "Kısasü'l-Enbiyâ (Rabgûzî, 1310)",
      "Hüsrev ü Şîrîn (Kutb, 1341–1342)",
      "Muhabbetnâme (Hârezmî, 1353)",
      "Nehcü'l-Ferâdis (Mahmud b. Ali, ~1358)",
    ],
    linguisticHighlights: {
      tr: [
        "Karahanlı yazı dili tabanı üzerinde Oğuz ve Kıpçak unsurlarının harmanlandığı karakteristik Orta Türkçe geçiş dönemidir.",
        "Eski Türkçe /d/ > /ð/ sesinin kesin biçimde /y/'ye dönüşümü (adaq > ayaq) tamamlanmıştır.",
        "Nehcü'l-Ferâdis (40 hadis etrafında yalın Harezm nesri) ve Rabgûzî'nin Kısasü'l-Enbiyâ'sı (1310) Orta Asya Türk mensur edebiyatının temel kaynaklarıdır.",
        "Muhabbetnâme (1353) hem Uygur hem Arap harfli nüshalarıyla dönemdeki çift alfabeli kitap kültürünü sürdürür.",
      ],
      en: [
        "Transitional Middle Turkic literary language blending Oghuz and Kipchak traits onto a Karakhanid foundation.",
        "Completes the shift Old Turkic /d/ > /ð/ > /y/ (adaq > ayaq).",
        "Nahj al-Faradis (~1358) and Rabghuzi's Qisas al-Anbiya (1310) are key monuments of early Central Asian Turkic prose.",
        "Mahabbatnama (1353) survives in both Old Uyghur and Arabic scripts.",
      ],
    },
    summary: {
      tr: "Moğol dönemi sonrasında Harezm, Aşağı Seyhun ve Altın Orda kültür merkezlerinde gelişen Harezm Türkçesi, Karahanlı mirasını klasik Çağatay Türkçesine bağlayan temel Orta Türkçe halkasıdır.",
      en: "Flourishing across Khwarazm, the Syr Darya, and the Golden Horde, Khwarazmian Turkic linked the Karakhanid heritage to Classical Chagatai.",
    },
    academicNote: {
      tr: "Nehcü'l-Ferâdis'in harekeli Yeni Cami nüshası (1360) 14. yüzyıl Harezm Türkçesinin ünlü sistemini doğrudan gözlemlemeye olanak tanır (Bilgin 2006).",
      en: "The vocalized 1360 Yeni Cami manuscript of Nahj al-Faradis offers direct evidence for 14th-century Khwarazmian vocalism.",
    },
    sourceIds: ["tdv-nehcul-feradis-2006", "tdv-cagatay-1993", "ercilasun-2004", "johanson-csato-2022"],
  },
  {
    id: "kipchak",
    slug: "kipcak-turkcesi",
    order: 7,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Çok alfabeli birincil kaynaklar: Codex Cumanicus (Latin), Memlük gramer/sözlükleri (Arap), Ermeni Kıpçakçası belgeleri",
      en: "Multi-script primary sources: Codex Cumanicus (Latin), Mamluk Arabic-script grammars, Armeno-Kipchak records",
    },
    startYear: 1250,
    endYear: 1500,
    dateLabel: { tr: "13.–15. Yüzyıl (Orta Türkçe II)", en: "13th–15th Century (Middle Turkic II)" },
    title: { tr: "Tarihsel Kıpçak Türkçesi", en: "Historical Kipchak Turkic" },
    subtitle: { tr: "Deşt-i Kıpçak, Memlük Mısır ve Doğu Avrupa Çok Alfabeli Belgeleri", en: "Dasht-i Qipchaq, Mamluk Egypt & Eastern Europe" },
    region: { tr: "Karadeniz Kuzeyi (Kırım), Altın Orda, Mısır–Suriye, Lehistan–Ukrayna", en: "Pontic Steppe (Crimea), Golden Horde, Mamluk Egypt–Syria, Eastern Europe" },
    coordinates: { lat: 45.0, lng: 35.0 },
    scripts: ["latin-turkish", "arabic", "regional-traditions"],
    keyFigures: ["Ebû Hayyân el-Endelüsî", "Seyf-i Sarâyî", "İtalyan & Fransisken Derleyiciler"],
    keyWorks: [
      "Codex Cumanicus (13.–14. yy., Venedik Marciana)",
      "Kitâbü'l-İdrâk li-Lisâni'l-Etrâk (Ebû Hayyân, 1312)",
      "Gülistân Tercümesi (Seyf-i Sarâyî, 1391)",
      "Et-Tuhfetü'z-Zekiyye (15. yy.) & Ermeni Kıpçakçası Defterleri",
    ],
    linguisticHighlights: {
      tr: [
        "Hece sonu /g/-/ğ/ seslerinin /w/ veya /y/'ye dönüşmesi (tağ > taw, suğ > suw) Kıpçak sesbilgisinin ana işaretidir.",
        "Codex Cumanicus, Latin harfleriyle kaydedilmiş ilk kapsamlı Türkçe sözlük, dilbilgisi, ilahi ve 46 Kuman bilmecesi derlemesidir.",
        "Mısır-Suriye'deki Memlük Sultanlığı'nda Arap filoloji geleneğiyle çok sayıda Kıpçakça-Oğuzca sözlük ve okçuluk/binicilik kitabı yazıldı.",
        "16.–17. yüzyıllarda Lviv ve Kamyanets'teki Ermeni cemaati mahkeme kayıtlarını Ermeni harfli Kıpçak Türkçesiyle tuttu.",
      ],
      en: [
        "Syllable-final -g/-ğ > -w/-y (tağ > taw, suğ > suw) is the hallmark diagnostic feature of Kipchak.",
        "Codex Cumanicus preserves the earliest extensive Latin-script Kipchak lexicon, grammatical notes, hymns, and 46 Cuman riddles.",
        "Mamluk Egypt produced numerous Arabic-script Kipchak grammars, dictionaries, and equestrian treatises.",
        "Armenian communities in 16th–17th c. Lviv/Kamianets recorded municipal court registers in Armeno-Kipchak.",
      ],
    },
    summary: {
      tr: "Kıpçak Türkçesi, Orta Çağ'da Avrasya bozkırlarından Mısır'daki Memlük Sultanlığı'na ve Doğu Avrupa'ya uzanan geniş bir coğrafyada Latin, Arap ve Ermeni alfabeleriyle belgelenmiş; çağdaş Kazakça, Tatarca, Başkurtça, Kırgızca ve Kırım Tatarcasının tarihî zeminini oluşturmuştur.",
      en: "Attested from the Pontic steppe to Mamluk Egypt and Eastern Europe across Latin, Arabic, and Armenian scripts, Historical Kipchak laid the foundations for modern Kazakh, Tatar, Bashkir, Kyrgyz, and Crimean Tatar.",
    },
    academicNote: {
      tr: "Codex Cumanicus'un İtalyan (ticari sözlük) ve Alman/Fransisken (dinî/bilmece) bölümleri 14. yüzyıl Karadeniz kuzeyi Türkçesinin canlı konuşma biçimlerini korur (MacKenzie 1992/2013).",
      en: "The Italian mercantile and German Franciscan parts of the Codex Cumanicus preserve vivid 14th-century spoken Cuman-Kipchak.",
    },
    sourceIds: ["iranica-codex-cumanicus-1992", "johanson-csato-2022", "ercilasun-2004", "brill-etlo-classification"],
  },
  {
    id: "chagatai",
    slug: "cagatay-turkcesi",
    order: 8,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Yüzlerce birincil yazma nüsha (Herat, Semerkant, İstanbul, Tahran, Londra koleksiyonları)",
      en: "Hundreds of primary manuscripts across Herat, Samarkand, Istanbul, Tehran, and London collections",
    },
    startYear: 1400,
    endYear: 1900,
    dateLabel: { tr: "15.–19. Yüzyıl (Orta Türkçe III)", en: "15th–19th Century (Middle Turkic III)" },
    title: { tr: "Çağatay Türkçesi", en: "Chagatai Turkic" },
    subtitle: { tr: "Orta Asya'nın Klasik Ortak Yazı Dili ve Timurlu Rönesansı", en: "Classical Transregional Literary Language of Central Asia" },
    region: { tr: "Herat, Semerkant, Buhara, Fergana, Kaşgar, Kabil–Agra", en: "Herat, Samarkand, Bukhara, Fergana, Kashgar, Kabul–Agra" },
    coordinates: { lat: 34.35, lng: 62.2 },
    scripts: ["arabic", "old-uyghur"],
    keyFigures: ["Ali Şîr Nevâî (1441–1501)", "Zahîrüddîn Muhammed Bâbür (1483–1530)", "Lutfî", "Sekkâkî", "Hüseyin Baykara", "Ebu'l-Gazi Bahadır Han"],
    keyWorks: [
      "Muhâkemetü'l-Lugateyn (Ali Şîr Nevâî, 1499)",
      "Hamse & Mecâlisü'n-Nefâis (Ali Şîr Nevâî)",
      "Bâbürnâme (Zahîrüddîn Muhammed Bâbür, 16. yy.)",
      "Şecere-i Terâkime & Şecere-i Türk (Ebu'l-Gazi, 17. yy.)",
    ],
    linguisticHighlights: {
      tr: [
        "Timurlu kültür merkezleri Herat ve Semerkant'ta olgunlaşan Çağatayca, beş yüzyıl boyunca Orta Asya'dan Hindistan'daki Babürlü sarayına dek ortak yazı dili oldu.",
        "Ali Şîr Nevâî, Muhâkemetü'l-Lugateyn'de (1499) Türkçenin 100 fiil kökü ve incelikli türetim gücü üzerinden Farsça karşısındaki edebî yetkinliğini bilimsel örneklerle savundu.",
        "Bâbür Şah'ın Bâbürnâme'si, yalın ve gözlemci Çağatay nesrinin dünya çapında tanınan otobiyografik başyapıtıdır.",
        "Çağatay Türkçesi, çağdaş Özbekçe ve Yeni Uygurcanın doğrudan klasik edebî öncülüdür.",
      ],
      en: [
        "Maturing in Timurid Herat and Samarkand, Chagatai served for five centuries as Central Asia's transregional literary standard, reaching Mughal India.",
        "Ali-Shir Nava'i's Muhakamat al-Lughatayn (1499) systematically demonstrated Turkic's lexical and derivational richness alongside Persian.",
        "Babur's Baburnama stands as an internationally celebrated autobiographical masterpiece of clear Chagatai prose.",
        "Chagatai is the direct classical literary predecessor of Modern Uzbek and Modern Uyghur.",
      ],
    },
    summary: {
      tr: "Klasik Çağatay Türkçesi, Harezm Türkçesinin devamı olarak 15. yüzyılda Ali Şîr Nevâî'nin eserleriyle en yüksek edebî standardına ulaştı. 19. yüzyıl sonuna kadar Mâverâünnehir, Doğu Türkistan, Harezm ve İdil-Ural aydınları arasında ortak yüksek yazı dili işlevini sürdürdü.",
      en: "Continuing Khwarazmian Turkic, Classical Chagatai reached its zenith in 15th-century Herat under Ali-Shir Nava'i and functioned as Central Asia's shared high literary language until the late 19th century.",
    },
    academicNote: {
      tr: "Kemal Eraslan (1993) Çağatay edebiyatını Erken (15. yy. ilk yarısı), Klasik (Nevâî–Bâbür dönemi) ve Geç/Son dönem (17.–19. yy.) olarak üç evrede sınıflandırır.",
      en: "Kemal Eraslan (1993) divides Chagatai into Early, Classical (Nava'i–Babur), and Late (17th–19th c.) phases.",
    },
    sourceIds: ["tdv-cagatay-1993", "tdv-baburname", "ercilasun-2004", "johanson-csato-2022"],
  },
  {
    id: "old-anatolian",
    slug: "eski-anadolu-turkcesi",
    order: 9,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Birincil harekeli yazmalar (Yunus Emre, Âşık Paşa, Dede Korkut Dresden/Vatikan nüshaları, Anadolu Beylikleri vakfiyeleri)",
      en: "Primary vocalized manuscripts (Yunus Emre, Aşık Pasha, Dede Korkut Dresden/Vatican MSS, Beylik documents)",
    },
    startYear: 1200,
    endYear: 1500,
    dateLabel: { tr: "13.–15. Yüzyıl (Orta Türkçe IV)", en: "13th–15th Century (Middle Turkic IV)" },
    title: { tr: "Eski Anadolu Türkçesi (Eski Oğuzca)", en: "Old Anatolian Turkish (Old Oghuz)" },
    subtitle: { tr: "Oğuz Türkçesinin Anadolu ve Azerbaycan'da Yazı Diline Dönüşümü", en: "Emergence of Oghuz Turkic as a Literary Language in Anatolia" },
    region: { tr: "Anadolu (Konya, Kırşehir, Karaman, Bursa) ve Azerbaycan Sahası", en: "Anatolia (Konya, Kırşehir, Karaman, Bursa) & Azerbaijan" },
    coordinates: { lat: 37.87, lng: 32.48 },
    scripts: ["arabic"],
    keyFigures: ["Yunus Emre (~1240–1320)", "Âşık Paşa (1272–1333)", "Karamanoğlu Mehmed Bey", "Ahmedî", "Kadı Burhaneddin", "Nesîmî"],
    keyWorks: [
      "Yunus Emre Divanı & Risâletü'n-Nushiyye",
      "Garibnâme (Âşık Paşa, 1330)",
      "Kitâb-ı Dede Korkut (15. yy. yazmaları)",
      "İskendernâme (Ahmedî) & Vesîletü'n-Necât (Süleyman Çelebi)",
    ],
    linguisticHighlights: {
      tr: [
        "Oğuzca ses değişimleri (t- > d-, k- > g-, ek başı g- düşmesi: bolğan > olan) ilk kez bağımsız bir yazı dili standardı kazandı.",
        "Anadolu Beylikleri döneminde (1277 Karamanoğlu fermanı, Âşık Paşa'nın Türkçe savunusu) Farsça ve Arapça karşısında Türkçeyle telif ve tercüme seferberliği başladı.",
        "Yunus Emre'nin sade ve lirik tasavvuf Türkçesi ile Dede Korkut'un Oğuz destan-hikâye dili dönemin iki büyük zirvesidir.",
        "Harekeli Arap yazısı sayesinde dönemin yuvarlaklaşma ve kapalı /ė/ özellikleri ayrıntılı biçimde izlenebilir.",
      ],
      en: [
        "Consolidation of Oghuz sound shifts (t- > d-, k- > g-, loss of suffix-initial g-: bolğan > olan) in an independent literary norm.",
        "Conscious patronage of Turkish across the Anatolian Beyliks (e.g., Aşık Pasha's Garibname, 1330).",
        "Yunus Emre's luminous mystical verse and the Book of Dede Korkut represent dual peaks of poetic and narrative expression.",
        "Frequent Arabic vowel diacritics (harakat) illuminate historical rounding and closed /ė/ vowels.",
      ],
    },
    summary: {
      tr: "Anadolu Selçuklu sonu ve Anadolu Beylikleri çağında Batı Oğuz Türkçesi bağımsız, duru ve üretken bir edebiyat, tasavvuf ve bilim diline dönüştü. Hem Osmanlı/Türkiye Türkçesinin hem de Azerbaycan Türkçesinin doğrudan tarihî kurucu katmanıdır.",
      en: "During the late Seljuk and Beylik eras, West Oghuz crystallized into a clear literary language of poetry, Sufism, and science—forming the shared foundation of Ottoman/Modern Turkish and Azerbaijani.",
    },
    academicNote: {
      tr: "Eski Anadolu Türkçesi, Osmanlı Türkçesinden kopuk bir dil değil, Batı Oğuz yazı dilinin 13.–15. yüzyıl erken evresidir.",
      en: "Old Anatolian Turkish is not separate from Ottoman Turkish; it is the 13th–15th century foundational phase of the same West Oghuz written language.",
    },
    sourceIds: ["johanson-csato-2022", "ercilasun-2004", "unesco-dede-qorqud-2018", "tdk-tekin-2023"],
  },
  {
    id: "ottoman",
    slug: "osmanli-turkcesi",
    order: 10,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Milyonlarca Osmanlı arşiv belgesi, divanlar, kronikler, Müteferrika matbu eserleri, sözlük ve gramerler",
      en: "Millions of archival registers, Divans, chronicles, Müteferrika prints, dictionaries, and grammars",
    },
    startYear: 1500,
    endYear: 1839,
    dateLabel: { tr: "16. yy. – 1839 (Klasik Osmanlı Türkçesi)", en: "16th Century – 1839 (Classical Ottoman Turkish)" },
    title: { tr: "Osmanlı Türkçesi", en: "Ottoman Turkish" },
    subtitle: { tr: "Devlet, Bilim, Matbaa, Divan ve Halk Edebiyatı Dili", en: "Imperial State, Science, Print, Divan & Folk Literary Language" },
    region: { tr: "İstanbul, Anadolu, Balkanlar, Kırım, Doğu Akdeniz", en: "Istanbul, Anatolia, Balkans, Crimea, Eastern Mediterranean" },
    coordinates: { lat: 41.01, lng: 28.97 },
    scripts: ["arabic", "regional-traditions"],
    keyFigures: ["Fuzûlî", "Bâkî", "Nef'î", "Nedîm", "Evliya Çelebi", "Kâtip Çelebi", "Karacaoğlan", "İbrâhim Müteferrika"],
    keyWorks: [
      "Fuzûlî & Bâkî Divanları",
      "Seyahatnâme (Evliya Çelebi, 17. yy.)",
      "Cihânnümâ (Kâtip Çelebi)",
      "Vankulu Lugati (1729 — Müteferrika Matbaası ilk basılı eseri)",
      "Meninski Thesaurus (1680) & Erken Sözlük-Gramerler",
    ],
    linguisticHighlights: {
      tr: [
        "Kritik bilimsel ilke: Osmanlı Türkçesi Türkçeden bağımsız bir dil veya ayrı bir dil ailesi değildir; Eski Anadolu Türkçesinin devamı olan Batı Oğuz Türkçesinin 16.–20. yüzyıl başı tarihsel evresidir.",
        "Dönemlendirme: Erken (15. yy. sonu–16. yy.), Klasik (16.–18. yy.) ve Geç/Yenileşme dönemi (19. yy.–1928) Osmanlı Türkçesi olarak incelenir.",
        "Ses ve biçim çekirdeği (ekler, fiil çekimi, temel sözdizimi) tamamen Türkçe kalırken, devlet/hukuk/bilim ve Divan şiirinde yoğun Arapça–Farsça sözcük ve terkipler kullanıldı; buna paralel olarak Halk/Âşık edebiyatı (Karacaoğlan, Pir Sultan, Dadaloğlu) sade Türkçeyi yaşattı.",
        "1727'de İbrâhim Müteferrika'nın kurduğu ilk Osmanlı-Türk matbaası (ilk kitap 1729 Vankulu Lugati) basılı sözlükçülük, tarih ve coğrafya yayımcılığını başlattı.",
      ],
      en: [
        "Key scholarly principle: Ottoman Turkish is not a separate language family or non-Turkic language; it is the 16th–early 20th c. historical stage of West Oghuz Turkish continuing Old Anatolian Turkish.",
        "Periodized into Early, Classical (16th–18th c.), and Late/Reform-era Ottoman Turkish.",
        "Retained fully Turkic morphosyntax while incorporating extensive Arabic/Persian lexicon in chancery, science, and Divan verse—parallel to plain Turkish Folk/Ashik literature.",
        "İbrahim Müteferrika's 1727 printing press (opening with the 1729 Vankulu dictionary) inaugurated Ottoman Turkish print culture and lexicography.",
      ],
    },
    summary: {
      tr: "Osmanlı Türkçesi, Eski Anadolu Türkçesinin doğrudan devamı olarak üç kıtada devlet yönetimi, hukuk, bilim ve edebiyat dili işlevi gördü. Saray ve medresede Arapça-Farsça unsurlarla zenginleşen yüksek üslubun yanında, Evliya Çelebi'nin canlı anlatımı, Halk edebiyatı ve 1727 sonrası matbaa/sözlük çalışmaları Türkçenin çok katmanlı yapısını oluşturdu.",
      en: "Continuing Old Anatolian Turkish directly, Ottoman Turkish operated across three continents as an imperial language of governance, science, and literature, spanning ornate Divan prose/verse, vibrant Folk traditions, and post-1727 print lexicography.",
    },
    academicNote: {
      tr: "19. yüzyılda Cevdet Paşa'nın Kavâid-i Osmâniyye'si (1851), Ahmed Vefik Paşa'nın Lehçe-i Osmânî'si (1876) ve Şemseddin Sâmi'nin Kâmûs-ı Türkî'si (1901) modern Türkçe sözlükçülük ve dilbilgisinin temelini attı.",
      en: "19th-century works like Kavâid-i Osmâniyye (1851), Lehçe-i Osmânî (1876), and Şemseddin Sâmi's Kâmûs-ı Türkî (1901) laid the foundation of modern Turkish lexicography.",
    },
    sourceIds: ["tdv-fuzuli-1996", "tdv-muteferrika", "ercilasun-2004", "johanson-csato-2022"],
  },
  {
    id: "tanzimat-modernization",
    slug: "tanzimat-ve-modernlesme",
    order: 11,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Birincil 19.–20. yy. gazeteleri, dergiler (Genç Kalemler), sözlükler (Kâmûs-ı Türkî) ve edebî metinler",
      en: "Primary 19th–early 20th c. newspapers, journals (Genç Kalemler), dictionaries, and literary texts",
    },
    startYear: 1839,
    endYear: 1923,
    dateLabel: { tr: "1839 – 1923 (Tanzimat → II. Meşrutiyet)", en: "1839 – 1923 (Tanzimat → Second Constitutional Era)" },
    title: { tr: "Tanzimat ve Türkçede Modernleşme", en: "Tanzimat & Modernization of Turkish" },
    subtitle: { tr: "Gazetecilik, Sadeleşme Tartışmaları, Genç Kalemler ve Yeni Lisan", en: "Journalism, Language Simplification, Genç Kalemler & Yeni Lisan" },
    region: { tr: "İstanbul, Selânik, İzmir, Osmanlı Basın ve Kültür Merkezleri", en: "Istanbul, Salonica, Izmir & Ottoman Print Centers" },
    coordinates: { lat: 40.64, lng: 22.94 },
    scripts: ["arabic", "regional-traditions"],
    keyFigures: ["İbrâhim Şinasi", "Namık Kemal", "Ziya Paşa", "Ahmet Mithat Efendi", "Şemseddin Sâmi", "Ömer Seyfettin", "Ziya Gökalp", "Ali Canip Yöntem"],
    keyWorks: [
      "Tercümân-ı Ahvâl (1860) & Tasvîr-i Efkâr (Şinasi)",
      "Şiir ve İnşa Makalesi (Ziya Paşa, 1868)",
      "Kâmûs-ı Türkî (Şemseddin Sâmi, 1901)",
      "Yeni Lisan Makalesi (Genç Kalemler, Selânik, 1911)",
    ],
    linguisticHighlights: {
      tr: [
        "1860'ta Şinasi'nin Tercümân-ı Ahvâl ile başlattığı özel gazetecilik, noktalama işaretlerinin girişini, kısa cümle yapısını ve halkın anlayacağı sade nesir arayışını tetikledi.",
        "Yeni Osmanlılar (Namık Kemal, Ziya Paşa) ve Ahmet Mithat Efendi basın-roman yoluyla okur kitlesini genişletirken, Servetifünun (1896–1901) sanat kaygısıyla yeniden ağır ve Fransızca sözdiziminden etkilenen bir üslup geliştirdi.",
        "1908 II. Meşrutiyet sonrası 1911'de Selânik'te yayımlanan Genç Kalemler dergisinde Ömer Seyfettin, Ziya Gökalp ve Ali Canip 'Yeni Lisan' hareketini başlattı.",
        "Yeni Lisan ilkeleri: Arapça-Farsça dilbilgisi kurallarının ve tamlamaların bırakılması, konuşma dilindeki yerleşik sözcüklerin korunması ve İstanbul konuşma Türkçesinin yazı diline esas alınması.",
      ],
      en: [
        "Private journalism launched by Şinasi (Tercümân-ı Ahvâl, 1860) introduced punctuation, shorter sentences, and plain prose aimed at a broader public.",
        "Young Ottomans (Namık Kemal, Ziya Paşa) and Ahmet Mithat expanded accessible print prose, whereas Servetifünun (1896–1901) temporarily favored ornate literary syntax.",
        "Following the 1908 Constitutional Revolution, Ömer Seyfettin, Ziya Gökalp, and Ali Canip launched the 'Yeni Lisan' (New Language) movement in Genç Kalemler (Salonica, 1911).",
        "Yeni Lisan discarded Arabic/Persian grammatical rules and izafets while preserving naturalized loanwords and adopting spoken Istanbul Turkish as the literary norm.",
      ],
    },
    summary: {
      tr: "1839 Tanzimat Fermanı'ndan 1923'e uzanan dönem, Osmanlı Türkçesinin modern basın, eğitim, sözlükçülük ve edebiyat aracılığıyla sadeleşerek çağdaş Türkiye Türkçesine evrildiği kritik dönüşüm çağıdır. 1911 Genç Kalemler ve Yeni Lisan hareketi, konuşma dili ile yazı dili arasındaki uçurumu sistemli biçimde kapatan ilk başarılı dil sadeleşme programı olmuştur.",
      en: "Spanning 1839 to 1923, this transformative era reshaped Ottoman Turkish through journalism, modern novels, lexicography, and debates over simplification, culminating in the 1911 Genç Kalemler / Yeni Lisan movement.",
    },
    academicNote: {
      tr: "Şemseddin Sâmi'nin 1901 tarihli Kâmûs-ı Türkî'si, dilin adını 'Osmanlıca' yerine bilinçli biçimde 'Türkçe' olarak adlandırması bakımından döneminin dönüm noktasıdır.",
      en: "Şemseddin Sâmi's 1901 Kâmûs-ı Türkî marked a turning point by consciously naming the language 'Turkish' rather than 'Ottoman'.",
    },
    sourceIds: ["tdv-genc-kalemler-1996", "lewis-1999", "ercilasun-2004", "yilmaz-2011"],
  },
  {
    id: "republic-reform",
    slug: "cumhuriyet-ve-dil-devrimi",
    order: 12,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "1353 sayılı Kanun (1928), TDK kurultay tutanakları, sözlük/terim yayınları ve eleştirel akademik literatür",
      en: "Law No. 1353 (1928), TDK congress minutes, dictionaries, and peer-reviewed historiography",
    },
    startYear: 1923,
    endYear: 1980,
    dateLabel: { tr: "1923 – 1980 (Cumhuriyet & Dil Devrimi)", en: "1923 – 1980 (Republic & Language Reform)" },
    title: { tr: "Cumhuriyet Dönemi ve Dil Devrimi", en: "Republican Era & the Language Reform" },
    subtitle: { tr: "1928 Harf Devrimi, 1932 TDK, Terim Çalışmaları ve Akademik Tartışmalar", en: "1928 Alphabet Reform, TDK (1932), Terminology & Scholarly Debates" },
    region: { tr: "Ankara, İstanbul ve Türkiye Cumhuriyeti Geneli", en: "Ankara, Istanbul & Republic of Türkiye" },
    coordinates: { lat: 39.93, lng: 32.85 },
    scripts: ["latin-turkish", "cyrillic"],
    keyFigures: ["Mustafa Kemal Atatürk", "Sâmih Rifat", "Agop Dilâçar", "Hasan Reşit Tankut", "Nurullah Ataç", "Reşid Rahmeti Arat"],
    keyWorks: [
      "1353 Sayılı Türk Harflerinin Kabul ve Tatbiki Hakkında Kanun (1 Kasım 1928)",
      "Türk Dili Tetkik Cemiyeti / TDK Kuruluşu (12 Temmuz 1932)",
      "Tarama & Derleme Sözlükleri ve Geometri Terimleri Kılavuzu (1937)",
      "TDK Türkçe Sözlük (İlk baskı: 1945)",
    ],
    linguisticHighlights: {
      tr: [
        "1 Kasım 1928 Harf Devrimi ile Türkçenin 8 ünlüsünü eksiksiz karşılayan 29 harfli Latin alfabesi kabul edildi; Millet Mektepleriyle okuryazarlık seferberliği başlatıldı.",
        "1932'de kurulan Türk Dil Kurumu (TDK), Anadolu ağızlarından Derleme Sözlüğü, tarihî metinlerden Tarama Sözlüğü ve fen/hukuk/geometri alanlarında kapsamlı Türkçe terim çalışmaları yürüttü (örn. açı, üçgen, boyut, eşit, bağımsızlık, eğitim, bilim).",
        "1935–1938 yıllarında öne sürülen Güneş-Dil Teorisi, dönemin ulus-devlet kimlik arayışı ve aşırı tasfiyecilik (öztürkçecilik) tartışmaları bağlamında ortaya çıkmış; ancak bilimsel tarihsel dilbilim ölçütleriyle doğrulanamadığı için 1938 sonrasında akademik alanda terk edilmiştir.",
        "Dil Devrimi'nin toplumsal etkileri çok boyutludur: eğitim ve bilim dilinde Türkçe terim üretimi kalıcı başarı sağlarken, aşırı özleştirmecilik, kuşaklar arası söz varlığı farkları ve 1983 sonrası TDK'nin yeniden yapılandırılması Türkiye'de canlı akademik tartışmalara konu olmuştur.",
      ],
      en: [
        "November 1, 1928 Alphabet Reform adopted a 29-letter phonemic Latin alphabet paired with nationwide literacy campaigns (Nation's Schools).",
        "Founded in 1932, TDK produced dialect (Derleme) and historical (Tarama) dictionaries and created enduring scientific/educational terminology (e.g., üçgen, boyut, bilim, eğitim).",
        "The 1935–1938 Sun-Language Theory emerged within 1930s intellectual nationalism and purism debates, but lacked comparative linguistic validity and was abandoned by scholarship after 1938.",
        "Balanced scholarly assessment (Lewis 1999; Aytürk 2004; Yılmaz 2011) notes both lasting success in literacy/scientific Turkish and ongoing debates over purism, generational lexicon shifts, and post-1983 institutional restructuring.",
      ],
    },
    summary: {
      tr: "1923 sonrası Cumhuriyet dil politikaları, 1928 Harf Devrimi ve 1932'de TDK'nin kuruluşuyla modern çağın en kapsamlı dil planlama süreçlerinden birini gerçekleştirdi. Eğitim, hukuk ve bilim dilinde kalıcı Türkçe terimler yerleşirken, 1930'ların Güneş-Dil Teorisi ve özleştirmecilik sınırları akademik dilbilimde eleştirel ve dengeli biçimde değerlendirilmektedir.",
      en: "Post-1923 Republican language planning—anchored by the 1928 Alphabet Reform and the 1932 founding of TDK—transformed literacy and scientific terminology, while sparking enduring scholarly analysis regarding purism and the abandoned 1930s Sun-Language Theory.",
    },
    academicNote: {
      tr: "Dengeli akademik değerlendirme: Hale Yılmaz (2011), Geoffrey Lewis (1999/2002), İlker Aytürk (2004) ve Brill ETLO, Cumhuriyet dil reformunu propaganda veya tek taraflı övgü/yergi yerine çok boyutlu toplumsal ve bilimsel sonuçlarıyla ele alır.",
      en: "Balanced scholarship (Yılmaz 2011; Lewis 1999; Aytürk 2004; Brill ETLO) evaluates the reform objectively across literacy, terminology, purism debates, and intellectual history.",
    },
    sourceIds: ["yilmaz-2011", "vekam-1928", "lewis-1999", "ayturk-2004", "brill-etlo-sun-language"],
  },
  {
    id: "contemporary-turkish",
    slug: "cagdas-turkiye-turkcesi-2026",
    order: 13,
    status: "attested",
    confidenceLevel: "primary_supported",
    evidenceType: {
      tr: "Çağdaş ağız atlasları, TDK güncel sözlük ve dijital derlemler, 2024–2026 Türk Akademisi & OTS kayıtları",
      en: "Contemporary dialectology, TDK digital dictionaries & corpora, and 2024–2026 Turkic Academy records",
    },
    startYear: 1980,
    endYear: null,
    dateLabel: { tr: "1980 – 2026 (Çağdaş Dönem)", en: "1980 – 2026 (Contemporary Era)" },
    title: { tr: "Çağdaş Türkiye Türkçesi ve 2026 Türk Dünyası", en: "Contemporary Turkish & the 2026 Turkic World" },
    subtitle: { tr: "Standart Dil, Ağızlar, Dijital Çağ, Bilim Dili ve 34 Harfli Ortak Alfabe", en: "Standard Turkish, Dialects, Digital Media, Science & 2024–2026 Common Alphabet" },
    region: { tr: "Türkiye, KKTC, Balkanlar, Avrupa Diasporası ve Küresel Türk Dünyası", en: "Türkiye, Cyprus, Balkans, European Diaspora & Global Turkic World" },
    coordinates: { lat: 41.02, lng: 28.98 },
    scripts: ["latin-turkish", "cyrillic", "arabic"],
    keyFigures: ["Leylâ Karahan", "Talat Tekin", "Lars Johanson", "TDK & Türk Akademisi Ortak Alfabe Komisyonu"],
    keyWorks: [
      "Anadolu Ağızlarının Sınıflandırılması (Leylâ Karahan, 1996)",
      "TDK Güncel Türkçe Sözlük (sozluk.gov.tr) & Türkçe Ulusal Derlemi (TUD)",
      "34 Harfli Ortak Türk Alfabesi Mutabakatı (Bakü 2024 · Astana 2026)",
      "Türkçe Doğal Dil İşleme (NLP) ve Yapay Zekâ Derlem Çalışmaları (2020–2026)",
    ],
    linguisticHighlights: {
      tr: [
        "Standart Türkiye Türkçesi, İstanbul ağzına dayanan resmî yazı ve eğitim dilidir; bununla birlikte Leylâ Karahan'ın sınıflandırmasına göre Doğu, Kuzeydoğu ve Batı Anadolu ağızları ile Rumeli ağızları canlı bölgesel çeşitlilik sunar.",
        "1980 sonrası küreselleşme, kitle iletişimi, teknoloji, internet ve sosyal medya etkisiyle İngilizce kökenli teknik/günlük alıntılar ve kısaltma-karma kullanımlar hızla artmıştır; eşzamanlı olarak yazılım ve bilim alanlarında Türkçe karşılık üretimi tartışılmaktadır.",
        "Dijital sözlükçülük (TDK Güncel Türkçe Sözlük, etimoloji sözlükleri) ve Türkçe Ulusal Derlemi gibi büyük ölçekli korpuslar 2026 itibarıyla Türkçenin hesaplamalı dilbilim ve yapay zekâ modellerindeki temsilini güçlendirmektedir.",
        "Türk dünyasında 1991 sonrası Latinizasyon dalgasının devamı olarak Eylül 2024'te Bakü'de Türk Akademisi ve TDK katkısıyla 34 harfli Ortak Türk Alfabesi çerçevesi kabul edilmiş, Haziran 2026 Astana toplantısıyla uygulama koordinasyonu sürdürülmüştür.",
      ],
      en: [
        "Standard Turkish (based on Istanbul speech) serves as the national written and educational standard alongside living Eastern, Northeastern, Western Anatolian (Karahan 1996), and Rumelian dialects.",
        "Post-1980 globalization, internet culture, and social media accelerated English technical borrowings and digital registers, sparking active terminology and corpus initiatives.",
        "Digital dictionaries, the Turkish National Corpus (TUD), and Turkish NLP/AI datasets strengthen Turkish as a 2026 language of science, education, and computation.",
        "Across the Turkic world, the Turkic Academy and TDK agreed on the 34-letter Common Turkic Alphabet framework in Baku (Sept 2024), advancing coordination in Astana (June 2026).",
      ],
    },
    summary: {
      tr: "2026 yılı itibarıyla Türkiye Türkçesi 75–85 milyon ana dili konuşuruyla Türk dil ailesinin en büyük edebî ve akademik dilidir. Standart yazı dili ile canlı Anadolu-Rumeli ağızları, dijital medya dinamikleri, derlem dilbilimi ve Türk dünyasında 2024–2026 Ortak Türk Alfabesi süreci çağdaş dönemin ana eksenlerini oluşturur.",
      en: "As of 2026, Modern Turkish is the largest literary and academic language in the Turkic family (75–85 million native speakers), shaped by dialect diversity, digital and social-media dynamics, corpus/AI research, and the 2024–2026 Common Turkic Alphabet framework.",
    },
    academicNote: {
      tr: "2026 güncelliği: 34 harfli Ortak Türk Alfabesi, her Türk devletinin kendi mevcut alfabesini birebir terk etmesini değil, tüm Türk dillerinin ortak seslerini (ä, q, ñ, ū, x vb.) tutarlı biçimde karşılayan bir üst çerçeve sunmayı amaçlar (Türk Akademisi 2024/2026).",
      en: "2026 update: The 34-letter Common Turkic Alphabet serves as a shared phonological framework covering cross-Turkic sounds rather than forcing identical 34-letter inventories on every language.",
    },
    sourceIds: ["karahan-1996", "tdk-agiz-arastirmalari-1997", "johanson-csato-2022", "turkic-academy-cta-2024", "tdk-tekin-2023"],
  },
];
