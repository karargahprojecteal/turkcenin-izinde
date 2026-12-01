"use client";

import React, { useMemo, useState } from "react";
import {
  GitBranch,
  Users,
  MapPin,
  Volume2,
  BookOpen,
  Scale,
  AlertTriangle,
  History,
  Link2,
  Layers,
} from "lucide-react";
import { Locale, UI_COPY } from "@/data/i18n";
import { TURKIC_BRANCHES, TurkicBranch, TurkicLanguageItem } from "@/data/languageFamily";
import {
  LANGUAGE_METADATA,
  CLASSIFICATION_DEBATES,
  TERMINOLOGY_DISTINCTION,
} from "@/data/languageMetadata";
import {
  COMPARATIVE_LEXICON,
  COGNATE_VS_LOANWORD_EXAMPLES,
  type ComparativeWordRow,
} from "@/data/comparativeLexicon";
import { ACADEMIC_SOURCES } from "@/data/bibliography";

interface LanguageTreeSectionProps {
  locale: Locale;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onNavigateToSource: (sourceId: string) => void;
}

const PHONOLOGY_MATRIX = [
  {
    feature: { tr: "Proto *r/*l vs. *z/*š", en: "Proto *r/*l vs. *z/*š" },
    proto: "*kïr / *tül",
    oghur: "xĕr / tĕl (Çuvaşça)",
    oghuz: "kız / düş (Türkçe)",
    kipchak: "qız / tüs (Kazakça)",
    karluk: "qiz / tush (Özbekçe)",
    siberian: "kıs / düj (Tuvaca)",
    arghu: "qız / tüş (Halaçça)",
  },
  {
    feature: { tr: "Söz içi *d gelişimi ('ayak')", en: "Intervocalic *d ('foot')" },
    proto: "*hadaq",
    oghur: "ura (Çuvaşça)",
    oghuz: "ayak (Türkçe)",
    kipchak: "ayaq (Kazakça)",
    karluk: "oyoq / ayaq (Özbekçe)",
    siberian: "adak (Tuva) / azax (Hakas)",
    arghu: "hadaq (Halaçça · h- + -d-)",
  },
  {
    feature: { tr: "Hece sonu -g ('dağ')", en: "Syllable-final -g ('mountain')" },
    proto: "*tāg",
    oghur: "tu (Çuvaşça)",
    oghuz: "dağ (Türkçe · -g erimesi)",
    kipchak: "taw (Kazakça · -g > -w)",
    karluk: "togʻ / tağ (Özbekçe)",
    siberian: "dağ / tağ (Tuvaca)",
    arghu: "tāğ (Halaçça · uzun ünlü)",
  },
  {
    feature: { tr: "Lambdasizm & t- ötümlüleşmesi ('taş')", en: "Lambdacism & initial t- ('stone')" },
    proto: "*tiāl₂ / *tāš",
    oghur: "čul (Çuvaşça)",
    oghuz: "taş / daş (Azerbaycan)",
    kipchak: "tas (Kazakça)",
    karluk: "tosh (Özbekçe)",
    siberian: "daş (Tuvaca) / taas (Saha)",
    arghu: "tāš (Halaçça)",
  },
];

export function LanguageTreeSection({
  locale,
  selectedBranchId,
  onSelectBranch,
  onNavigateToSource,
}: LanguageTreeSectionProps) {
  const copy = UI_COPY[locale];
  const [selectedLangId, setSelectedLangId] = useState<string | null>(null);

  const totalLanguages = useMemo(
    () => TURKIC_BRANCHES.reduce((acc, b) => acc + b.languages.length, 0),
    []
  );

  const activeBranch: TurkicBranch = useMemo(() => {
    return (
      TURKIC_BRANCHES.find((b) => b.id === selectedBranchId) || TURKIC_BRANCHES[1]
    );
  }, [selectedBranchId]);

  const activeLanguage: TurkicLanguageItem = useMemo(() => {
    if (selectedLangId) {
      const found = activeBranch.languages.find((l) => l.id === selectedLangId);
      if (found) return found;
    }
    return activeBranch.languages[0];
  }, [activeBranch, selectedLangId]);

  const langMeta = LANGUAGE_METADATA[activeLanguage.id];

  const mergedSourceIds = useMemo(() => {
    const ids = new Set<string>([
      ...(langMeta?.sourceIds ?? []),
      ...activeBranch.sourceIds,
    ]);
    return Array.from(ids);
  }, [langMeta, activeBranch]);

  const handleSelectBranch = (branchId: string) => {
    onSelectBranch(branchId);
    const branch = TURKIC_BRANCHES.find((b) => b.id === branchId);
    if (branch && branch.languages[0]) {
      setSelectedLangId(branch.languages[0].id);
    }
  };

  const branchNodes: { id: string; x: number; y: number; shortLabel: string }[] = [
    { id: "oghur", x: 130, y: 295, shortLabel: locale === "tr" ? "Oğur (r/l)" : "Oghur (r/l)" },
    { id: "oghuz", x: 310, y: 295, shortLabel: locale === "tr" ? "Oğuz (GB)" : "Oghuz (SW)" },
    { id: "kipchak", x: 455, y: 295, shortLabel: locale === "tr" ? "Kıpçak (KB)" : "Kipchak (NW)" },
    { id: "karluk", x: 600, y: 295, shortLabel: locale === "tr" ? "Karluk (GD)" : "Karluk (SE)" },
    { id: "siberian", x: 745, y: 295, shortLabel: locale === "tr" ? "Sibirya (KD)" : "Siberian (NE)" },
    { id: "arghu", x: 875, y: 295, shortLabel: locale === "tr" ? "Arğu (Halaç)" : "Arghu (Khalaj)" },
  ];

  const getStatusLabel = (status: TurkicLanguageItem["status"]) => {
    if (status === "living") return copy.badges.living;
    if (status === "endangered") return copy.badges.endangered;
    return copy.badges.historical;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#e2dacb] pb-4">
        <h2 className="font-serif text-2xl font-bold text-[#0f172a] sm:text-3xl">
          {copy.nav.tree}
        </h2>
        <p className="mt-1 text-sm text-[#0f172a]/70">
          {locale === "tr"
            ? `Proto-Türkçeden Oğur ve Ortak Türkçe ana kollarına ayrılan 6 dal ve ${totalLanguages} Türk dili kaydı, karşılaştırmalı söz varlığı ve sınıflandırma tartışmaları.`
            : `6 major branches and ${totalLanguages} Turkic language entries splitting from Proto-Turkic into Oghur and Common Turkic, with comparative lexicon and classification debates.`}
        </p>
      </div>

      {/* Interactive SVG Cladogram */}
      <div className="rounded-2xl border border-[#e2dacb] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0e7490]">
            {locale === "tr"
              ? `Etkileşimli Türk Dil Ailesi Soyağacı (${totalLanguages} Dil)`
              : `Interactive Turkic Phylogenetic Tree (${totalLanguages} Languages)`}
          </span>
          <span className="text-xs text-[#0f172a]/60">
            {locale === "tr"
              ? "Düğüm üzerine tıklayarak dal ve dil ayrıntılarını açın"
              : "Click a branch node to inspect its languages"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 960 360"
            role="img"
            aria-label={
              locale === "tr"
                ? "Türk Dilleri Soyağacı Şeması"
                : "Turkic Language Family Cladogram"
            }
            className="h-auto min-w-[700px] w-full"
          >
            <path
              d="M 480 65 L 480 105 L 130 145 M 480 105 L 590 145"
              fill="none"
              stroke="#b45309"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <path
              d="M 590 185 L 590 220 L 310 220 L 310 265 M 590 220 L 455 220 L 455 265 M 590 220 L 600 265 M 590 220 L 745 220 L 745 265 M 590 220 L 875 220 L 875 265"
              fill="none"
              stroke="#0e7490"
              strokeWidth="2.5"
            />
            <path
              d="M 130 185 L 130 265"
              fill="none"
              stroke="#b45309"
              strokeWidth="2.5"
            />

            {/* Root Box */}
            <g transform="translate(350, 16)">
              <rect
                width="260"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke="#b45309"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <text
                x="130"
                y="22"
                textAnchor="middle"
                fill="#fbbf24"
                fontSize="13"
                fontWeight="700"
              >
                {locale === "tr" ? "PROTO-TÜRKÇE (ÖN TÜRKÇE)" : "PROTO-TURKIC"}
              </text>
              <text
                x="130"
                y="38"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="10.5"
              >
                {locale === "tr"
                  ? "Kuramsal Ata Dil (*r/*l ↔ *z/*š)"
                  : "Reconstructed Ancestor (*r/*l ↔ *z/*š)"}
              </text>
            </g>

            {/* Macro-group: Oghur */}
            <g transform="translate(45, 145)">
              <rect
                width="170"
                height="40"
                rx="8"
                fill="#fef3c7"
                stroke="#b45309"
                strokeWidth="1.5"
              />
              <text
                x="85"
                y="25"
                textAnchor="middle"
                fill="#92400e"
                fontSize="12"
                fontWeight="700"
              >
                {locale === "tr" ? "Oğur (r/l-Türkçesi)" : "Oghur (r/l-Turkic)"}
              </text>
            </g>

            {/* Macro-group: Common Turkic */}
            <g transform="translate(465, 145)">
              <rect
                width="250"
                height="40"
                rx="8"
                fill="#ecfeff"
                stroke="#0e7490"
                strokeWidth="1.5"
              />
              <text
                x="125"
                y="25"
                textAnchor="middle"
                fill="#0e7490"
                fontSize="12"
                fontWeight="700"
              >
                {locale === "tr" ? "Ortak / Genel Türkçe (z/š-Türkçesi)" : "Common Turkic (z/š-Turkic)"}
              </text>
            </g>

            {/* 6 Interactive Branch Nodes */}
            {branchNodes.map((node) => {
              const branch = TURKIC_BRANCHES.find((b) => b.id === node.id)!;
              const isSelected = branch.id === activeBranch.id;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x - 62}, 265)`}
                  onClick={() => handleSelectBranch(branch.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectBranch(branch.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    width="124"
                    height="68"
                    rx="10"
                    fill={isSelected ? "#0f172a" : "#f8f6f1"}
                    stroke={isSelected ? "#0e7490" : branch.colorToken}
                    strokeWidth={isSelected ? "3" : "1.75"}
                  />
                  <circle
                    cx="62"
                    cy="16"
                    r="5"
                    fill={isSelected ? "#38bdf8" : branch.colorToken}
                  />
                  <text
                    x="62"
                    y="38"
                    textAnchor="middle"
                    fill={isSelected ? "#f8f6f1" : "#0f172a"}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {node.shortLabel}
                  </text>
                  <text
                    x="62"
                    y="55"
                    textAnchor="middle"
                    fill={isSelected ? "#94a3b8" : "#64748b"}
                    fontSize="10.5"
                  >
                    {branch.languages.length}{" "}
                    {locale === "tr" ? "dil" : "lang."}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Branch & Language Detail */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Branch Overview + Language List */}
        <div className="space-y-4 rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: activeBranch.colorToken }}
            >
              <GitBranch className="h-3.5 w-3.5" />
              {activeBranch.macroGroup === "oghur"
                ? locale === "tr"
                  ? "Oğur Ana Kolu"
                  : "Oghur Macro-Group"
                : locale === "tr"
                ? "Ortak (Genel) Türkçe Ana Kolu"
                : "Common Turkic Macro-Group"}
            </span>
            <span className="font-mono text-xs text-[#0f172a]/60">
              {activeBranch.languages.length} {locale === "tr" ? "kayıtlı dil" : "listed languages"}
            </span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#0f172a]">
            {activeBranch.name[locale]}
          </h3>
          <p className="text-sm leading-relaxed text-[#0f172a]/85">
            {activeBranch.description[locale]}
          </p>

          <div className="rounded-xl border border-[#0e7490]/25 bg-[#0e7490]/5 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0e7490]">
              {locale === "tr" ? "Ayırt Edici Ses Özelliği" : "Diagnostic Phonological Feature"}
            </div>
            <p className="mt-1 text-sm font-medium text-[#0f172a]">
              {activeBranch.diagnosticFeature[locale]}
            </p>
          </div>

          <div>
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a]/60">
              {locale === "tr" ? "Bu Koldaki Diller" : "Languages in this Branch"}
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {activeBranch.languages.map((lang) => {
                const isLangActive = lang.id === activeLanguage.id;
                const badgeStyle =
                  lang.status === "living"
                    ? isLangActive
                      ? "bg-[#0e7490] text-white"
                      : "bg-[#0e7490]/15 text-[#0e7490]"
                    : lang.status === "endangered"
                    ? isLangActive
                      ? "bg-amber-600 text-white"
                      : "bg-amber-100 text-amber-800"
                    : isLangActive
                    ? "bg-slate-600 text-white"
                    : "bg-slate-200 text-slate-700";

                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setSelectedLangId(lang.id)}
                    aria-pressed={isLangActive}
                    className={`focus-museum rounded-xl border p-3.5 text-left transition-all ${
                      isLangActive
                        ? "border-[#0e7490] bg-[#0f172a] text-white shadow-sm"
                        : "border-[#e2dacb] bg-[#f8f6f1] text-[#0f172a] hover:border-[#0e7490]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-sm font-bold">
                        {lang.name[locale]}
                      </span>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${badgeStyle}`}
                      >
                        {getStatusLabel(lang.status)}
                      </span>
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        isLangActive ? "text-[#cbd5e1]" : "text-[#0f172a]/65"
                      }`}
                    >
                      {lang.nativeName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Language Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e2dacb] bg-[#0f172a] p-6 text-[#f8f6f1] shadow-sm lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7dd3fc]">
                {locale === "tr" ? "Seçili Dil Künyesi" : "Language Profile"}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#fbbf24]">
                {getStatusLabel(activeLanguage.status)}
              </span>
            </div>

            <div>
              <h4 className="font-serif text-2xl font-bold">
                {activeLanguage.name[locale]}
              </h4>
              <p className="mt-1 font-mono text-sm text-[#7dd3fc]">
                {activeLanguage.nativeName}
              </p>
              {langMeta && (
                <p className="mt-1 text-xs font-medium text-[#fbbf24]">
                  {langMeta.subgroup[locale]}
                </p>
              )}
            </div>

            <div className="space-y-2.5 border-t border-white/15 pt-4 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" />
                <div>
                  <span className="text-[#94a3b8]">
                    {locale === "tr" ? "Coğrafya: " : "Geography: "}
                  </span>
                  <span>
                    {activeLanguage.countries[locale]} ({activeLanguage.region[locale]})
                  </span>
                </div>
              </div>

              {activeLanguage.speakersApprox && (
                <div className="flex items-start gap-2.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                  <div>
                    <span className="text-[#94a3b8]">
                      {locale === "tr" ? "Konuşur Sayısı: " : "Speakers: "}
                    </span>
                    <span>{activeLanguage.speakersApprox}</span>
                    <span className="ml-1.5 text-[11px] text-[#94a3b8]">
                      ({activeLanguage.speakerDataYear})
                    </span>
                  </div>
                </div>
              )}

              {langMeta && (
                <div className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <span className="text-[#94a3b8]">
                      {locale === "tr" ? "Standartlaşma: " : "Standardization: "}
                    </span>
                    <span>{langMeta.standardization[locale]}</span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                <div>
                  <span className="text-[#94a3b8]">
                    {locale === "tr" ? "Ses & Gramer: " : "Phonology & Grammar: "}
                  </span>
                  <span>
                    {activeLanguage.keyFeature[locale]} — {activeLanguage.grammarFeature[locale]}
                  </span>
                </div>
              </div>

              {langMeta && (
                <>
                  <div className="flex items-start gap-2.5">
                    <History className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" />
                    <div>
                      <span className="text-[#94a3b8]">
                        {locale === "tr" ? "Tarihsel Gelişim: " : "Historical Development: "}
                      </span>
                      <span>{langMeta.historicalDevelopment[locale]}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                    <div>
                      <span className="text-[#94a3b8]">
                        {locale === "tr" ? "Diğer Türk Dilleriyle İlişkisi: " : "Relations: "}
                      </span>
                      <span>{langMeta.relations[locale]}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {activeLanguage.sampleWords.length > 0 && (
              <div>
                <div className="mb-1.5 text-xs font-semibold text-[#94a3b8]">
                  {locale === "tr" ? "Örnek Kelimeler" : "Sample Words"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLanguage.sampleWords.map((sw, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-[#fbbf24]/30 bg-[#fbbf24]/10 px-2.5 py-1 font-mono text-xs text-[#fde68a]"
                    >
                      {sw.word} <span className="text-white/70">({sw.gloss[locale]})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="mb-1.5 text-xs font-semibold text-[#94a3b8]">
                {locale === "tr" ? "Yazı Sistemleri" : "Scripts"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeLanguage.currentScripts.map((sc) => (
                  <span
                    key={sc}
                    className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                  >
                    {sc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/15 pt-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#cbd5e1]">
              <BookOpen className="h-3.5 w-3.5 text-[#fbbf24]" />
              <span>{copy.sourcesHeading}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {mergedSourceIds.map((srcId) => {
                const src = ACADEMIC_SOURCES.find((s) => s.id === srcId);
                if (!src) return null;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => onNavigateToSource(src.id)}
                    className="focus-museum rounded bg-white/10 px-2 py-1 text-[11px] text-[#7dd3fc] hover:bg-white/20"
                  >
                    {src.authorOrInstitution} ({src.year})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Terminology Distinction: Dil, Lehçe, Şive, Ağız */}
      <section className="rounded-2xl border border-[#e2dacb] bg-[#f1ede4]/65 p-6">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b45309]">
          <Scale className="h-4 w-4" />
          <span>
            {locale === "tr"
              ? "Bilimsel Kavram Ayrımı: Dil, Lehçe, Şive ve Ağız"
              : "Terminological Distinction: Language, Dialect & Regional Variety"}
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {TERMINOLOGY_DISTINCTION.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#e2dacb] bg-white p-4 shadow-sm"
            >
              <h4 className="font-serif text-base font-bold text-[#0f172a]">
                {item.term[locale]}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/80">
                {item.definition[locale]}
              </p>
              <p className="mt-2 rounded bg-[#f8f6f1] px-2.5 py-1.5 text-[11px] font-medium text-[#0e7490]">
                {item.example[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Phonological Comparison Matrix */}
      <section className="rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm">
        <div className="mb-4">
          <h3 className="font-serif text-xl font-bold text-[#0f172a]">
            {locale === "tr"
              ? "Karşılaştırmalı Sesbilgisi Matrisi"
              : "Comparative Phonological Matrix"}
          </h3>
          <p className="mt-1 text-xs text-[#0f172a]/70">
            {locale === "tr"
              ? "Türk dillerinin sınıflandırılmasında kullanılan temel tanısal ses denklikleri."
              : "Diagnostic phonological correspondences used to classify Turkic branches."}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#e2dacb] bg-[#f8f6f1] text-[#0f172a]">
                <th className="p-3 font-bold">
                  {locale === "tr" ? "Ses Ölçütü" : "Diagnostic Criterion"}
                </th>
                <th className="p-3 font-mono font-bold text-[#b45309]">Proto-Turkic</th>
                <th className="p-3 font-bold">Oghur</th>
                <th className="p-3 font-bold">Oghuz</th>
                <th className="p-3 font-bold">Kipchak</th>
                <th className="p-3 font-bold">Karluk</th>
                <th className="p-3 font-bold">Siberian</th>
                <th className="p-3 font-bold">Arghu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dacb]">
              {PHONOLOGY_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#f8f6f1]/70">
                  <td className="p-3 font-semibold text-[#0f172a]">
                    {row.feature[locale]}
                  </td>
                  <td className="p-3 font-mono font-semibold text-[#b45309]">
                    {row.proto}
                  </td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.oghur}</td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.oghuz}</td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.kipchak}</td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.karluk}</td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.siberian}</td>
                  <td className="p-3 font-mono text-[#0f172a]/85">{row.arghu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Comparative Word & Etymology Laboratory */}
      <ComparativeLexiconLab locale={locale} onNavigateToSource={onNavigateToSource} />

      {/* Cognate vs. Loanword Distinction */}
      <section className="rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm">
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0e7490]">
            {locale === "tr" ? "Tarihsel Dilbilim Yöntemi" : "Historical Linguistics Method"}
          </span>
          <h3 className="mt-1 font-serif text-xl font-bold text-[#0f172a]">
            {locale === "tr"
              ? "Ortak Köken (Kalıtsal Akrabalık) ile Ödünçleme Ayrımı"
              : "Distinguishing Shared Cognates from Borrowed Loanwords"}
          </h3>
          <p className="mt-1 text-xs text-[#0f172a]/70">
            {locale === "tr"
              ? "İki dilde benzer sözcüklerin bulunması her zaman ortak ata dilden miras olduklarını göstermez; düzenli ses denklikleri ile kültürel ödünçlemeler birbirinden ayrılır."
              : "Lexical similarity alone does not prove genetic inheritance; historical linguistics separates regular sound-law cognates from cultural loanwords."}
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {COGNATE_VS_LOANWORD_EXAMPLES.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#e2dacb] bg-[#f8f6f1] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-base font-bold text-[#0f172a]">
                    {item.word}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      item.relationType === "cognate"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.relationType === "cognate"
                      ? locale === "tr"
                        ? "Ortak Köken"
                        : "Cognate"
                      : locale === "tr"
                      ? "Ödünçleme"
                      : "Loanword"}
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-semibold text-[#0e7490]">
                  {item.origin[locale]}
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#0f172a]/80">
                  {item.turkicForms}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85">
                  {item.explanation[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scholarly Classification Debates */}
      <section className="rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b45309]">
          <AlertTriangle className="h-4 w-4" />
          <span>
            {locale === "tr"
              ? "Akademisyenler Arasındaki Sınıflandırma Tartışmaları"
              : "Scholarly Classification Debates"}
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {CLASSIFICATION_DEBATES.map((debate) => (
            <div
              key={debate.id}
              className="flex flex-col justify-between rounded-xl border border-[#e2dacb] bg-[#f8f6f1] p-4"
            >
              <div>
                <h4 className="font-serif text-base font-bold text-[#0f172a]">
                  {debate.topic[locale]}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85">
                  {debate.positions[locale]}
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#0e7490]">
                  {debate.scholars}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#e2dacb] pt-2.5">
                {debate.sourceIds.map((srcId) => {
                  const src = ACADEMIC_SOURCES.find((s) => s.id === srcId);
                  if (!src) return null;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => onNavigateToSource(src.id)}
                      className="focus-museum rounded border border-[#e2dacb] bg-white px-2 py-0.5 text-[11px] font-medium text-[#0f172a] hover:border-[#0e7490] hover:text-[#0e7490]"
                    >
                      {src.authorOrInstitution}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ComparativeLexiconLab({
  locale,
  onNavigateToSource,
}: {
  locale: Locale;
  onNavigateToSource: (sourceId: string) => void;
}) {
  const [cat, setCat] = useState<ComparativeWordRow["category"] | "all">("all");
  const [selectedWordId, setSelectedWordId] = useState<string>("water");

  const rows =
    cat === "all"
      ? COMPARATIVE_LEXICON
      : COMPARATIVE_LEXICON.filter((r) => r.category === cat);

  const activeWord =
    rows.find((r) => r.id === selectedWordId) || rows[0] || COMPARATIVE_LEXICON[0];

  const cats: { id: ComparativeWordRow["category"] | "all"; label: { tr: string; en: string } }[] = [
    { id: "all", label: { tr: `Tümü (${COMPARATIVE_LEXICON.length})`, en: `All (${COMPARATIVE_LEXICON.length})` } },
    { id: "nature", label: { tr: "Doğa (Su, Gök, Taş, Dağ)", en: "Nature" } },
    { id: "core", label: { tr: "Temel (At, El)", en: "Core (Horse, Hand)" } },
    { id: "kinship", label: { tr: "Akrabalık (Ana, Ata)", en: "Kinship" } },
    { id: "numeral", label: { tr: "Sayılar", en: "Numerals" } },
    { id: "daily", label: { tr: "Vücut/Günlük", en: "Daily" } },
    { id: "verb", label: { tr: "Fiiller", en: "Verbs" } },
    { id: "pronoun", label: { tr: "Zamirler", en: "Pronouns" } },
  ];

  const activeSrc = ACADEMIC_SOURCES.find((s) => s.id === activeWord.sourceId);

  return (
    <section className="rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#0f172a]">
            {locale === "tr"
              ? "Kelime ve Ses Değişimi Karşılaştırma Laboratuvarı"
              : "Comparative Lexicon & Sound-Shift Lab"}
          </h3>
          <p className="mt-1 text-xs text-[#0f172a]/70">
            {locale === "tr"
              ? "Su, At, El, Gök, Taş, Ana, Ata ve temel köklerin Eski Türkçe, Orta Türkçe ve çağdaş Türk dillerindeki biçimleri. Ses değişimi açıklamasını görmek için bir satıra tıklayın."
              : "Old Turkic, Middle Turkic, and modern reflexes of core Turkic words. Click any row to inspect its sound-shift explanation."}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`focus-museum rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                cat === c.id
                  ? "border-[#0e7490] bg-[#0e7490] text-white"
                  : "border-[#e2dacb] bg-[#f8f6f1] text-[#0f172a]"
              }`}
            >
              {c.label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Word Sound Shift Spotlight */}
      <div className="mb-4 rounded-xl border border-[#0e7490]/30 bg-[#0e7490]/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-serif text-base font-bold text-[#0f172a]">
            {activeWord.meaning[locale]}{" "}
            <span className="font-mono text-xs text-[#b45309]">
              ({activeWord.protoTurkic} → ET {activeWord.oldTurkic} → OT {activeWord.middleTurkic} → Tr. {activeWord.turkish})
            </span>
          </div>
          {activeSrc && (
            <button
              type="button"
              onClick={() => onNavigateToSource(activeSrc.id)}
              className="focus-museum rounded border border-[#0e7490]/30 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0e7490] hover:bg-[#0e7490] hover:text-white"
            >
              {activeSrc.authorOrInstitution} ({activeSrc.year})
            </button>
          )}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#0f172a]/85">
          <strong>{locale === "tr" ? "Ses Değişimi Açıklaması: " : "Sound Shift Explanation: "}</strong>
          {activeWord.etymologyNote[locale]}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#e2dacb] bg-[#f8f6f1] text-[#0f172a]">
              <th className="p-2.5 font-bold">{locale === "tr" ? "Anlam" : "Gloss"}</th>
              <th className="p-2.5 font-mono font-bold text-[#b45309]">Proto-Türkçe</th>
              <th className="p-2.5 font-mono font-bold">Eski Türkçe</th>
              <th className="p-2.5 font-mono font-bold text-[#0e7490]">Orta Türkçe</th>
              <th className="p-2.5 font-bold">Türkçe</th>
              <th className="p-2.5 font-bold">Azerbaycan</th>
              <th className="p-2.5 font-bold">Türkmence</th>
              <th className="p-2.5 font-bold">Kazakça</th>
              <th className="p-2.5 font-bold">Özbekçe</th>
              <th className="p-2.5 font-bold">Uygurca</th>
              <th className="p-2.5 font-bold">Tuvaca</th>
              <th className="p-2.5 font-bold">Sahaca</th>
              <th className="p-2.5 font-bold">Çuvaşça</th>
              <th className="p-2.5 font-bold">Halaçça</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2dacb]">
            {rows.map((r) => {
              const isSelected = r.id === activeWord.id;
              return (
                <tr
                  key={r.id}
                  onClick={() => setSelectedWordId(r.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? "bg-[#0e7490]/10" : "hover:bg-[#f8f6f1]/70"
                  }`}
                >
                  <td className="p-2.5 font-semibold text-[#0f172a]">{r.meaning[locale]}</td>
                  <td className="p-2.5 font-mono font-semibold text-[#b45309]">{r.protoTurkic}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.oldTurkic}</td>
                  <td className="p-2.5 font-mono text-[#0e7490]">{r.middleTurkic}</td>
                  <td className="p-2.5 font-mono font-semibold text-[#0f172a]">{r.turkish}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.azerbaijani}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.turkmen}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.kazakh}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.uzbek}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.uyghur}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.tuvan}</td>
                  <td className="p-2.5 font-mono text-[#0f172a]/85">{r.sakha}</td>
                  <td className="p-2.5 font-mono font-semibold text-[#991b1b]">{r.chuvash}</td>
                  <td className="p-2.5 font-mono text-[#0e7490]">{r.khalaj}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
