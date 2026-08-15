#!/usr/bin/env node

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createRequire } = require("node:module");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const dataRoot = path.join(projectRoot, "data", "industries");
const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "j-value-industry-validation-"));

function collectTypeScriptFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectTypeScriptFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".ts") ? [fullPath] : [];
  });
}

function printDiagnostics(diagnostics) {
  for (const diagnostic of diagnostics) {
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n");
    if (diagnostic.file && typeof diagnostic.start === "number") {
      const position = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
      const relativePath = path.relative(projectRoot, diagnostic.file.fileName);
      console.error(`${relativePath}:${position.line + 1}:${position.character + 1} - ${message}`);
    } else {
      console.error(message);
    }
  }
}

try {
  const sourceFiles = collectTypeScriptFiles(dataRoot);
  const compilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10,
    rootDir: projectRoot,
    outDir: temporaryRoot,
    baseUrl: projectRoot,
    paths: { "@/*": ["*"] },
    strict: true,
    esModuleInterop: true,
    skipLibCheck: true,
    noEmitOnError: true,
  };

  const program = ts.createProgram(sourceFiles, compilerOptions);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length > 0) {
    printDiagnostics(diagnostics);
    process.exitCode = 1;
    return;
  }

  const emitResult = program.emit();
  if (emitResult.emitSkipped) {
    printDiagnostics(emitResult.diagnostics);
    process.exitCode = 1;
    return;
  }

  const compiledDataRoot = path.join(temporaryRoot, "data");
  const aliasPackageRoot = path.join(temporaryRoot, "node_modules", "@", "data");
  fs.mkdirSync(path.dirname(aliasPackageRoot), { recursive: true });
  fs.cpSync(compiledDataRoot, aliasPackageRoot, { recursive: true });

  const localRequire = createRequire(path.join(temporaryRoot, "validation-entry.cjs"));
  const modulePath = path.join(aliasPackageRoot, "industries", "index.js");
  const { industries, industryIndex, industryStats, industryValidation } = localRequire(modulePath);

  if (!industryValidation.valid) {
    console.error("산업 데이터 검증 실패");
    for (const error of industryValidation.errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  const expectedCoreCount = 30;
  if (industryStats.core !== expectedCoreCount) {
    console.error(`핵심 산업 수 오류: 기대 ${expectedCoreCount}, 실제 ${industryStats.core}`);
    process.exitCode = 1;
    return;
  }

  const expectedCoreSlugs = [
    "ai-data-center", "ai-semiconductors", "semiconductor-equipment", "power-grid-transformers",
    "hbm-memory", "cloud-computing", "nuclear-smr", "generative-ai-agents", "lng",
    "advanced-packaging", "obesity-drugs", "cybersecurity", "waste-management",
    "industrial-robotics-automation", "batteries-ess", "medical-devices-robotic-surgery",
    "shipbuilding-shipping", "biopharma-cdmo", "industrial-gases",
    "ai-diagnostics-digital-health", "critical-minerals-rare-earths", "payments-platforms",
    "space-satellite", "data-platforms-analytics", "logistics-warehouse-automation",
    "online-advertising", "restaurant-reservation-platforms", "golf-industry",
    "collectibles-auctions", "senior-care-health-services",
  ];
  const actualCoreSlugs = industries.filter((industry) => industry.isCore).map((industry) => industry.slug);
  const missingCoreSlugs = expectedCoreSlugs.filter((slug) => !actualCoreSlugs.includes(slug));
  if (missingCoreSlugs.length > 0) {
    console.error(`기존 핵심 산업 slug 누락: ${missingCoreSlugs.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  const requiredFeaturedSlugs = [
    "ai-data-center", "commercial-banks", "life-insurance", "solar", "semiconductors",
    "casinos-gambling", "pharmaceuticals", "auto-parts", "food-wholesale-retail", "waste-management",
  ];
  const slugSet = new Set(industries.map((industry) => industry.slug));
  const missingFeaturedSlugs = requiredFeaturedSlugs.filter((slug) => !slugSet.has(slug));
  if (missingFeaturedSlugs.length > 0) {
    console.error(`FEATURED MAP 테스트 slug 누락: ${missingFeaturedSlugs.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  const normalizeSearch = (value) => value
    .normalize("NFKC")
    .toLocaleLowerCase("ko-KR")
    .replace(/[\s·•\-–—_/\\()[\]{}.,:;!?'"`~]/g, "");
  const requiredSearches = ["은행", "보험", "REIT", "리츠", "반도체", "AI", "원전", "태양광", "카지노", "화장품", "항공", "제약"];
  const searchFailures = requiredSearches.filter((query) => {
    const normalized = normalizeSearch(query);
    return !industryIndex.some((industry) => normalizeSearch([
      industry.title, industry.englishTitle, industry.code, industry.sector, industry.category,
      industry.subcategory || "", ...industry.aliases, ...industry.searchKeywords,
    ].join(" ")).includes(normalized));
  });
  if (searchFailures.length > 0) {
    console.error(`필수 검색어 결과 없음: ${searchFailures.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  const aliasExpectations = new Map([
    ["AI 가속기·GPU·NPU", "ai-semiconductors"],
    ["반도체 제조장비", "semiconductor-equipment"],
    ["송배전망·변압기·전력기기", "power-grid-transformers"],
    ["원자력발전", "nuclear-smr"],
    ["GLP-1 치료제", "obesity-drugs"],
    ["CMO·CDMO", "biopharma-cdmo"],
    ["디지털 결제·핀테크", "payments-platforms"],
    ["산업용 로봇", "industrial-robotics-automation"],
    ["데이터 분석·옵저버빌리티", "data-platforms-analytics"],
    ["우주·위성", "space-satellite"],
  ]);
  for (const [alias, expectedSlug] of aliasExpectations) {
    const matching = industryIndex.find((industry) => industry.aliases.some((value) => normalizeSearch(value) === normalizeSearch(alias)));
    if (!matching || matching.slug !== expectedSlug) {
      console.error(`alias 검색 연결 오류: ${alias} → 기대 ${expectedSlug}, 실제 ${matching?.slug || "없음"}`);
      process.exitCode = 1;
      return;
    }
  }

  console.log("산업 데이터 검증 통과");
  console.log(JSON.stringify({
    totalIndustries: industryStats.total,
    coreIndustries: industryStats.core,
    baseIndustries: industryStats.base,
    themeIndustries: industryStats.theme,
    totalStages: industryStats.stages,
    sectors: industryStats.sectors,
    validationErrors: industryValidation.errors.length,
    validationWarnings: industryValidation.warnings.length,
    uniqueSlugs: new Set(industries.map((industry) => industry.slug)).size,
    requiredSearchesPassed: requiredSearches.length,
    featuredMapCasesPassed: requiredFeaturedSlugs.length,
    preservedCoreSlugs: expectedCoreSlugs.length,
    aliasCasesPassed: aliasExpectations.size,
  }, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.stack : error);
  process.exitCode = 1;
} finally {
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
}
