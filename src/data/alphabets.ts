export interface ScriptGlyphSample {
  glyph: string;
  transliteration: string;
  phonetic: string;
  note: { tr: string; en: string };
}

export interface AlphabetSystem {
  id: string;
  name: { tr: string; en: string };
  writingSystemType: { tr: string; en: string };
  era: { tr: string; en: string };
  direction: "rtl" | "ltr" | "ttb-ltr";
  directionLabel: { tr: string; en: string };
  region: { tr: string; en: string };
  turkicVariants: { tr: string; en: string };
  signCount: string;
  unicodeBlock?: string;
  sampleWord: {
    original: string;
    transliteration: string;
    meaning: { tr: string; en: string };
    hasFontNote?: boolean;
  };
  glyphs: ScriptGlyphSample[];
  description: { tr: string; en: string };
  historicalImportance: { tr: string; en: string };
  scientificNote: { tr: string; en: string };
  sourceIds: string[];
}

export interface ScriptTransformationLink {
  id: string;
  lineage: { tr: string; en: string };
  chain: string[];
  era: string;
  mechanism: { tr: string; en: string };
  turkicImpact: { tr: string; en: string };
}

export const SCRIPT_TRANSFORMATIONS: ScriptTransformationLink[] = [
  {
    id: "aramaic-sogdian-uyghur",
    lineage: { tr: "Arami → Soğd → Eski Uygur → Moğol/Mançu Hattı", en: "Aramaic → Sogdian → Old Uyghur → Mongolian/Manchu Line" },
    chain: ["Arami", "Soğd (yatay RTL)", "Eski Uygur (dikey TTB)", "Klasik Moğolca", "Mançuca"],
    era: "6.–17. yy.",
    mechanism: {
      tr: "Soğd kursiv abjadı 90° saat yönünün tersine çevrilerek dikey Eski Uygur yazısına dönüştü; 13. yy.'da Uygur kâtiplerince Cengiz Han devletine aktarıldı.",
      en: "Cursive Sogdian abjad rotated 90° counter-clockwise into vertical Old Uyghur, later transmitted to the Mongol Empire by Uyghur scribes.",
    },
    turkicImpact: {
      tr: "İpek Yolu kitap, rulo, hukuk sözleşmesi ve tahta blok baskı kültürünün temel taşıyıcısı oldu; Karahanlı ve Çağatay dönemlerinde Arap yazısıyla paralel kullanıldı.",
      en: "Carried Silk Road codices, scrolls, legal contracts, and block prints; coexisted alongside Arabic script into the Karakhanid and Timurid eras.",
    },
  },
  {
    id: "runiform-steppe",
    lineage: { tr: "Göktürk (Orhon–Yenisey–Talas) Runiform Geleneği", en: "Old Turkic (Orkhon–Yenisei–Talas) Runiform Tradition" },
    chain: ["Erken Bozkır Damgaları & Soğd/Arami Teması (tartışmalı)", "Orhon Runik (38 işaret)", "Yenisey & Talas Varyantları", "Irk Bitig (Kâğıt Kodeks)"],
    era: "7.–10. yy.",
    mechanism: {
      tr: "Kökeni üzerine Arami/Soğd uyarlaması ve yerli Türk damga sentezi tezleri tartışmalıdır; ancak kalın/ince ünlü uyumuna göre çift ünsüz sistemi Türkçeye özgüdür.",
      en: "Origins are debated between Aramaic/Sogdian adaptation and indigenous tamga synthesis, yet its back/front vowel-harmonic dual consonants are uniquely Turkic.",
    },
    turkicImpact: {
      tr: "Türkçenin doğrudan belgelenmiş ilk anıtsal yazı sistemi olarak devlet hitabeleri, mezar taşları ve Dunhuang kâğıt kodeksinde kullanıldı.",
      en: "First directly attested monumental script of Turkic, spanning state stelae, funerary epitaphs, and the Dunhuang paper codex.",
    },
  },
  {
    id: "aramaic-syriac-mani-arabic",
    lineage: { tr: "Arami → Süryani / Mani & Nebatî → Arap Yazısı Hattı", en: "Aramaic → Syriac / Manichaean & Nabataean → Arabic Line" },
    chain: ["Arami", "Süryani & Mani (8.–14. yy. Turfan)", "Arap Yazısı (11. yy.–1928 & Yeni Uygur)"],
    era: "8.–21. yy.",
    mechanism: {
      tr: "Ünsüz ağırlıklı (abjad) Sami yazıları, Türkçenin 8–9 ünlüsünü karşılamak için okutucu harfler (hurûf-ı imlâ: ا و ى) ve ek noktalı ünsüzlerle (پ چ ژ گ ڭ) uyarlandı.",
      en: "Semitic abjads were adapted to Turkic's 8–9 vowel inventory using matres lectionis (ا و ى) and dotted consonants (پ چ ژ گ ڭ).",
    },
    turkicImpact: {
      tr: "Arap yazısı ~1000 yıl boyunca Karahanlı, Harezm, Çağatay, Memlük ve Osmanlı Türkçelerinin ana yazısı oldu; Yeni Uygurcada tam sesçil (Kona Yéziq) biçim kazandı.",
      en: "Arabic served for ~1,000 years across Karakhanid, Khwarazmian, Chagatai, Mamluk, and Ottoman Turkish, becoming fully vocalized in Modern Uyghur.",
    },
  },
  {
    id: "indic-brahmi-abugida",
    lineage: { tr: "Hint Brahmi Abugida Hattı", en: "Indic Brahmi Abugida Line" },
    chain: ["Hint Brahmi", "Orta Asya (Tohar-Saka) Brahmi", "Eski Uygurca Brahmi Metinleri"],
    era: "9.–11. yy.",
    mechanism: {
      tr: "Her ünsüz işareti içkin /a/ ünlüsü taşır; diğer ünlüler (o, ö, u, ü, ı, i, e) ünsüze eklenen ayırt edici işaretlerle kesin biçimde gösterilir.",
      en: "Each consonant carries an inherent /a/, with diacritics explicitly marking o, ö, u, ü, ı, i, e—revealing vowel qualities opaque in Semitic scripts.",
    },
    turkicImpact: {
      tr: "Kullanım alanı sınırlı kalmakla birlikte Eski Türkçenin /o-u/, /ö-ü/ ve /e-ä/ ünlü ayrımlarını doğrulayan en hassas sesbilgisel kaynaktır.",
      en: "Though limited in corpus size, it offers uniquely precise phonological attestation of Old Turkic vowel distinctions.",
    },
  },
  {
    id: "greek-latin-cyrillic",
    lineage: { tr: "Yunan → Kiril ve Latin Modernleşme Hattı", en: "Greek → Cyrillic & Latin Modernization Line" },
    chain: ["Yunan (Karamanlıca/Urumca)", "Erken Latin (Codex Cumanicus, ~1303)", "Yañalif (1926) & Türk Latin (1928)", "Sovyet Kiril (1937–1940)", "34 Harfli Ortak Türk Alfabesi (2024–2026)"],
    era: "14.–21. yy.",
    mechanism: {
      tr: "Tam sesçil (ünlü + ünsüz) alfabeler her ünlü için ayrı harf sunar. 20. yüzyılda siyasal ve eğitimsel kararlarla Türkiye'de Latin, SSCB'de Yañalif sonrası Kiril, 1991 sonrası yeniden Latinizasyon yaşandı.",
      en: "Full phonemic alphabets encode every vowel explicitly; 20th-century language planning drove Türkiye's 1928 Latinization, Soviet Cyrillicization (1937–1940), and post-1991/2024–2026 Latin harmonization.",
    },
    turkicImpact: {
      tr: "Eylül 2024 Bakü mutabakatı ve 2026 Astana süreciyle 34 harfli Latin temelli Ortak Türk Alfabesi çerçevesi oluşturulmuştur.",
      en: "Culminated in the September 2024 Baku consensus and 2026 Astana commission framework for a 34-letter Common Turkic Latin Alphabet.",
    },
  },
];

export const ALPHABET_SYSTEMS: AlphabetSystem[] = [
  {
    id: "gokturk-runic",
    name: { tr: "Göktürk (Orhon–Yenisey) Yazısı", en: "Old Turkic (Orkhon–Yenisei) Runiform Script" },
    writingSystemType: { tr: "Özgün Runiform Karma Alfabe", en: "Indigenous Runiform Hybrid Alphabet" },
    era: { tr: "7. yy. sonu – 10. yy.", en: "Late 7th – 10th Century" },
    direction: "rtl",
    directionLabel: { tr: "Sağdan sola yatay (bazı anıtlarda sütunlar yukarıdan aşağıya)", en: "Right-to-left horizontal (vertical columns on some stelae)" },
    region: { tr: "Orhon Vadisi (Moğolistan), Yukarı Yenisey (Hakasya–Tuva), Talas (Kırgızistan), Dunhuang", en: "Orkhon Valley, Upper Yenisei, Talas Valley, Dunhuang" },
    turkicVariants: { tr: "Orhon Türkçesi, Erken Uygur Kağanlığı yazıtları, Yenisey Kırgız & Talas Eski Türkçesi, Irk Bitig", en: "Orkhon Turkic, Early Uyghur Khaganate stelae, Yenisei Kyrgyz & Talas Old Turkic, Irk Bitig" },
    signCount: "38 işaret (Orhon) · 40+ (Yenisey)",
    unicodeBlock: "U+10C00–U+10C4F (Old Turkic)",
    sampleWord: {
      original: "𐱅𐰭𐰼𐰃",
      transliteration: "t²ŋr²i (Teŋri)",
      meaning: { tr: "Gök / Tanrı", en: "Sky / Tengri" },
    },
    glyphs: [
      { glyph: "𐰀", transliteration: "a / e", phonetic: "/a, e/", note: { tr: "Düz geniş ünlü (söz başında çoğunlukla yazılmaz)", en: "Unrounded open vowel (often omitted initially)" } },
      { glyph: "𐰃", transliteration: "ı / i", phonetic: "/ɯ, i/", note: { tr: "Düz dar ünlü işareti", en: "Unrounded close vowel" } },
      { glyph: "𐰆", transliteration: "o / u", phonetic: "/o, u/", note: { tr: "Kalın yuvarlak ünlü", en: "Back rounded vowel" } },
      { glyph: "𐰇", transliteration: "ö / ü", phonetic: "/ø, y/", note: { tr: "İnce yuvarlak ünlü", en: "Front rounded vowel" } },
      { glyph: "𐱃", transliteration: "t¹", phonetic: "/t/ (kalın)", note: { tr: "Kalın ünlülerle kullanılan t", en: "Back-vocalic /t/" } },
      { glyph: "𐱅", transliteration: "t²", phonetic: "/t/ (ince)", note: { tr: "İnce ünlülerle kullanılan t", en: "Front-vocalic /t/" } },
      { glyph: "𐰭", transliteration: "ŋ", phonetic: "/ŋ/", note: { tr: "Genizsil n (ng)", en: "Velar nasal /ŋ/" } },
      { glyph: "𐰼", transliteration: "r²", phonetic: "/r/ (ince)", note: { tr: "İnce ünlülerle kullanılan r", en: "Front-vocalic /r/" } },
      { glyph: "𐰤", transliteration: "n²", phonetic: "/n/ (ince)", note: { tr: "İnce ünlülerle kullanılan n", en: "Front-vocalic /n/" } },
    ],
    description: {
      tr: "Ünlü uyumuna göre kalın (artdamaksıl) ve ince (öndamaksıl) sıradan çift ünsüz işaretleri ile birleşik hece işaretleri (lt, nt, nç, ık, ok, ük) barındıran, Türkçenin ses sistemine son derece uyumlu anıtsal yazıdır. 15 Aralık 1893'te Vilhelm Thomsen tarafından çözümlenmiştir.",
      en: "An epigraphic and manuscript script pairing back- and front-vocalic consonants with syllabic ligatures (lt, nt, nç, ık, ok, ük), closely matched to Old Turkic vowel harmony. Deciphered on Dec 15, 1893 by Vilhelm Thomsen.",
    },
    historicalImportance: {
      tr: "Türk dilinin doğrudan yazılı belgelerle izlenebildiği ilk alfabedir. Orhon, Yenisey, Talas ve Dunhuang'da hem taş anıtlarda hem de kâğıt kitapta (Irk Bitig) kullanılmıştır.",
      en: "The earliest attested script recording Turkic directly, attested on stone monuments across Mongolia, Siberia, and Kyrgyzstan as well as on paper (Irk Bitig).",
    },
    scientificNote: {
      tr: "Kökeni üzerine Soğd-Arami uyarlaması ve bozkır damgalarıyla yerli oluşum hipotezleri birlikte tartışılır; modern Latin çevriyazısı (Teŋri) özgün runiform sistemin akademik temsilidir.",
      en: "Origins remain debated between Sogdian-Aramaic adaptation and indigenous tamga synthesis; scholarly Latin transcription represents but does not replace the original script.",
    },
    sourceIds: ["tdv-thomsen-2012", "tekin-yazim-1997", "tekin-orhon-grameri", "brill-etlo-runiform", "unicode-old-turkic-2024"],
  },
  {
    id: "old-uyghur",
    name: { tr: "Eski Uygur Yazısı", en: "Old Uyghur Alphabet" },
    writingSystemType: { tr: "Soğd Kökenli Kursiv Alfabe", en: "Sogdian-Derived Cursive Alphabet" },
    era: { tr: "8.–15. yy. (bölgesel olarak 18. yy.'a dek)", en: "8th–15th Century (locally until 18th c.)" },
    direction: "ttb-ltr",
    directionLabel: { tr: "Yukarıdan aşağıya dikey; sütunlar soldan sağa", en: "Top-to-bottom vertical; columns left-to-right" },
    region: { tr: "Turfan (Koço), Dunhuang, Kansu, Kaşgar, Semerkant, Herat, Altın Orda", en: "Turfan (Qocho), Dunhuang, Gansu, Kashgar, Samarkand, Herat, Golden Horde" },
    turkicVariants: { tr: "Eski Uygurca (Budist, hukuk, tıp, edebiyat), Karahanlı (Viyana Kutadgu Bilig, Semerkand Atebetü'l-Hakâyık), Harezm & Erken Çağatay", en: "Old Uyghur (Buddhist, legal, medical, literary), Karakhanid (Vienna Kutadgu Bilig, Samarkand Atebetü'l-Hakâyık), Khwarazmian & Early Chagatai" },
    signCount: "14–18 temel işaret (baş-orta-son biçimli)",
    unicodeBlock: "U+10F70–U+10FAF (Old Uyghur, Unicode 14.0)",
    sampleWord: {
      original: "𐽰𐽰𐾁𐾀𐽳𐽺",
      transliteration: "ʾʾltwn (altun)",
      meaning: { tr: "Altın", en: "Gold" },
      hasFontNote: true,
    },
    glyphs: [
      { glyph: "𐽰", transliteration: "ʾ (alef)", phonetic: "/a, e/", note: { tr: "Söz başı ünlü taşıyıcısı (çift alef = /a/)", en: "Initial vowel carrier (double aleph = /a/)" } },
      { glyph: "𐽲", transliteration: "q / ɣ", phonetic: "/q, ʁ/", note: { tr: "Kalın artdamak ünsüzü (iki noktalı/noktasız)", en: "Back velar/uvular" } },
      { glyph: "𐽶", transliteration: "y", phonetic: "/j, i, e/", note: { tr: "Yarım ünlü ve i/ı/e işaretleyicisi", en: "Glide and i/ı/e marker" } },
      { glyph: "𐽳", transliteration: "w", phonetic: "/o, ö, u, ü/", note: { tr: "Yuvarlak ünlü işaretleyicisi", en: "Rounded vowel marker" } },
      { glyph: "𐾀", transliteration: "t / d", phonetic: "/t, d/", note: { tr: "Diş ünsüzü (kursivde benzeşir)", en: "Dental stop" } },
      { glyph: "𐽺", transliteration: "n", phonetic: "/n/", note: { tr: "Geniz ünsüzü (noktalı)", en: "Nasal" } },
    ],
    description: {
      tr: "Soğd kursiv yazısından uyarlanan, harfleri birbirine bitişen (baş, orta, son şekilli) ve dikey sütunlar hâlinde yazılan İpek Yolu alfabesidir. Berlin Turfan Koleksiyonu'ndaki ~8.000 yazma ve tahta blok baskının büyük bölümü bu yazıyla üretilmiştir.",
      en: "A cursive script adapted from Sogdian with positional (initial/medial/final) forms written in vertical columns. Accounts for the majority of the ~8,000 manuscript and woodblock fragments in the Berlin Turfan Collection.",
    },
    historicalImportance: {
      tr: "Yalnızca Eski Uygurca değil, İslami dönem Karahanlı, Altın Orda ve Timurlu saray bahşıları tarafından da 15. yüzyıla dek kullanıldı; Klasik Moğol ve Mançu alfabelerinin doğrudan atası oldu.",
      en: "Used not only for Old Uyghur but also by Karakhanid, Golden Horde, and Timurid scribes (bakhshis) into the 15th century, and directly birthed the Mongolian and Manchu scripts.",
    },
    scientificNote: {
      tr: "Unicode 14.0 (U+10F70) fontu yüklü olmayan sistemlerde karakterler kutu görünebilir; bu nedenle çevriyazı ve dikey yön şeması eşzamanlı verilir.",
      en: "Devices lacking Unicode 14.0 Old Uyghur fonts may display fallback glyphs; scholarly transliteration and orientation diagrams are always provided alongside.",
    },
    sourceIds: ["raschmann-2024", "bbaw-turfan", "tekin-yazim-1997", "yildirim-capa-2022-atebet"],
  },
  {
    id: "sogdian",
    name: { tr: "Soğd Yazısı", en: "Sogdian Script" },
    writingSystemType: { tr: "Arami Kökenli Abjad (Kaynak ve Temas Yazısı)", en: "Aramaic-Derived Abjad (Source & Contact Script)" },
    era: { tr: "6.–9. yy. (Türk–Soğd teması)", en: "6th–9th Century (Turkic–Sogdian Contact)" },
    direction: "rtl",
    directionLabel: { tr: "Başlangıçta sağdan sola yatay; geç dönemde 90° dönerek dikey", en: "Initially RTL horizontal; later rotated 90° to vertical" },
    region: { tr: "Soğdiana (Semerkant–Buhara), Orhon (Bugut & Karabalgasun), Turfan", en: "Sogdiana (Samarkand–Bukhara), Orkhon (Bugut & Karabalghasun), Turfan" },
    turkicVariants: { tr: "I. Göktürk Kağanlığı resmî yazıtları (Bugut 581, Soğdca), Uygur Kağanlığı üç dilli Karabalgasun Yazıtı ve Eski Uygur yazısının doğrudan kaynağı", en: "First Turkic Khaganate official Bugut Inscription (581, in Sogdian), Karabalghasun trilingual stele, and direct structural parent of Old Uyghur script" },
    signCount: "17–22 harf",
    unicodeBlock: "U+10F30–U+10F6F (Sogdian)",
    sampleWord: {
      original: "𐼰𐼲𐼼𐼰𐼿",
      transliteration: "Soğd Kursiv & Bugut (581)",
      meaning: { tr: "I. Göktürk Kağanlığı'nın ilk resmî yazıt geleneği", en: "Earliest official chancellery script of the First Khaganate" },
      hasFontNote: true,
    },
    glyphs: [
      { glyph: "𐼰", transliteration: "ʾ (alef)", phonetic: "/a/", note: { tr: "Eski Uygur alef işaretinin atası", en: "Ancestor of Old Uyghur aleph" } },
      { glyph: "𐼲", transliteration: "γ / x", phonetic: "/ɣ, x/", note: { tr: "Artdamak sürtünmelisi", en: "Velar fricative" } },
      { glyph: "𐼸", transliteration: "y", phonetic: "/j, i/", note: { tr: "Yarım ünlü ve i göstergesi", en: "Glide and i marker" } },
      { glyph: "𐼴", transliteration: "w", phonetic: "/w, u, o/", note: { tr: "Yuvarlak ünlü taşıyıcısı", en: "Rounded vowel carrier" } },
    ],
    description: {
      tr: "Doğu İrani bir dil olan Soğdçanın yazımında kullanılan ve İpek Yolu'nun ticaret-diplomasi yazısı olan Arami kökenli alfabedir. I. Göktürk Kağanlığı'nın bilinen en eski anıtı olan Bugut Yazıtı (581) Soğd dili ve yazısıyla dikilmiştir.",
      en: "An Aramaic-derived script of the Eastern Iranian Sogdian language that served as the Silk Road's commercial and diplomatic script. The oldest surviving monument of the First Turkic Khaganate (Bugut, 581 CE) is written in Sogdian.",
    },
    historicalImportance: {
      tr: "Türk yazı tarihindeki en kritik yapısal köprüdür: kursiv (akıcı) Soğd yazısı 8. yüzyılda doğrudan Eski Uygur alfabesine uyarlanmış, böylece Türklerin kâğıt kitap kültürü başlamıştır.",
      en: "Forms the pivotal structural bridge in Turkic script history: cursive Sogdian was directly adapted into the Old Uyghur alphabet in the 8th century.",
    },
    scientificNote: {
      tr: "Bilimsel ayrım: Soğdça İrani bir dildir, Türkçe değildir; ancak Soğd kâtipleri ve yazısı erken Türk devletlerinin bürokrasisinde ve Eski Uygur yazısının doğuşunda kurucu rol oynamıştır.",
      en: "Scientific distinction: Sogdian is an Iranian language, not Turkic; its script and scribes played a foundational role in early Turkic chanceries and the birth of the Old Uyghur script.",
    },
    sourceIds: ["erdal-2004", "tekin-yazim-1997", "unicode-old-turkic-2024", "bbaw-turfan"],
  },
  {
    id: "manichaean",
    name: { tr: "Mani Yazısı", en: "Manichaean Script" },
    writingSystemType: { tr: "Süryani–Palmyra Kökenli Abjad", en: "Syriac–Palmyrene Derived Abjad" },
    era: { tr: "8.–11. yy. (Uygur Kağanlığı & Turfan)", en: "8th–11th Century (Uyghur Khaganate & Turfan)" },
    direction: "rtl",
    directionLabel: { tr: "Sağdan sola yatay", en: "Right-to-left horizontal" },
    region: { tr: "Karabalgasun (Moğolistan), Turfan (Koço), Beşbalık, Dunhuang", en: "Karabalghasun, Turfan (Qocho), Beshbalik, Dunhuang" },
    turkicVariants: { tr: "Maniheist Eski Uygur Türkçesi (Huastuanift tövbe duası, ilahiler, kozmogoni ve takvim metinleri)", en: "Manichaean Old Uyghur (Xuastvanift confession prayer, hymns, cosmogony, and calendrical texts)" },
    signCount: "22 temel harf + noktalı ek işaretler",
    unicodeBlock: "U+10AC0–U+10AFF (Manichaean)",
    sampleWord: {
      original: "𐫀𐫡𐫐𐫖𐫀𐫗",
      transliteration: "Mani harfli Eski Uygurca (Huastuanift çevresi)",
      meaning: { tr: "Bögü Kağan (762) sonrası Maniheist Uygur yazma geleneği", en: "Manichaean Uyghur manuscript tradition after Bögü Khagan (762)" },
      hasFontNote: true,
    },
    glyphs: [
      { glyph: "𐫀", transliteration: "ʾ (alef)", phonetic: "/a, e/", note: { tr: "Ünlü taşıyıcısı", en: "Vowel carrier" } },
      { glyph: "𐫁", transliteration: "b", phonetic: "/b/", note: { tr: "Dudak patlamalısı", en: "Bilabial stop" } },
      { glyph: "𐫒", transliteration: "q", phonetic: "/q/", note: { tr: "Kalın k", en: "Uvular /q/" } },
      { glyph: "𐫗", transliteration: "n", phonetic: "/n/", note: { tr: "Geniz ünsüzü", en: "Alveolar nasal" } },
      { glyph: "𐫤", transliteration: "t", phonetic: "/t/", note: { tr: "Diş patlamalısı", en: "Dental stop" } },
    ],
    description: {
      tr: "762 yılında Uygur hükümdarı Bögü Kağan'ın Maniheizm'i devlet dini kabul etmesiyle Eski Uygur Türkçesinin yazımında yaygınlaşan, estetik minyatürlü kitap sanatıyla öne çıkan sağdan sola yazıdır.",
      en: "Adopted into Old Uyghur after Uyghur Khagan Bögü embraced Manichaeism in 762 CE, celebrated for finely illuminated codices and hymns.",
    },
    historicalImportance: {
      tr: "Eski Uygurcada /p-b/, /t-d/, /k-g/ ve /s-z/ ayrımlarını Eski Uygur kursiv yazısından daha açık gösterdiği için Eski Türkçe sesbilgisini çözmede çok değerlidir. Huastuanift (tövbe duası) bu çevrenin başeseridir.",
      en: "Distinguishes consonant pairs (p/b, t/d, s/z) more transparently than cursive Old Uyghur, making texts like the Xuastvanift invaluable for Old Turkic phonology.",
    },
    scientificNote: {
      tr: "Eski Uygurca metinlerin hem Mani hem Uygur hem de Runik harfli paralel nüshalarının bulunması, aynı dilin farklı alfabelerle yazıldığını (allografi) kanıtlar.",
      en: "Parallel versions of Old Uyghur texts in Manichaean, Old Uyghur, and Runiform scripts illustrate classic allography.",
    },
    sourceIds: ["erdal-2004", "tekin-yazim-1997", "bbaw-turfan"],
  },
  {
    id: "brahmi",
    name: { tr: "Brahmi Yazısı", en: "Brahmi Script" },
    writingSystemType: { tr: "Hint Kökenli Abugida (Hece-Ünlü Temelli)", en: "Indic Abugida" },
    era: { tr: "9.–11. yy. (Turfan & Tarım Havzası)", en: "9th–11th Century (Turfan & Tarim Basin)" },
    direction: "ltr",
    directionLabel: { tr: "Soldan sağa yatay", en: "Left-to-right horizontal" },
    region: { tr: "Turfan, Kuça, Tarım Havzası Budist manastırları", en: "Turfan, Kucha, Tarim Basin Buddhist monasteries" },
    turkicVariants: { tr: "Eski Uygur Türkçesi (Budist sutralar, tıp/farmakoloji metinleri, Sanskrit–Uygur sözlükçeleri)", en: "Old Uyghur (Buddhist sutras, medical/pharmacological texts, Sanskrit–Uyghur glossaries)" },
    signCount: "Orta Asya Kuzey Türkistan Brahmi işaret takımı",
    unicodeBlock: "U+11000–U+1107F (Brahmi)",
    sampleWord: {
      original: "𑀓𑁄𑀓𑁆 / क",
      transliteration: "kök / ka (Brahmi ünlü işaretli yazım)",
      meaning: { tr: "Eski Türkçenin 8–9 ünlüsünü ayrı ayrı gösteren abugida", en: "Abugida explicitly encoding all Old Turkic vowels" },
      hasFontNote: true,
    },
    glyphs: [
      { glyph: "𑀅", transliteration: "a", phonetic: "/a/", note: { tr: "Bağımsız a ünlüsü", en: "Independent vowel /a/" } },
      { glyph: "𑀓", transliteration: "ka", phonetic: "/ka/", note: { tr: "İçkin /a/ ünlülü ünsüz", en: "Consonant with inherent /a/" } },
      { glyph: "𑀢", transliteration: "ta", phonetic: "/ta/", note: { tr: "Diş ünsüzü", en: "Dental stop" } },
      { glyph: "𑀦", transliteration: "na", phonetic: "/na/", note: { tr: "Geniz ünsüzü", en: "Nasal" } },
    ],
    description: {
      tr: "Hindistan'dan Toharlar ve Sakalar aracılığıyla Tarım Havzası'na ulaşan Kuzey Türkistan Brahmi yazısı, Eski Uygurca Budist ve tıp metinlerinin yazımına uyarlanmıştır.",
      en: "Transmitted from India via Tocharian and Saka Buddhist centers into the Tarim Basin and adapted to write Old Uyghur Buddhist and medical texts.",
    },
    historicalImportance: {
      tr: "Sami kökenli alfabelerin (Soğd, Uygur, Arap) ayırt edemediği o/u, ö/ü ve e/ä farklarını özel ünlü işaretleriyle kesin biçimde gösterdiği için Eski Türkçenin sesbilgisi çalışmalarında eşsiz bir laboratuvar işlevi görür.",
      en: "Uniquely distinguishes o/u, ö/ü, and e/ä via dedicated vowel diacritics, making Brahmi fragments the gold standard for reconstructing Old Turkic vocalism.",
    },
    scientificNote: {
      tr: "Dieter Maue'nin katalogladığı Brahmi harfli Eski Uygur tıp ve Budist fragmanları, Türkçede uzun ünlü ve yuvarlaklaşma kurallarını doğrulamaktadır.",
      en: "Old Uyghur medical and Buddhist Brahmi fragments (cataloged by Dieter Maue) verify Old Turkic vowel contrasts.",
    },
    sourceIds: ["erdal-2004", "tekin-yazim-1997", "bbaw-turfan", "rachmati-heilkunde-1930"],
  },
  {
    id: "syriac",
    name: { tr: "Süryani Yazısı (Estrangelo / Doğu Süryani)", en: "Syriac Script (Estrangelo / East Syriac)" },
    writingSystemType: { tr: "Arami Kökenli Abjad (Ünlü Noktalamalı)", en: "Aramaic-Derived Abjad (with Vowel Pointing)" },
    era: { tr: "9.–14. yy. (Turfan, Yedisu, İç Moğolistan)", en: "9th–14th Century (Turfan, Semirechye, Inner Mongolia)" },
    direction: "rtl",
    directionLabel: { tr: "Sağdan sola yatay (bazı Turfan yazmalarında dikey)", en: "Right-to-left horizontal (occasionally vertical in Turfan)" },
    region: { tr: "Turfan (Bulayık), Yedisu (Kırgızistan–Kazakistan), İç Moğolistan (Öngüt)", en: "Turfan (Bulayïq), Semirechye (Kyrgyzstan–Kazakhstan), Inner Mongolia" },
    turkicVariants: { tr: "Hristiyan (Doğu Kilisesi / Nasturi) Eski Uygurcası, tıp fragmanları (M 152), Yedisu ve Almalyk Türkçe mezar taşları", en: "Christian (Church of the East) Old Uyghur, medical fragments (M 152), and Semirechye Turkic gravestones" },
    signCount: "22 harf + Doğu Süryani ünlü noktaları",
    unicodeBlock: "U+0700–U+074F (Syriac)",
    sampleWord: {
      original: "ܬܢܓܪܝ / ܐܠܦ",
      transliteration: "tngry (Teŋri) / ālap",
      meaning: { tr: "Nasturi Türk yazmaları ve Yedisu mezar taşları", en: "Church of the East Turkic manuscripts and Semirechye epitaphs" },
    },
    glyphs: [
      { glyph: "ܐ", transliteration: "ʾ (ālap)", phonetic: "/a, e/", note: { tr: "Ünlü taşıyıcısı", en: "Vowel carrier" } },
      { glyph: "ܒ", transliteration: "b", phonetic: "/b, v/", note: { tr: "Dudak ünsüzü", en: "Labial" } },
      { glyph: "ܬ", transliteration: "t", phonetic: "/t/", note: { tr: "Diş patlamalısı", en: "Dental stop" } },
      { glyph: "ܢ", transliteration: "n", phonetic: "/n/", note: { tr: "Geniz ünsüzü", en: "Nasal" } },
      { glyph: "ܪ", transliteration: "r", phonetic: "/r/", note: { tr: "Titrek ünsüz", en: "Trill" } },
    ],
    description: {
      tr: "Doğu Kilisesi'ne (Nasturi Hristiyanlık) bağlı Türkçe konuşan toplulukların Turfan (Bulayık), Yedisu ve İç Moğolistan'da dinî metinler, tıp reçeteleri ve yüzlerce mezar taşı yazıtında kullandığı yazı sistemidir.",
      en: "Used by Turkic-speaking Church of the East (Nestorian) communities in Turfan (Bulayïq), Semirechye, and Inner Mongolia for liturgical texts, medical recipes, and hundreds of gravestones.",
    },
    historicalImportance: {
      tr: "Eski Uygurcanın yalnızca Budist ve Maniheist değil, Hristiyan Türk toplulukları ve tıp metinleri (ör. Berlin M 152 reçete fragmanı) tarafından da üretildiğini kanıtlar.",
      en: "Proves Old Uyghur literacy extended to Christian Turkic communities and secular medical recipes (such as Berlin fragment M 152).",
    },
    scientificNote: {
      tr: "Yedisu'daki 13.–14. yüzyıl mezar taşlarında Süryani yazısıyla Türkçe kişi adları, unvanlar ve on iki hayvanlı Türk takvimi tarihleri birlikte geçer.",
      en: "13th–14th century Semirechye gravestones combine Syriac script with Turkic personal names, titles, and the twelve-animal Turkic calendar.",
    },
    sourceIds: ["bbaw-turfan", "rachmati-heilkunde-1930", "tekin-yazim-1997", "erdal-2004"],
  },
  {
    id: "arabic",
    name: { tr: "Arap Yazısı (Karahanlı–Çağatay–Osmanlı–Yeni Uygur)", en: "Arabic-Based Turkic Scripts" },
    writingSystemType: { tr: "Uyarlanmış Abjad (Yeni Uygurcada Tam Sesçil)", en: "Adapted Abjad (Fully Vocalized in Modern Uyghur)" },
    era: { tr: "11. yy. – 1928 (günümüzde Sincan, İran, Afganistan, Irak'ta sürer)", en: "11th Century – 1928 (still used in Xinjiang, Iran, Afghanistan)" },
    direction: "rtl",
    directionLabel: { tr: "Sağdan sola yatay", en: "Right-to-left horizontal" },
    region: { tr: "Kaşgar, Semerkant, Herat, Kazan, Kahire, İstanbul, Balkanlar, Tebriz", en: "Kashgar, Samarkand, Herat, Kazan, Cairo, Istanbul, Balkans, Tabriz" },
    turkicVariants: { tr: "Karahanlı, Harezm, Memlük Kıpçak, Çağatay, Eski Anadolu, Osmanlı Türkçesi; günümüzde Yeni Uygurca, Güney Azerbaycan, Kaşkayca, Kazakça (Sincan)", en: "Karakhanid, Khwarazmian, Mamluk Kipchak, Chagatai, Old Anatolian, Ottoman Turkish; modern Uyghur, South Azerbaijani, Qashqai, Xinjiang Kazakh" },
    signCount: "28 + 5 ek harf (پ چ ژ گ ڭ) · Yeni Uygurcada 32 harf",
    unicodeBlock: "U+0600–U+06FF (Arabic)",
    sampleWord: {
      original: "توركجه / ديوان لغات الترك",
      transliteration: "Türkçe / Dîvânu Lugâti't-Türk",
      meaning: { tr: "Türkçe / Türk Lehçeleri Sözlüğü", en: "Turkish / Compendium of Turkic Dialects" },
    },
    glyphs: [
      { glyph: "پ", transliteration: "p", phonetic: "/p/", note: { tr: "Farsça üzerinden uyarlanan üç noktalı b", en: "Added /p/ letter" } },
      { glyph: "چ", transliteration: "ç", phonetic: "/tʃ/", note: { tr: "Üç noktalı cim", en: "Added /tʃ/ letter" } },
      { glyph: "گ", transliteration: "g", phonetic: "/ɡ/", note: { tr: "Kef-i Fârisî (ince g)", en: "Palatal/velar /g/" } },
      { glyph: "ڭ", transliteration: "ñ (sağır kef / kef-i nûnî)", phonetic: "/ŋ/", note: { tr: "Türkçeye özgü genizsil n (deñiz, baña)", en: "Turkic-specific velar nasal /ŋ/" } },
      { glyph: "و", transliteration: "v / o / ö / u / ü", phonetic: "/v, o, ø, u, y/", note: { tr: "Okutucu (hurûf-ı imlâ) olarak yuvarlak ünlüler", en: "Mater lectionis for rounded vowels" } },
      { glyph: "ى", transliteration: "y / ı / i", phonetic: "/j, ɯ, i/", note: { tr: "Okutucu olarak düz dar ünlüler", en: "Mater lectionis for unrounded high vowels" } },
    ],
    description: {
      tr: "Yaklaşık bin yıl boyunca İslamiyet sonrası tüm büyük Türk yazı dillerinin (Karahanlı, Harezm, Çağatay, Memlük Kıpçak, Eski Anadolu ve Osmanlı) ana yazı sistemi olmuştur. Arapçadaki 3 uzun ünlüye karşılık Türkçenin 8–9 ünlüsünü yazmak için okutucu harfler ve harekeler geliştirilmiştir.",
      en: "Served for nearly a millennium as the primary script of Islamic Turkic literary languages (Karakhanid, Khwarazmian, Chagatai, Mamluk Kipchak, Old Anatolian, Ottoman), adapted with vowel letters (huruf-i imla) and extra consonants.",
    },
    historicalImportance: {
      tr: "Kutadgu Bilig, Dîvânu Lugâti't-Türk, Yunus Emre, Ali Şîr Nevâî, Fuzûlî, Evliya Çelebi ve milyonlarca Osmanlı arşiv belgesi bu yazıyla kaleme alınmıştır.",
      en: "Preserved Kutadgu Bilig, Diwan Lughat al-Turk, Yunus Emre, Nava'i, Fuzuli, Evliya Çelebi, and millions of Ottoman archival documents.",
    },
    scientificNote: {
      tr: "Osmanlı Türkçesinde Arapça/Farsça kökenli sözcüklerin özgün imlası korunurken, 20. yüzyıl Yeni Uygur Arap alfabesi (Kona Yéziq) tüm 8 ünlüyü ayrı harflerle gösteren tam fonemik bir sisteme dönüşmüştür.",
      en: "While Ottoman Turkish preserved historical spellings for Arabic/Persian loanwords, modern Uyghur Arabic orthography (Kona Yéziq) evolved into a fully vocalized phonemic alphabet.",
    },
    sourceIds: ["unesco-diwan-2017", "tekin-yazim-1997", "tdv-cagatay-1993", "yilmaz-2011"],
  },
  {
    id: "cyrillic",
    name: { tr: "Kiril Alfabesi (Türk Dilleri Uyarlamaları)", en: "Cyrillic-Based Turkic Alphabets" },
    writingSystemType: { tr: "Uyarlanmış Tam Alfabe (Ünlü + Ünsüz)", en: "Adapted Full Alphabet" },
    era: { tr: "19. yy. sonu (İlminskiy) · 1937–1940 SSCB – Günümüz", en: "Late 19th c. · 1937–1940 USSR – Present" },
    direction: "ltr",
    directionLabel: { tr: "Soldan sağa yatay", en: "Left-to-right horizontal" },
    region: { tr: "Kazakistan, Kırgızistan, Tataristan, Başkurdistan, Çuvaşistan, Saha, Tuva, Hakasya, Altay", en: "Kazakhstan, Kyrgyzstan, Tatarstan, Bashkortostan, Chuvashia, Sakha, Tuva, Khakassia, Altai" },
    turkicVariants: { tr: "Kazakça, Kırgızca, Tatarca, Başkurtça, Çuvaşça, Sahaca, Tuvaca, Hakasça, Altayca, Kumukça, Karaçay-Balkarca, Nogayca; tarihsel olarak Azerbaycan, Özbek, Türkmen (1940–1991)", en: "Kazakh, Kyrgyz, Tatar, Bashkir, Chuvash, Sakha, Tuvan, Khakas, Altai, Kumyk, Karachay-Balkar, Nogai; formerly Azerbaijani, Uzbek, Turkmen (1940–1991)" },
    signCount: "35–42 harf (dile göre değişir)",
    unicodeBlock: "U+0400–U+04FF & U+0500–U+052F (Cyrillic)",
    sampleWord: {
      original: "Түркі / Қазақ / Саха",
      transliteration: "Türki / Qazaq / Saxa",
      meaning: { tr: "Türkî / Kazak / Saha", en: "Turkic / Kazakh / Sakha" },
    },
    glyphs: [
      { glyph: "Ә ә", transliteration: "ä / ə", phonetic: "/æ/", note: { tr: "Açık ince e (Kazakça, Tatarca, Başkurtça)", en: "Open front unrounded vowel" } },
      { glyph: "Ө ө", transliteration: "ö", phonetic: "/ø/", note: { tr: "İnce yuvarlak geniş ünlü", en: "Mid front rounded vowel" } },
      { glyph: "Ү ү", transliteration: "ü", phonetic: "/y/", note: { tr: "İnce yuvarlak dar ünlü", en: "Close front rounded vowel" } },
      { glyph: "Қ қ", transliteration: "q", phonetic: "/q/", note: { tr: "Kalın artdamak patlamalısı (Kazakça)", en: "Uvular stop (Kazakh)" } },
      { glyph: "Ғ ғ", transliteration: "ğ", phonetic: "/ʁ/", note: { tr: "Kalın artdamak sürtünmelisi", en: "Voiced uvular fricative" } },
      { glyph: "Ң ң", transliteration: "ŋ", phonetic: "/ŋ/", note: { tr: "Genizsil n", en: "Velar nasal" } },
    ],
    description: {
      tr: "19. yüzyılda Çuvaşça ve bazı İdil-Sibirya dilleri için geliştirilen ilk uyarlamaların ardından 1937–1940 yıllarında Sovyetler Birliği'ndeki tüm Türk cumhuriyetlerinin Yañalif Latin alfabesinden Kiril alfabesine geçirilmesiyle yaygınlaşmıştır.",
      en: "Following 19th-century adaptations (e.g., Chuvash), Cyrillic was mandated across all Soviet Turkic republics in 1937–1940 replacing Yañalif, with distinct extra characters per language.",
    },
    historicalImportance: {
      tr: "20. yüzyılda Orta Asya, İdil-Ural, Kafkasya ve Sibirya'daki modern Türk edebiyatlarının, sözlüklerinin ve bilimsel neşriyatının temel taşıyıcısı oldu; ancak her cumhuriyet için farklı ek harflerin seçilmesi Türk dilleri arası yazılı anlaşılabilirliği zorlaştırdı.",
      en: "Carried 20th-century Central Asian, Volga-Ural, Caucasian, and Siberian Turkic print cultures, though non-uniform extra letters reduced cross-Turkic orthographic transparency.",
    },
    scientificNote: {
      tr: "1991 sonrası Azerbaycan, Türkmenistan ve Özbekistan Latin alfabesine geçmiş; Kazakistan 2031 hedefli aşamalı geçiş yürütmekte, Rusya Federasyonu içindeki Türk dilleri ise Kiril alfabesini resmî olarak sürdürmektedir.",
      en: "Post-1991, Azerbaijan, Turkmenistan, and Uzbekistan transitioned to Latin; Kazakhstan pursues a phased transition, while Turkic languages in the Russian Federation retain official Cyrillic.",
    },
    sourceIds: ["johanson-csato-2022", "tekin-yazim-1997", "turkic-academy-cta-2024"],
  },
  {
    id: "latin-turkish",
    name: { tr: "Latin Alfabesi (Codex Cumanicus → 1928 Türk Alfabesi → 2024 Ortak Alfabe)", en: "Latin-Based Turkic Alphabets (1303 → 1928 → 2024–2026)" },
    writingSystemType: { tr: "Tam Sesçil (Fonemik) Alfabe", en: "Full Phonemic Alphabet" },
    era: { tr: "13.–14. yy. (Codex Cumanicus) · 1926 (Yañalif) · 1928 (Türkiye) – 2026", en: "13th–14th c. · 1926 (Yañalif) · 1928 (Türkiye) – 2026" },
    direction: "ltr",
    directionLabel: { tr: "Soldan sağa yatay", en: "Left-to-right horizontal" },
    region: { tr: "Türkiye, KKTC, Azerbaycan, Türkmenistan, Özbekistan, Gagavuzya, Kırım, Kazakistan (geçiş)", en: "Türkiye, Cyprus, Azerbaijan, Turkmenistan, Uzbekistan, Gagauzia, Crimea, Kazakhstan" },
    turkicVariants: { tr: "Tarihsel Kıpçakça (Codex Cumanicus), Türkiye Türkçesi (29 harf), Azerbaycan Türkçesi (32 harf), Türkmence, Özbekçe, Karakalpakça, Gagavuzca, Kırım Tatarcası ve 34 harfli Ortak Türk Alfabesi çerçevesi", en: "Historical Kipchak (Codex Cumanicus), Modern Turkish (29 letters), Azerbaijani (32), Turkmen, Uzbek, Karakalpak, Gagauz, Crimean Tatar, and the 34-letter Common Turkic Alphabet" },
    signCount: "29 harf (Türkiye) · 34 harf (Ortak Türk Alfabesi 2024)",
    unicodeBlock: "Basic Latin + Latin-1 / Extended-A & B",
    sampleWord: {
      original: "Ç, Ğ, I, İ, Ö, Ş, Ü · Ä, Q, Ñ, Ū, X",
      transliteration: "1928 Türkiye (29) + 2024 Ortak Alfabe (+5 ek harf = 34)",
      meaning: { tr: "Ses–harf birebir uyumlu fonemik sistem", en: "Phonemic one-to-one sound–letter correspondence" },
    },
    glyphs: [
      { glyph: "Ç ç", transliteration: "ç", phonetic: "/tʃ/", note: { tr: "Ötümsüz ön damak-dişeti patlamalı sızıcısı", en: "Voiceless postalveolar affricate" } },
      { glyph: "Ğ ğ", transliteration: "ğ", phonetic: "/ː ~ ɰ ~ ʁ/", note: { tr: "Türkiye Türkçesinde ünlü uzatması; Ortak Alfabede artdamak ğ", en: "Vowel lengthening in Turkish; velar/uvular in Common Turkic" } },
      { glyph: "I ı", transliteration: "ı", phonetic: "/ɯ/", note: { tr: "Noktasız kalın düz dar ünlü", en: "Close back unrounded vowel" } },
      { glyph: "İ i", transliteration: "i", phonetic: "/i/", note: { tr: "Noktalı ince düz dar ünlü (büyük İ korunur)", en: "Close front unrounded vowel" } },
      { glyph: "Ö ö", transliteration: "ö", phonetic: "/ø/", note: { tr: "İnce yuvarlak geniş ünlü", en: "Mid front rounded vowel" } },
      { glyph: "Ş ş", transliteration: "ş", phonetic: "/ʃ/", note: { tr: "Ötümsüz ön damak sızıcısı", en: "Voiceless postalveolar fricative" } },
      { glyph: "Ä / Ə", transliteration: "ä", phonetic: "/æ/", note: { tr: "34 harfli Ortak Türk Alfabesinde açık e", en: "Open front vowel in the 34-letter Common Turkic Alphabet" } },
      { glyph: "Ñ ñ", transliteration: "ñ", phonetic: "/ŋ/", note: { tr: "34 harfli Ortak Türk Alfabesinde genizsil n", en: "Velar nasal in the 34-letter Common Turkic Alphabet" } },
      { glyph: "Q q", transliteration: "q", phonetic: "/q/", note: { tr: "Kalın artdamak patlamalısı (Azerbaycan, Özbek, Kazak)", en: "Uvular stop (Azerbaijani, Uzbek, Kazakh)" } },
    ],
    description: {
      tr: "Türkçenin Latin harfleriyle ilk kapsamlı kaydı ~1303 tarihli Codex Cumanicus'tur. 1926 Bakü Türkoloji Kongresi'nde SSCB Türkleri için Yañalif kabul edilmiş; 1 Kasım 1928'de Türkiye Cumhuriyeti 29 harfli yüksek ses-harf uyumlu Türk Alfabesini yürürlüğe koymuştur.",
      en: "First used extensively for Turkic in the ~1303 Codex Cumanicus. Modern adoption began with Yañalif (1926 Baku Congress) and Türkiye's 29-letter phonemic Alphabet Reform on November 1, 1928.",
    },
    historicalImportance: {
      tr: "Türkçenin 8 temel ünlüsünü eksiksiz temsil ederek okuryazarlığın hızla yaygınlaşmasını sağladı. Eylül 2024'te Bakü'de Türk Akademisi ve TDK katkısıyla 34 harfli Ortak Türk Alfabesi çerçevesi üzerinde mutabakat sağlandı ve 2026 Astana toplantısıyla uygulama çalışmaları sürdürüldü.",
      en: "Enabled rapid literacy growth by explicitly encoding all 8 vowels. In September 2024 (Baku) and June 2026 (Astana), the Turkic Academy and TDK advanced a 34-letter Common Turkic Alphabet framework.",
    },
    scientificNote: {
      tr: "1928 Harf Devrimi Türkçeyi yeni bir dil ailesine taşımamıştır; değişen unsur dilsel kimlik değil, yalnızca yazı sistemidir.",
      en: "The 1928 Alphabet Reform changed only the writing system, leaving the language's Turkic genetic continuity intact.",
    },
    sourceIds: ["yilmaz-2011", "vekam-1928", "tekin-yazim-1997", "turkic-academy-cta-2024"],
  },
  {
    id: "regional-traditions",
    name: { tr: "Diğer Tarihsel ve Bölgesel Yazı Gelenekleri (Ermeni, Yunan, İbrani, Tibet)", en: "Other Historical & Regional Script Traditions (Armenian, Greek, Hebrew, Tibetan)" },
    writingSystemType: { tr: "Cemaat / Bölge Temelli Allografi Gelenekleri", en: "Confessional & Regional Allographic Traditions" },
    era: { tr: "9.–20. yy. (Anadolu, Kırım, Doğu Avrupa, Dunhuang)", en: "9th–20th Century (Anatolia, Crimea, Eastern Europe, Dunhuang)" },
    direction: "ltr",
    directionLabel: { tr: "Ermeni, Yunan, Tibet: Soldan sağa · İbrani: Sağdan sola", en: "Armenian, Greek, Tibetan: LTR · Hebrew: RTL" },
    region: { tr: "Anadolu (Kapadokya, İstanbul), Ukrayna–Polonya (Lviv, Kamyanets), Kırım, Litvanya (Trakai), Dunhuang", en: "Anatolia, Ukraine–Poland, Crimea, Lithuania (Trakai), Dunhuang" },
    turkicVariants: { tr: "Ermeni Harfli Kıpçakça (16.–17. yy.) ve Ermeni Harfli Osmanlı Türkçesi; Yunan Harfli Karamanlıca & Urumca; İbrani Harfli Karayca & Kırımçakça; Tibet Harfli Dunhuang Eski Uygur fragmanları", en: "Armeno-Kipchak (16th–17th c.) & Armeno-Turkish; Greek-script Karamanlidika & Urum; Hebrew-script Karaim & Krymchak; Tibetan-script Dunhuang fragments" },
    signCount: "4 ayrı tarihsel allografi geleneği",
    unicodeBlock: "Armenian (U+0530), Greek (U+0370), Hebrew (U+0590), Tibetan (U+0F00)",
    sampleWord: {
      original: "Թիւրքճէ · ΤΟΥΡΚΤΖΕ · קאראי · ཀ",
      transliteration: "Ermeni (Türkçe) · Karamanlıca (Yunan) · Karayca (İbrani) · Tibet",
      meaning: { tr: "Farklı dinî/kültürel toplulukların kendi alfabeleriyle yazdığı Türkçe", en: "Turkic written in confessional scripts by diverse communities" },
    },
    glyphs: [
      { glyph: "Թ", transliteration: "t' (Ermeni)", phonetic: "/t/", note: { tr: "Ermeni Kıpçakçası mahkeme defterleri ve Ermeni harfli Türk romanları (örn. Akabi Hikâyesi, 1851)", en: "Armeno-Kipchak court registers & Armeno-Turkish novels (e.g., Akabi Hikayesi, 1851)" } },
      { glyph: "Τ", transliteration: "t (Yunan)", phonetic: "/t/", note: { tr: "Karamanlı Ortodoks Türklerinin Yunan harfli Türkçe (Karamanlıca) kitap ve gazeteleri", en: "Karamanlidika Greek-script Turkish books and newspapers" } },
      { glyph: "ק", transliteration: "q (İbrani)", phonetic: "/q/", note: { tr: "Karay ve Kırımçak Musevi Türklerinin İbrani harfli Tevrat çevirileri ve duaları", en: "Karaim and Krymchak Hebrew-script biblical translations" } },
      { glyph: "ཀ", transliteration: "ka (Tibet)", phonetic: "/ka/", note: { tr: "Dunhuang'da Eski Uygurca–Tibetçe Budist çeviri ve sesçil transkripsiyon temasları", en: "Dunhuang Old Uyghur–Tibetan phonetic transcription contact" } },
    ],
    description: {
      tr: "Tarih boyunca Türkçe konuşan ancak farklı dinî ve kültürel geleneklere mensup topluluklar, Türkçeyi kendi kutsal/eğitim alfabeleriyle yazmışlardır: Lehistan-Ukrayna'da Ermeni Kıpçakçası (16.–17. yy.) ve Osmanlı'da Ermeni harfli Türkçe, Anadolu'da Yunan harfli Karamanlıca, Kırım ve Litvanya'da İbrani harfli Karayca/Kırımçakça, Dunhuang'da Tibet harfli fragmanlar.",
      en: "Across Eurasia, diverse confessional communities wrote Turkic in their own liturgical scripts: Armeno-Kipchak (16th–17th c.) and Armeno-Turkish, Greek-script Karamanlidika in Anatolia, Hebrew-script Karaim and Krymchak, and Tibetan-script Old Uyghur fragments in Dunhuang.",
    },
    historicalImportance: {
      tr: "Bu metinler özellikle ünlü seslerin tam yazılması sayesinde 16.–19. yüzyıl konuşma Türkçesi ve Kıpçakçası için paha biçilmez sesbilgisel tanıklık sunar (ör. 1851 tarihli Vartan Paşa'nın Akabi Hikâyesi Ermeni harfli Türkçe ilk romanlardandır).",
      en: "Because Greek and Armenian scripts mark vowels explicitly, Karamanlidika and Armeno-Turkish/Armeno-Kipchak texts provide crucial evidence for historical spoken Turkic phonology.",
    },
    scientificNote: {
      tr: "Allografi (aynı dilin farklı yazılarla yazılması) dil ile alfabenin özdeş olmadığını gösteren en güçlü tarihsel kanıttır: Karamanlıca Yunan dili değil, Yunan harfli Türkçedir.",
      en: "Allography demonstrates that language and script are independent: Karamanlidika is Turkish written in Greek script, not Greek.",
    },
    sourceIds: ["tekin-yazim-1997", "johanson-csato-2022", "ercilasun-2004", "bbaw-turfan"],
  },
];
