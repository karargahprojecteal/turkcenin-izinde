"use client";

import React, { useMemo, useState } from "react";
import { Feather, BookOpen, ScrollText, Sparkles, Mic2 } from "lucide-react";
import { Locale } from "@/data/i18n";
import {
  ORAL_TRADITION_PILLARS,
  LITERATURE_PERIODS,
  LITERARY_MASTERWORKS,
} from "@/data/literature";
import { ACADEMIC_SOURCES } from "@/data/bibliography";

interface LiteratureSectionProps {
  locale: Locale;
  onNavigateToSource: (sourceId: string) => void;
}

export function LiteratureSection({
  locale,
  onNavigateToSource,
}: LiteratureSectionProps) {
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(
    LITERATURE_PERIODS[0].id
  );
  const [workFilter, setWorkFilter] = useState<string>("all");

  const activePeriod =
    LITERATURE_PERIODS.find((p) => p.id === selectedPeriodId) ||
    LITERATURE_PERIODS[0];

  const periodCategories = useMemo(
    () => Array.from(new Set(LITERARY_MASTERWORKS.map((w) => w.period[locale]))),
    [locale]
  );

  const filteredMasterworks = useMemo(() => {
    if (workFilter === "all") return LITERARY_MASTERWORKS;
    return LITERARY_MASTERWORKS.filter((w) => w.period[locale] === workFilter);
  }, [workFilter, locale]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#e2dacb] pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[#b45309]">
          {locale === "tr"
            ? "Sözlü Edebiyat · 8 Yazılı Edebî Dönem · 15 Başyapıt"
            : "Oral Tradition · 8 Written Literary Periods · 15 Masterworks"}
        </span>
        <h2 className="mt-1 font-serif text-3xl font-bold text-[#0f172a]">
          {locale === "tr"
            ? "Türk Edebiyatı Tarih Atlası & Temel Eserler"
            : "Atlas of Turkic Literature & Masterworks"}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[#0f172a]/75">
          {locale === "tr"
            ? "Sözlü destan, sav, sagu, koşuk ve halk anlatısı geleneği yazılı edebiyattan ayrı bir katman olarak ele alınır; ardından Göktürk döneminden 2026 çağdaş Türk dünyasına 8 edebî dönem ve 15 temel eser incelenir."
            : "Oral epics, proverbs, elegies, and folk narratives are presented distinctly from written literature, followed by 8 written literary eras and 15 masterworks up to 2026."}
        </p>
      </div>

      {/* Dedicated Oral Literature Section (Separate from Written Literature) */}
      <section className="rounded-2xl border border-[#b45309]/25 bg-[#f1ede4]/70 p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b45309]">
              <Mic2 className="h-4 w-4" />
              <span>
                {locale === "tr"
                  ? "Bölüm I · Sözlü Edebiyat ve Halk Anlatısı Geleneği"
                  : "Part I · Oral Literature & Folk Narrative Tradition"}
              </span>
            </div>
            <h3 className="mt-1 font-serif text-xl font-bold text-[#0f172a]">
              {locale === "tr"
                ? "Destanlar, Atasözleri (Sav), Ağıtlar (Sagu), Koşuklar ve Ozan Geleneği"
                : "Epics, Proverbs (Sav), Elegies (Sagu), Lyric Songs & the Ozan Tradition"}
            </h3>
          </div>
          <span className="rounded-full border border-[#b45309]/30 bg-white px-3 py-1 text-[11px] font-semibold text-[#b45309]">
            {locale === "tr" ? "Yazılı Edebiyattan Ayrı Katman" : "Distinct from Written Canon"}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ORAL_TRADITION_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-xl border border-[#e2dacb] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0e7490]">
                <Sparkles className="h-3.5 w-3.5 text-[#b45309]" />
                <span>{pillar.category[locale]}</span>
              </div>
              <h4 className="mt-1.5 font-serif text-lg font-bold text-[#0f172a]">
                {pillar.term[locale]}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#0f172a]/85">
                {pillar.desc[locale]}
              </p>
              <div className="mt-3 rounded-lg bg-[#f8f6f1] px-3 py-2 font-mono text-[11px] text-[#0e7490]">
                {pillar.examples}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Written Literary Periods Explorer */}
      <section className="space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0e7490]">
            <Feather className="h-4 w-4" />
            <span>
              {locale === "tr"
                ? `Bölüm II · Yazılı Edebiyat Tarihi (${LITERATURE_PERIODS.length} Dönem)`
                : `Part II · Written Literary History (${LITERATURE_PERIODS.length} Periods)`}
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            {LITERATURE_PERIODS.map((p) => {
              const active = p.id === activePeriod.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPeriodId(p.id)}
                  className={`focus-museum w-full rounded-xl border p-3.5 text-left transition-all ${
                    active
                      ? "border-[#0e7490] bg-[#0f172a] text-white shadow-md"
                      : "border-[#e2dacb] bg-white text-[#0f172a] hover:border-[#0e7490]/50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] opacity-80">
                    <span>{String(p.order).padStart(2, "0")}</span>
                    <span>{p.era}</span>
                  </div>
                  <div className="mt-1 font-serif text-base font-bold">
                    {p.name[locale]}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0e7490]">
              <Feather className="h-4 w-4 text-[#b45309]" />
              <span>{activePeriod.era}</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#0f172a]">
              {activePeriod.name[locale]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0f172a]/85">
              {activePeriod.summary[locale]}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#f8f6f1] p-4">
                <div className="text-[11px] font-bold uppercase text-[#b45309]">
                  {locale === "tr" ? "Tarihsel Arka Plan" : "Historical Background"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0f172a]/85">
                  {activePeriod.historicalBackground[locale]}
                </p>
              </div>
              <div className="rounded-xl bg-[#f8f6f1] p-4">
                <div className="text-[11px] font-bold uppercase text-[#0e7490]">
                  {locale === "tr" ? "Dil Özellikleri" : "Linguistic Features"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0f172a]/85">
                  {activePeriod.linguisticFeatures[locale]}
                </p>
              </div>
              <div className="rounded-xl bg-[#f8f6f1] p-4">
                <div className="text-[11px] font-bold uppercase text-[#b45309]">
                  {locale === "tr" ? "Dil & Yazı · Edebî Türler" : "Script & Literary Genres"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0f172a]/85">
                  <strong>{activePeriod.languageAndScript[locale]}</strong> — {activePeriod.keyGenres[locale]}
                </p>
              </div>
              <div className="rounded-xl bg-[#f8f6f1] p-4">
                <div className="text-[11px] font-bold uppercase text-[#0e7490]">
                  {locale === "tr" ? "Kültürel Etkiler & Sonraki Dönemlere Mirası" : "Cultural Influences & Legacy"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0f172a]/85">
                  {activePeriod.culturalInfluences[locale]} {activePeriod.laterImpact[locale]}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs font-bold uppercase text-[#0f172a]/70">
                {locale === "tr" ? "Önemli Yazarlar & Temel Eserler" : "Major Authors & Works"}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {activePeriod.majorAuthorsAndWorks.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#e2dacb] bg-[#f8f6f1] px-3 py-1 text-xs font-semibold text-[#0f172a]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#e2dacb] pt-4">
              <BookOpen className="h-3.5 w-3.5 text-[#b45309]" />
              {activePeriod.sourceIds.map((srcId) => {
                const src = ACADEMIC_SOURCES.find((s) => s.id === srcId);
                if (!src) return null;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => onNavigateToSource(src.id)}
                    className="focus-museum rounded-lg border border-[#e2dacb] bg-[#f8f6f1] px-2.5 py-1 text-[11px] font-medium text-[#0f172a] hover:border-[#0e7490] hover:text-[#0e7490]"
                  >
                    {src.authorOrInstitution}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Literary Masterworks Encyclopedia Grid */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-[#b45309]" />
            <h3 className="font-serif text-xl font-bold text-[#0f172a]">
              {locale === "tr"
                ? `Temel Eserler ve Yazarlar Ansiklopedisi (${LITERARY_MASTERWORKS.length} Eser)`
                : `Encyclopedia of Literary Masterworks (${LITERARY_MASTERWORKS.length} Works)`}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setWorkFilter("all")}
              className={`focus-museum rounded-lg px-2.5 py-1 text-xs font-semibold ${
                workFilter === "all"
                  ? "bg-[#0f172a] text-white"
                  : "border border-[#e2dacb] bg-white text-[#0f172a]/80 hover:border-[#0e7490]"
              }`}
            >
              {locale === "tr" ? "Tümü" : "All"} ({LITERARY_MASTERWORKS.length})
            </button>
            {periodCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`focus-museum rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  workFilter === cat
                    ? "bg-[#0f172a] text-white"
                    : "border border-[#e2dacb] bg-white text-[#0f172a]/80 hover:border-[#0e7490]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMasterworks.map((work) => (
            <div
              key={work.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e2dacb] bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#0e7490]">
                  <span>{work.period[locale]}</span>
                  <span>{work.date}</span>
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-bold text-[#0f172a]">
                  {work.title}
                </h4>
                <div className="text-xs font-semibold text-[#b45309]">
                  {work.author}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/80">
                  {work.significance[locale]}
                </p>
              </div>
              <div className="mt-4 space-y-1.5 border-t border-[#e2dacb] pt-3 text-[11px] text-[#0f172a]/70">
                <div>
                  <strong>{locale === "tr" ? "Dil:" : "Language:"}</strong> {work.language[locale]}
                </div>
                <div>
                  <strong>{locale === "tr" ? "Yazı/Nüsha:" : "Script/MSS:"}</strong> {work.manuscriptInfo[locale]}
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {work.sourceIds.map((srcId) => {
                    const src = ACADEMIC_SOURCES.find((s) => s.id === srcId);
                    if (!src) return null;
                    return (
                      <button
                        key={src.id}
                        type="button"
                        onClick={() => onNavigateToSource(src.id)}
                        className="focus-museum rounded border border-[#e2dacb] bg-[#f8f6f1] px-2 py-0.5 text-[10px] font-medium text-[#0e7490] hover:border-[#0e7490]"
                      >
                        {src.authorOrInstitution}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
