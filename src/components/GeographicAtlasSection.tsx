"use client";

import React, { useMemo, useState } from "react";
import { MapPin, Layers, ArrowRight, Clock, GitBranch, BookOpen, AlertTriangle } from "lucide-react";
import { Locale, UI_COPY } from "@/data/i18n";
import { ATLAS_REGIONS, type AtlasRegionRecord } from "@/data/atlasLocations";
import { ACADEMIC_SOURCES } from "@/data/bibliography";

interface GeographicAtlasSectionProps {
  locale: Locale;
  onNavigateToPeriod: (periodId: string) => void;
  onNavigateToBranch: (branchId: string) => void;
  onNavigateToSource: (sourceId: string) => void;
}

type MapLayer = "all" | "historical" | "modern";

function projectCoords(lat: number, lng: number) {
  const minLng = 18;
  const maxLng = 136;
  const minLat = 26;
  const maxLat = 66;
  const x = ((lng - minLng) / (maxLng - minLng)) * 900 + 50;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 410 + 45;
  return { x, y };
}

export function GeographicAtlasSection({
  locale,
  onNavigateToPeriod,
  onNavigateToBranch,
  onNavigateToSource,
}: GeographicAtlasSectionProps) {
  const copy = UI_COPY[locale];
  const [layer, setLayer] = useState<MapLayer>("all");
  const [selectedId, setSelectedId] = useState<string>("orkhon-valley");

  const visibleRegions = useMemo(() => {
    if (layer === "all") return ATLAS_REGIONS;
    if (layer === "historical") {
      return ATLAS_REGIONS.filter(
        (r) => r.layerKind === "historical" || r.layerKind === "both"
      );
    }
    return ATLAS_REGIONS.filter(
      (r) => r.layerKind === "modern" || r.layerKind === "both"
    );
  }, [layer]);

  const activeRegion: AtlasRegionRecord = useMemo(() => {
    return (
      visibleRegions.find((r) => r.id === selectedId) ||
      visibleRegions[0] ||
      ATLAS_REGIONS[0]
    );
  }, [visibleRegions, selectedId]);

  // Historical migration & literary corridor trajectory
  const corridorIds = [
    "inner-asia",
    "orkhon-valley",
    "east-turkestan",
    "transoxiana",
    "khwarazm",
    "azerbaijan-iran",
    "anatolia",
    "balkans",
  ];
  const corridorPath = corridorIds
    .map((id) => ATLAS_REGIONS.find((r) => r.id === id))
    .filter((r): r is AtlasRegionRecord => Boolean(r))
    .map((r) => {
      const { x, y } = projectCoords(r.lat, r.lng);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="space-y-6">
      {/* Header & Layer Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#e2dacb] pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0f172a] sm:text-3xl">
            {copy.nav.atlas}
          </h2>
          <p className="mt-1 text-sm text-[#0f172a]/70">
            {locale === "tr"
              ? `İç Asya, Orhun, Yenisey, Doğu Türkistan, Mâverâünnehir, Harezm, Deşt-i Kıpçak, İdil-Ural, Kafkasya, Azerbaycan, Anadolu ve Balkanlar'ı kapsayan ${ATLAS_REGIONS.length} coğrafi katman.`
              : `${ATLAS_REGIONS.length} Eurasian linguistic regions spanning Inner Asia, Orkhon, Yenisei, Tarim Basin, Transoxiana, Khwarazm, Kipchak Steppe, Volga-Ural, Caucasus, Azerbaijan, Anatolia, and the Balkans.`}
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[#e2dacb] bg-white p-1">
          <Layers className="ml-2 h-4 w-4 text-[#0e7490]" />
          {(
            [
              { id: "all", label: locale === "tr" ? `Tümü (${ATLAS_REGIONS.length})` : `All (${ATLAS_REGIONS.length})` },
              { id: "historical", label: locale === "tr" ? "Tarihsel Katman" : "Historical Layer" },
              { id: "modern", label: locale === "tr" ? "Güncel Dağılım (2026)" : "Contemporary (2026)" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLayer(item.id)}
              className={`focus-museum rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                layer === item.id
                  ? "bg-[#0f172a] text-white"
                  : "text-[#0f172a]/75 hover:bg-[#f8f6f1]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Methodological Warning: Historical vs Modern Borders */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
        <p className="leading-relaxed">
          <strong>
            {locale === "tr"
              ? "Kartografik & Metodolojik Ayrım (Tarihsel Sınır ≠ Modern Devlet Sınırı): "
              : "Cartographic Distinction (Historical Zones ≠ Modern State Borders): "}
          </strong>
          {locale === "tr"
            ? "Bu haritadaki işaretçiler modern ulus-devlet sınırlarını değil, tarihsel kültür havzalarını ve çağdaş Türk dillerinin konuşulduğu coğrafi bölgeleri gösterir. Her katmanın dönem aralığı ve modern sınır ilişkisi inceleme kartında ayrı belirtilir."
            : "Markers represent historical cultural basins and linguistic zones rather than modern nation-state borders; each region's era and boundary distinction is detailed in the inspector."}
        </p>
      </div>

      {/* Map & Inspector Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive SVG Map */}
        <div className="rounded-2xl border border-[#e2dacb] bg-[#0f172a] p-4 shadow-md lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#cbd5e1]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                {locale === "tr" ? "Tarihsel Merkez" : "Historical Core"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
                {locale === "tr" ? "Tarihsel + Güncel Süreklilik" : "Historical + Living"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rotate-45 bg-emerald-400" />
                {locale === "tr" ? "Çağdaş Dil Adası / Uç Kuşak" : "Contemporary Region"}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#94a3b8]">
              18°E – 136°E · 26°N – 66°N
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b1222]">
            <svg
              viewBox="0 0 1000 500"
              role="img"
              aria-label={
                locale === "tr"
                  ? "Avrasya Türk Dilleri Coğrafi Atlası"
                  : "Eurasian Turkic Geographic Atlas"
              }
              className="h-auto min-w-[660px] w-full"
            >
              {/* Graticule Grid */}
              {[30, 40, 50, 60].map((lat) => {
                const { y } = projectCoords(lat, 18);
                return (
                  <g key={`lat-${lat}`}>
                    <line
                      x1="50"
                      y1={y}
                      x2="950"
                      y2={y}
                      stroke="#1e293b"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text x="14" y={y + 4} fill="#64748b" fontSize="10" fontFamily="monospace">
                      {lat}°N
                    </text>
                  </g>
                );
              })}
              {[25, 45, 65, 85, 105, 125].map((lng) => {
                const { x } = projectCoords(26, lng);
                return (
                  <g key={`lng-${lng}`}>
                    <line
                      x1={x}
                      y1="45"
                      x2={x}
                      y2="455"
                      stroke="#1e293b"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y="476"
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {lng}°E
                    </text>
                  </g>
                );
              })}

              {/* Stylized Eurasian Landmass */}
              <path
                d="M 55 290 L 95 255 L 145 250 L 190 270 L 225 300 L 270 315 L 315 345 L 365 370 L 435 380 L 515 370 L 590 390 L 665 370 L 745 345 L 825 330 L 910 300 L 948 215 L 920 120 L 820 82 L 680 72 L 540 68 L 380 82 L 230 92 L 120 125 L 65 190 Z"
                fill="#17253b"
                stroke="#334155"
                strokeWidth="1.5"
              />

              {/* Inland Seas: Black Sea, Caspian, Aral, Baikal */}
              <ellipse cx="184" cy="268" rx="34" ry="15" fill="#0e7490" fillOpacity="0.35" stroke="#38bdf8" strokeOpacity="0.3" />
              <path
                d="M 278 248 Q 293 278 283 318 Q 271 323 265 288 Q 263 258 278 248 Z"
                fill="#0e7490"
                fillOpacity="0.4"
                stroke="#38bdf8"
                strokeOpacity="0.35"
              />
              <ellipse cx="366" cy="255" rx="14" ry="11" fill="#0e7490" fillOpacity="0.35" />
              <path
                d="M 702 162 Q 722 148 732 168 Q 717 182 702 162 Z"
                fill="#0e7490"
                fillOpacity="0.4"
              />

              {/* Historical Cultural-Linguistic Corridor */}
              <polyline
                points={corridorPath}
                fill="none"
                stroke="#b45309"
                strokeWidth="1.75"
                strokeDasharray="5 4"
                strokeOpacity="0.65"
              />

              {/* Region Pins */}
              {visibleRegions.map((region) => {
                const { x, y } = projectCoords(region.lat, region.lng);
                const isSelected = region.id === activeRegion.id;
                const pinColor =
                  region.layerKind === "historical"
                    ? "#fbbf24"
                    : region.layerKind === "modern"
                    ? "#34d399"
                    : "#38bdf8";

                return (
                  <g
                    key={region.id}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setSelectedId(region.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={region.name[locale]}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(region.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        r="15"
                        fill={pinColor}
                        fillOpacity="0.25"
                        stroke={pinColor}
                        strokeWidth="1.5"
                      />
                    )}
                    {region.layerKind === "modern" ? (
                      <rect
                        x="-5.5"
                        y="-5.5"
                        width="11"
                        height="11"
                        transform="rotate(45)"
                        fill={pinColor}
                        stroke="#0f172a"
                        strokeWidth="1.5"
                      />
                    ) : (
                      <circle
                        r={isSelected ? "8" : "6"}
                        fill={pinColor}
                        stroke="#0f172a"
                        strokeWidth="2"
                      />
                    )}
                    <text
                      y={region.id === "orkhon-valley" || region.id === "caucasus" ? "-11" : "18"}
                      textAnchor="middle"
                      fill={isSelected ? "#fde68a" : "#e2e8f0"}
                      fontSize="9.5"
                      fontWeight={isSelected ? "700" : "500"}
                    >
                      {region.name[locale].split("(")[0].trim().split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick Region Pills below Map */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {visibleRegions.map((r) => {
              const isSelected = r.id === activeRegion.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedId(r.id)}
                  className={`focus-museum rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    isSelected
                      ? "bg-[#fbbf24] font-bold text-[#0f172a]"
                      : "bg-white/10 text-[#cbd5e1] hover:bg-white/20"
                  }`}
                >
                  {r.name[locale].split("(")[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Geographic Inspector Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e2dacb] bg-white p-6 shadow-sm lg:col-span-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#0e7490]/15 px-3 py-1 text-xs font-bold text-[#0e7490]">
                {activeRegion.eraLabel[locale]}
              </span>
              <span className="font-mono text-xs text-[#0f172a]/60">
                {activeRegion.lat.toFixed(1)}°N, {activeRegion.lng.toFixed(1)}°E
              </span>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-[#0f172a]">
                {activeRegion.name[locale]}
              </h3>
              <div className="mt-2 flex items-start gap-2 rounded-lg bg-[#f8f6f1] p-3 text-xs text-[#0f172a]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]" />
                <span>
                  <strong>{locale === "tr" ? "Diller: " : "Languages: "}</strong>
                  {activeRegion.languages[locale]}
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#0f172a]/85">
              {activeRegion.historicalSignificance[locale]}
            </p>

            <div className="rounded-xl border border-[#b45309]/30 bg-[#b45309]/5 p-3 text-xs leading-relaxed text-[#0f172a]/85">
              <strong className="text-[#b45309]">
                {locale === "tr" ? "Sınır & Dönem Notu: " : "Boundary Note: "}
              </strong>
              {activeRegion.boundaryNote[locale]}
            </div>

            {/* Sources */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#e2dacb] pt-3">
              <BookOpen className="h-3.5 w-3.5 text-[#b45309]" />
              {activeRegion.sourceIds.map((srcId) => {
                const src = ACADEMIC_SOURCES.find((s) => s.id === srcId);
                if (!src) return null;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => onNavigateToSource(src.id)}
                    className="focus-museum rounded border border-[#e2dacb] bg-[#f8f6f1] px-2 py-0.5 text-[11px] font-medium text-[#0f172a] hover:border-[#0e7490] hover:text-[#0e7490]"
                  >
                    {src.authorOrInstitution}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-2 pt-3">
            <button
              type="button"
              onClick={() => onNavigateToPeriod(activeRegion.linkedPeriodId)}
              className="focus-museum inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0e7490]"
            >
              <Clock className="h-4 w-4" />
              <span>{locale === "tr" ? "İlgili Tarihsel Dönemi Aç" : "Open Related Period"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateToBranch(activeRegion.linkedBranchId)}
              className="focus-museum inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0e7490]/30 bg-[#0e7490]/10 px-4 py-2.5 text-xs font-bold text-[#0e7490] transition-colors hover:bg-[#0e7490] hover:text-white"
            >
              <GitBranch className="h-4 w-4" />
              <span>{locale === "tr" ? "Dil Ağacında İncele" : "Inspect in Language Tree"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
