import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");

function readFile(name) {
  return fs.readFileSync(path.join(dataDir, name), "utf8");
}

function extractIds(content, key = "id") {
  const re = new RegExp(`\\b${key}:\\s*"([^"]+)"`, "g");
  const ids = [];
  let m;
  while ((m = re.exec(content))) ids.push(m[1]);
  return ids;
}

function extractArrayFieldRefs(content, fieldName) {
  const re = new RegExp(`${fieldName}:\\s*\\[([^\\]]*)\\]`, "g");
  const refs = [];
  let m;
  while ((m = re.exec(content))) {
    const inner = m[1];
    const strRe = /"([^"]+)"/g;
    let s;
    while ((s = strRe.exec(inner))) refs.push(s[1]);
  }
  return refs;
}

function extractSingleFieldRefs(content, fieldName) {
  const re = new RegExp(`\\b${fieldName}:\\s*"([^"]+)"`, "g");
  const refs = [];
  let m;
  while ((m = re.exec(content))) refs.push(m[1]);
  return refs;
}

const bibContent = readFile("bibliography.ts");
const periodsContent = readFile("periods.ts");
const statesContent = readFile("earlyHistoryStates.ts");
const alphabetsContent = readFile("alphabets.ts");
const inscriptionsContent = readFile("inscriptions.ts");
const langFamilyContent = readFile("languageFamily.ts");
const langMetaContent = readFile("languageMetadata.ts");
const lexiconContent = readFile("comparativeLexicon.ts");
const litContent = readFile("literature.ts");
const artifactsContent = readFile("artifacts.ts");
const atlasContent = readFile("atlasLocations.ts");

const sourceIds = new Set(extractIds(bibContent));
// Only extract top-level AlphabetSystem ids (not SCRIPT_TRANSFORMATIONS ids)
const alphabetSection = alphabetsContent.slice(alphabetsContent.indexOf("export const ALPHABET_SYSTEMS"));
const scriptIds = new Set(extractIds(alphabetSection));
const periodSection = periodsContent.slice(periodsContent.indexOf("export const HISTORICAL_PERIODS"));
const periodIds = new Set(extractIds(periodSection));

// Extract branch ids vs language ids from languageFamily.ts
const branchIds = new Set(["oghur", "oghuz", "kipchak", "karluk", "siberian", "arghu"]);
const allLangFamilyIds = extractIds(langFamilyContent);
const languageIds = allLangFamilyIds.filter((id) => !branchIds.has(id));

// Extract metadata keys from LANGUAGE_METADATA
const metaBlock = langMetaContent.slice(langMetaContent.indexOf("export const LANGUAGE_METADATA"));
const metaKeyRe = /^\s*(?:"([a-z0-9-]+)"|([a-z0-9-]+)):\s*\{/gm;
const metaKeys = new Set();
let mk;
while ((mk = metaKeyRe.exec(metaBlock))) {
  const key = mk[1] || mk[2];
  if (!["subgroup", "standardization", "historicalDevelopment", "relations"].includes(key)) {
    metaKeys.add(key);
  }
}

const errors = [];

// 1. Verify all sourceIds across all data files
const filesToCheckSources = [
  ["periods.ts", periodsContent],
  ["earlyHistoryStates.ts", statesContent],
  ["alphabets.ts", alphabetsContent],
  ["inscriptions.ts", inscriptionsContent],
  ["languageFamily.ts", langFamilyContent],
  ["languageMetadata.ts", langMetaContent],
  ["literature.ts", litContent],
  ["artifacts.ts", artifactsContent],
  ["atlasLocations.ts", atlasContent],
];

for (const [fname, content] of filesToCheckSources) {
  for (const ref of extractArrayFieldRefs(content, "sourceIds")) {
    if (!sourceIds.has(ref)) {
      errors.push(`Broken sourceId "${ref}" in ${fname}`);
    }
  }
}
for (const ref of extractSingleFieldRefs(lexiconContent, "sourceId")) {
  if (!sourceIds.has(ref)) {
    errors.push(`Broken sourceId "${ref}" in comparativeLexicon.ts`);
  }
}

// 2. Verify all script references
for (const ref of extractArrayFieldRefs(periodSection, "scripts")) {
  if (!scriptIds.has(ref)) errors.push(`Broken scriptId "${ref}" in periods.ts`);
}
for (const ref of extractSingleFieldRefs(artifactsContent, "scriptId")) {
  if (!scriptIds.has(ref)) errors.push(`Broken scriptId "${ref}" in artifacts.ts`);
}

// 3. Verify all period references
for (const ref of extractSingleFieldRefs(artifactsContent, "periodId")) {
  if (!periodIds.has(ref)) errors.push(`Broken periodId "${ref}" in artifacts.ts`);
}
for (const ref of extractSingleFieldRefs(atlasContent, "linkedPeriodId")) {
  if (!periodIds.has(ref)) errors.push(`Broken linkedPeriodId "${ref}" in atlasLocations.ts`);
}

// 4. Verify all branch references in atlasLocations.ts
for (const ref of extractSingleFieldRefs(atlasContent, "linkedBranchId")) {
  if (!branchIds.has(ref)) errors.push(`Broken linkedBranchId "${ref}" in atlasLocations.ts`);
}

// 5. Verify every language in languageFamily.ts has metadata
for (const lid of languageIds) {
  if (!metaKeys.has(lid)) {
    errors.push(`Missing LANGUAGE_METADATA entry for language "${lid}"`);
  }
}

// 6. Verify ZERO Wikipedia URLs in bibliography.ts
if (/wikipedia\.org/i.test(bibContent)) {
  errors.push("Wikipedia URL found in bibliography.ts!");
}

// 7. Verify required 7 comparative words exist
const lexiconIds = new Set(extractIds(lexiconContent.slice(lexiconContent.indexOf("export const COMPARATIVE_LEXICON"))));
for (const reqWord of ["water", "horse", "hand", "sky", "stone", "mother", "father"]) {
  if (!lexiconIds.has(reqWord)) {
    errors.push(`Missing required comparative word "${reqWord}"`);
  }
}

const stats = {
  academicSources: sourceIds.size,
  historicalPeriods: periodIds.size,
  historicalStates: extractIds(statesContent).length,
  turkicBranches: branchIds.size,
  turkicLanguages: languageIds.length,
  languageMetadataEntries: metaKeys.size,
  alphabetSystems: scriptIds.size,
  runicInscriptions: extractIds(inscriptionsContent).length,
  atlasRegions: extractIds(atlasContent).length,
  literaturePeriods: extractIds(
    litContent.slice(
      litContent.indexOf("export const LITERATURE_PERIODS"),
      litContent.indexOf("export const LITERARY_MASTERWORKS")
    )
  ).length,
  literaryMasterworks: extractIds(
    litContent.slice(litContent.indexOf("export const LITERARY_MASTERWORKS"))
  ).length,
  historicalArtifacts: extractIds(artifactsContent).length,
  comparativeWords: lexiconIds.size,
};

console.log("=== TÜRKÇENİN İZİNDE — DATA INTEGRITY REPORT ===");
console.log(JSON.stringify(stats, null, 2));

if (errors.length > 0) {
  console.error("\nFAILED with errors:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log("\nALL INTEGRITY CHECKS PASSED (0 broken references, 0 Wikipedia citations).");
