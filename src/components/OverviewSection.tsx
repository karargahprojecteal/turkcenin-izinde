"use client";
import React from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Crown,
  Feather,
  GitBranch,
  Languages,
  MapPinned,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Locale, UI_COPY } from "@/data/i18n";
import { HISTORICAL_PERIODS } from "@/data/periods";
import { HISTORICAL_STATES } from "@/data/earlyHistoryStates";
import { TURKIC_BRANCHES } from "@/data/languageFamily";
import { ALPHABET_SYSTEMS } from "@/data/alphabets";
import { LITERATURE_PERIODS } from "@/data/literature";
import { HISTORICAL_ARTIFACTS } from "@/data/artifacts";
import { ATLAS_REGIONS } from "@/data/atlasLocations";
import { ACADEMIC_SOURCES } from "@/data/bibliography";
import { OrkhonEmblemSvg } from "./OrkhonVectorGlyphs";
import { SectionId } from "./types";

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: SectionId) => void;
  onNavigateToPeriod: (periodId: string) => void;
}

const MODULES = [
  {
    id: "early-states" as SectionId,
    n: "01",
    icon: Crown,
    tr: "Hunlar ve devletler",
    en: "Xiongnu & states",
    dt: "MÖ 209 Mete Han referansından Göktürk, Uygur, Karahanlı, Selçuklu, Altın Orda ve Osmanlı devletlerine.",
    de: "From Modu Chanyu (c. 209 BCE) through Göktürk, Uyghur, Karakhanid, Seljuk, Golden Horde, and Ottoman eras.",
    meta: (l: Locale) => `${HISTORICAL_STATES.length} ${l === "tr" ? "tarihsel devlet" : "historical states"}`,
  },
  {
    id: "timeline" as SectionId,
    n: "02",
    icon: Clock3,
    tr: "Zamanın izini sür",
    en: "Trace the timeline",
    dt: "Proto-Türkçe rekonstrüksiyonundan Orhun'a, Tanzimat'tan 2026 çağdaş Türkçesine uzanan kronolojik katmanlar.",
    de: "Chronological layers from Proto-Turkic and Orkhon through Tanzimat and 2026 contemporary Turkish.",
    meta: (l: Locale) => `${HISTORICAL_PERIODS.length} ${l === "tr" ? "tarihsel dönem" : "historical periods"}`,
  },
  {
    id: "tree" as SectionId,
    n: "03",
    icon: GitBranch,
    tr: "Dillerin akrabalığını gör",
    en: "Explore language relations",
    dt: "6 ana kol, 38 Türk dili, karşılaştırmalı söz varlığı, ses değişimleri ve sınıflandırma tartışmaları.",
    de: "6 major branches, 38 Turkic languages, comparative lexicon, sound shifts, and classification debates.",
    meta: (l: Locale) => `38 ${l === "tr" ? "dil · 6 ana kol" : "languages · 6 branches"}`,
  },
  {
    id: "alphabets" as SectionId,
    n: "04",
    icon: Languages,
    tr: "Yazı ve yazıtları keşfet",
    en: "Discover scripts & epigraphy",
    dt: "10 yazı sistemi, alfabe dönüşüm hatları ve 7 temel Eski Türkçe yazıtın dört katmanlı epigrafik çözümü.",
    de: "10 writing systems, script lineage transformations, and 4-layer epigraphic analysis of 7 major inscriptions.",
    meta: (l: Locale) => `${ALPHABET_SYSTEMS.length} ${l === "tr" ? "yazı · 7 yazıt" : "scripts · 7 stelae"}`,
  },
  {
    id: "atlas" as SectionId,
    n: "05",
    icon: MapPinned,
    tr: "Coğrafyayla ilişkilendir",
    en: "Connect language and place",
    dt: "İç Asya'dan Orhun'a, Tarım Havzası'ndan Anadolu ve Balkanlar'a tarihsel ve güncel dil coğrafyası.",
    de: "Historical and modern Turkic geography from Inner Asia and Orkhon to Anatolia and the Balkans.",
    meta: (l: Locale) => `${ATLAS_REGIONS.length} ${l === "tr" ? "coğrafi bölge" : "geographic regions"}`,
  },
  {
    id: "literature" as SectionId,
    n: "06",
    icon: Feather,
    tr: "Edebiyat tarihini izle",
    en: "Trace literary history",
    dt: "Sözlü destan ve sav-sagu-koşuk geleneği, 8 yazılı edebiyat dönemi ve 15 temel başyapıt incelemesi.",
    de: "Oral epic traditions, 8 written literary periods, and 15 foundational Turkic masterworks.",
    meta: (l: Locale) => `${LITERATURE_PERIODS.length} ${l === "tr" ? "dönem · 15 eser" : "periods · 15 works"}`,
  },
  {
    id: "artifacts" as SectionId,
    n: "07",
    icon: ScrollText,
    tr: "Birincil eserlerle karşılaş",
    en: "Meet the primary artifacts",
    dt: "Yazıtları, Turfan hukuk ve tıp belgelerini, el yazmalarını ve alfabe belgelerini özgün pasajlarıyla incele.",
    de: "Examine inscriptions, Turfan legal/medical deeds, manuscripts, and reform milestones.",
    meta: (l: Locale) => `${HISTORICAL_ARTIFACTS.length} ${l === "tr" ? "eser kaydı" : "artifact records"}`,
  },
  {
    id: "sources" as SectionId,
    n: "08",
    icon: BookOpen,
    tr: "Kaynakları ve yöntemi doğrula",
    en: "Verify sources & method",
    dt: "Tüm tarihsel ve dilbilimsel iddiaların dayandığı akademik yayınlar, UNESCO kayıtları ve bilimsel güven ölçeği.",
    de: "Peer-reviewed scholarship, UNESCO records, and the epistemic confidence scale behind every entry.",
    meta: (l: Locale) => `${ACADEMIC_SOURCES.length} ${l === "tr" ? "akademik kaynak" : "academic sources"}`,
  },
];

export function OverviewSection({
  locale,
  onNavigate,
  onNavigateToPeriod,
}: OverviewSectionProps) {
  const tr = locale === "tr";
  const copy = UI_COPY[locale];
  const totalLanguages = TURKIC_BRANCHES.reduce((s, b) => s + b.languages.length, 0);
  const stats = [
    [HISTORICAL_PERIODS.length, tr ? "Tarihsel dönem" : "Periods"],
    [totalLanguages, tr ? "Türk dili kaydı" : "Languages"],
    [ALPHABET_SYSTEMS.length, tr ? "Yazı sistemi" : "Scripts"],
    [ACADEMIC_SOURCES.length, tr ? "Akademik kaynak" : "Sources"],
  ] as const;

  return (
    <div className="ti-landing -mx-4 -mt-8 sm:-mx-6 lg:-mx-8">
      <section className="relative isolate overflow-hidden bg-[#07131d] text-[#f4f0e7]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-20 h-[38rem] w-[38rem] rounded-full border border-[#c9a66b]/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-[-3rem] top-16 h-[29rem] w-[29rem] rounded-full border border-dashed border-[#c9a66b]/25"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-20 top-36 h-[17rem] w-[17rem] rounded-full border border-[#c9a66b]/30"
        />
        <div className="relative mx-auto grid min-h-[660px] max-w-7xl items-center gap-8 px-6 pb-24 pt-16 sm:px-10 lg:min-h-[720px] lg:grid-cols-[1.1fr_.9fr] lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 border border-[#c9a66b]/35 bg-[#c9a66b]/[.08] px-4 py-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#d9bd8d] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d9bd8d]" />
              {tr
                ? "Proto-Türkçeden 2026'ya · Dijital Araştırma Arşivi"
                : "Proto-Turkic to 2026 · Digital Research Archive"}
            </div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[.35em] text-[#91a2a7]">
              {tr
                ? "Bilimsel doğruluk ve kaynak güvencesiyle dil tarihi"
                : "Linguistic history grounded in primary evidence"}
            </p>
            <h1 className="font-serif text-[clamp(3.25rem,8vw,7.4rem)] font-medium leading-[.91] tracking-[-.055em] text-[#f4f0e7]">
              {tr ? (
                <>
                  TÜRKÇENİN
                  <br />
                  <span className="text-[#d9bd8d]">İZİNDE.</span>
                </>
              ) : (
                <>
                  TRACING
                  <br />
                  <span className="text-[#d9bd8d]">TURKIC.</span>
                </>
              )}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#c1c9c7] sm:text-lg">
              {tr
                ? "Proto-Türkçe kuramsal rekonstrüksiyonundan MÖ 209 Mete Han dönemine, Orhun Yazıtları ve İpek Yolu yazmalarından 2026 yılında 38 Türk diline uzanan kaynaklandırılmış akademik araştırma platformu."
                : "A source-verified scholarly archive tracing Turkic languages from Proto-Turkic and c. 209 BCE through the Orkhon inscriptions, Silk Road manuscripts, and 38 Turkic languages in 2026."}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate("timeline")}
                className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#c9a66b] px-7 text-sm font-semibold text-[#101a20] transition hover:bg-[#dfc18c]"
              >
                {tr ? "Kronolojiyi keşfet" : "Explore timeline"}
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("tree")}
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/20 px-7 text-sm font-medium text-[#f4f0e7] transition hover:border-[#c9a66b]/70 hover:bg-white/5"
              >
                {tr ? "38 Türk dilini incele" : "Explore 38 Turkic languages"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[.2em] text-[#93a1a2]">
              {(tr
                ? ["Tarih", "Dilbilim", "Epigrafi", "Coğrafya", "Edebiyat"]
                : ["History", "Linguistics", "Epigraphy", "Geography", "Literature"]
              ).map((x, i) => (
                <React.Fragment key={x}>
                  {i > 0 && <span className="text-[#c9a66b]">/</span>}
                  <span>{x}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center">
            <div className="absolute inset-[5%] rounded-full border border-[#c9a66b]/25" />
            <div className="absolute inset-[16%] rounded-full border border-dashed border-[#c9a66b]/25" />
            <div className="absolute inset-[29%] rounded-full border border-[#c9a66b]/30" />
            <div className="relative z-10 flex h-[48%] w-[48%] items-center justify-center border border-[#c9a66b]/50 bg-[#0c202b]/90 shadow-[0_0_90px_rgba(201,166,107,.12)]">
              <div className="text-center">
                <OrkhonEmblemSvg className="mx-auto h-16 w-16 text-[#d9bd8d] sm:h-20 sm:w-20" />
                <div className="mt-3 text-[9px] uppercase tracking-[.32em] text-[#9eaaa7]">
                  {tr ? "İzler silinmez" : "Traces remain"}
                </div>
              </div>
            </div>
            <span className="absolute left-[3%] top-[27%] text-[10px] uppercase tracking-[.22em] text-[#d9bd8d]">
              {tr ? "Kökler" : "Roots"}
            </span>
            <span className="absolute right-0 top-[48%] text-[10px] uppercase tracking-[.22em] text-[#d9bd8d]">
              {tr ? "Dönüşüm" : "Change"}
            </span>
            <span className="absolute bottom-[16%] left-[17%] text-[10px] uppercase tracking-[.22em] text-[#d9bd8d]">
              {tr ? "Hafıza" : "Memory"}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("timeline")}
          className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[.28em] text-[#b7c0bd]"
        >
          {tr ? "Kronolojiye geç" : "Scroll to explore"}
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c9a66b]/40 bg-[#07131d] text-[#d9bd8d]">
            <ArrowDown className="h-4 w-4" />
          </span>
        </button>
      </section>

      <section className="bg-[#f2eee5] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.28em] text-[#9a7544]">
              {tr ? "Projenin odağı" : "The project"}
            </p>
            <h2 className="max-w-lg font-serif text-4xl font-medium leading-tight tracking-[-.035em] text-[#12232c] sm:text-5xl">
              {tr ? "Geçmişten 2026'ya uzanan ortak izler." : "Shared traces from antiquity to 2026."}
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-base leading-8 text-[#536168] sm:text-lg">
              {tr
                ? "Bir dil yalnızca kelimelerden ibaret değildir. Tarihsel ayrışmaların, göçlerin, değişen alfabelerin ve kuşaklar boyunca aktarılan yazılı-sözlü mirasın izlerini taşır. Bu araştırma arşivi, Türkçenin ve Türk dillerinin gelişimini kanıt düzeyleriyle birlikte nesnel bir çerçevede sunar."
                : "A language carries traces of migration, encounter, changing scripts, and written and oral heritage across millennia. This archive traces Turkic history transparently with explicit evidence levels."}
            </p>
            <div className="mt-9 grid grid-cols-2 gap-5 border-t border-[#d8d0c1] pt-7 sm:grid-cols-4">
              {stats.map(([v, l]) => (
                <div key={l}>
                  <div className="font-serif text-3xl text-[#9a7544]">
                    {String(v).padStart(2, "0")}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-[.16em] text-[#66747a]">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07131d] px-6 py-24 text-[#f4f0e7] sm:px-10 lg:px-12 lg:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-48 top-20 h-[34rem] w-[34rem] rounded-full border border-[#c9a66b]/10"
        />
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[.28em] text-[#d9bd8d]">
                {tr ? "Zamanda bir yolculuk" : "A journey through time"}
              </p>
              <h2 className="max-w-xl font-serif text-4xl font-medium leading-[1.08] tracking-[-.04em] sm:text-5xl lg:text-6xl">
                {tr
                  ? "Yazıdan önce başlayan, 2026'da da süren bir hikâye."
                  : "A story that began before writing and continues in 2026."}
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#b9c4c2]">
                {tr
                  ? "Her durak bir dönemi, yazı geleneklerini, kanıt türünü ve değişen dil ilişkilerini açığa çıkarır. Dönemleri seçerek ayrıntılı tarih çizelgesine geç."
                  : "Each stop reveals a period, its scripts, evidence type, and shifting linguistic ties. Select any period to inspect its full record."}
              </p>
              <div className="mt-8 inline-flex items-center gap-3 border border-[#c9a66b]/35 px-4 py-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#d9bd8d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d9bd8d]" />
                {HISTORICAL_PERIODS.length} {tr ? "tarihsel katman" : "historical layers"}
              </div>
            </div>
            <div className="relative">
              <div
                aria-hidden
                className="absolute bottom-8 left-[17px] top-8 w-px bg-gradient-to-b from-[#c9a66b]/0 via-[#c9a66b]/60 to-[#c9a66b]/0 sm:left-[21px]"
              />
              <div className="space-y-5 sm:space-y-7">
                {HISTORICAL_PERIODS.map((period) => (
                  <article
                    key={period.id}
                    className="ti-scroll-reveal relative grid grid-cols-[36px_minmax(0,1fr)] gap-3 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-5"
                  >
                    <div className="relative flex justify-center pt-7">
                      <span
                        className={`relative z-10 h-3 w-3 rounded-full border-2 ${
                          period.status === "reconstructed"
                            ? "border-[#d9bd8d] bg-[#07131d]"
                            : "border-[#d9bd8d] bg-[#c9a66b]"
                        } shadow-[0_0_0_6px_rgba(201,166,107,.08)]`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateToPeriod(period.id)}
                      className="group border border-white/10 bg-white/[.035] p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#c9a66b]/55 hover:bg-white/[.07] sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] tracking-wide text-[#d9bd8d]">
                          {period.dateLabel[locale]}
                        </span>
                        <span className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#91a2a7]">
                          {period.status === "reconstructed"
                            ? tr
                              ? "Kuramsal / Tartışmalı"
                              : "Reconstructed / Debated"
                            : tr
                            ? "Yazılı kaynaklarla belgeli"
                            : "Documented"}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-medium leading-tight text-[#f4f0e7] transition group-hover:text-[#e5c993] sm:text-3xl">
                        {period.title[locale]}
                      </h3>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[.12em] text-[#9aabb0]">
                        {period.subtitle[locale]}
                      </p>
                      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#c1c9c7]">
                        {period.summary[locale]}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="text-xs text-[#d9bd8d]">{period.keyWorks[0]}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#d9bd8d] transition group-hover:translate-x-1">
                          {tr ? "Dönemi incele ↗" : "Explore period ↗"}
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e8e3d8] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-[#9a7544]">
                {tr ? "Araştırma modülleri" : "Explore"}
              </p>
              <h2 className="font-serif text-4xl font-medium tracking-[-.035em] text-[#12232c] sm:text-5xl">
                {tr ? "Tek platform. Sekiz araştırma yolu." : "One archive. Eight ways to explore."}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#637078]">
              {tr
                ? "Her modül, aynı büyük dil ve kültür tarihinin farklı bir bilimsel katmanını açar."
                : "Each module opens a distinct scholarly layer of Turkic linguistic and cultural history."}
            </p>
          </div>
          <div className="grid gap-px overflow-hidden border border-[#d1c8b8] bg-[#d1c8b8] md:grid-cols-2 xl:grid-cols-4">
            {MODULES.map(({ id, n, icon: Icon, tr: tt, en, dt, de, meta }) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="group flex min-h-[250px] flex-col bg-[#f2eee5] p-7 text-left transition hover:bg-[#10232d]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[.2em] text-[#9a7544] group-hover:text-[#d9bd8d]">
                    {n}
                  </span>
                  <Icon className="h-5 w-5 text-[#9a7544] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d9bd8d]" />
                </div>
                <div className="mt-8 font-serif text-2xl text-[#12232c] group-hover:text-[#f4f0e7]">
                  {tr ? tt : en}
                </div>
                <p className="mt-3 text-sm leading-6 text-[#69757a] group-hover:text-[#c1c9c7]">
                  {tr ? dt : de}
                </p>
                <div className="mt-auto flex items-center justify-between pt-7">
                  <span className="text-[9px] font-bold uppercase tracking-[.17em] text-[#9a7544] group-hover:text-[#d9bd8d]">
                    {meta(locale)}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9a7544] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d9bd8d]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#10232d] px-6 py-20 text-[#f4f0e7] sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] text-[#d9bd8d]">
              <ShieldCheck className="h-4 w-4" />
              {tr ? "Bilimsel yaklaşım" : "Scholarly approach"}
            </div>
            <h2 className="max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
              {tr
                ? "Merakla keşfet. Akademik kaynaklarla doğrula."
                : "Explore with curiosity. Verify with academic sources."}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#bdc7c5]">
              {tr
                ? "İçerikler; dil, lehçe, yazı sistemi ve alfabe ayrımını gözetir. Kuramsal yeniden yapılandırmalar, tartışmalı dilsel tezler ve yazılı belgelerle kanıtlanmış bulgular açıkça birbirinden ayrılır."
                : "Content strictly separates languages, dialects, and scripts, distinguishing theoretical reconstructions and debated hypotheses from primary written records."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("sources")}
            className="inline-flex min-h-14 items-center justify-center gap-4 border border-[#c9a66b]/60 px-7 text-sm font-semibold text-[#e4cc9f] transition hover:bg-[#c9a66b] hover:text-[#10232d]"
          >
            {tr ? "Kaynakçayı ve metodolojiyi incele" : "View bibliography & method"}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <div className="bg-[#07131d] px-6 py-6 text-center text-[10px] uppercase tracking-[.2em] text-[#819094] sm:px-10">
        {copy.brandTitle}
        <span className="mx-2 text-[#c9a66b]">·</span>
        {copy.brandSubtitle}
      </div>
    </div>
  );
}