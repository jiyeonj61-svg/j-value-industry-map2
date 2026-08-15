import { coreIndustries } from "@/data/industries/core";
import { technologyBaseIndustries } from "@/data/industries/base/technology";
import { communicationBaseIndustries } from "@/data/industries/base/communication";
import { healthcareBaseIndustries } from "@/data/industries/base/healthcare";
import { financialsBaseIndustries } from "@/data/industries/base/financials";
import { realEstateBaseIndustries } from "@/data/industries/base/real-estate";
import { consumerDiscretionaryBaseIndustries } from "@/data/industries/base/consumer-discretionary";
import { consumerStaplesBaseIndustries } from "@/data/industries/base/consumer-staples";
import { industrialsBaseIndustries } from "@/data/industries/base/industrials";
import { materialsBaseIndustries } from "@/data/industries/base/materials";
import { energyBaseIndustries } from "@/data/industries/base/energy";
import { utilitiesBaseIndustries } from "@/data/industries/base/utilities";
import { aiDigitalThemeIndustries } from "@/data/industries/themes/ai-digital";
import { semiconductorThemeIndustries } from "@/data/industries/themes/semiconductors";
import { energyTransitionThemeIndustries } from "@/data/industries/themes/energy-transition";
import { mobilityInfrastructureThemeIndustries } from "@/data/industries/themes/mobility-infrastructure";
import { nextHealthcareThemeIndustries } from "@/data/industries/themes/next-healthcare";
import { consumerPlatformThemeIndustries } from "@/data/industries/themes/consumer-platforms";
import { aliasMappings } from "@/data/industries/aliases";
import { sectorOrder, type Industry, type IndustryIndexItem, type IndustryStats } from "@/data/industries/types";
import { normalizeIndustryText, validateIndustries } from "@/data/industries/validate";

const rawIndustries: Industry[] = [
  ...coreIndustries,
  ...technologyBaseIndustries,
  ...communicationBaseIndustries,
  ...healthcareBaseIndustries,
  ...financialsBaseIndustries,
  ...realEstateBaseIndustries,
  ...consumerDiscretionaryBaseIndustries,
  ...consumerStaplesBaseIndustries,
  ...industrialsBaseIndustries,
  ...materialsBaseIndustries,
  ...energyBaseIndustries,
  ...utilitiesBaseIndustries,
  ...aiDigitalThemeIndustries,
  ...semiconductorThemeIndustries,
  ...energyTransitionThemeIndustries,
  ...mobilityInfrastructureThemeIndustries,
  ...nextHealthcareThemeIndustries,
  ...consumerPlatformThemeIndustries,
];

const aliasesByTarget = new Map<string, string[]>();
for (const mapping of aliasMappings) {
  const values = aliasesByTarget.get(mapping.targetId) ?? [];
  values.push(mapping.alias);
  aliasesByTarget.set(mapping.targetId, values);
}

function unique(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))];
}

function compareIndustries(left: Industry, right: Industry): number {
  if (left.isCore !== right.isCore) return left.isCore ? -1 : 1;
  if (left.isCore && right.isCore) return left.priority - right.priority;
  if (left.mapType !== right.mapType) return left.mapType === "base" ? -1 : 1;
  const leftSector = sectorOrder.indexOf(left.sector);
  const rightSector = sectorOrder.indexOf(right.sector);
  if (leftSector !== rightSector) return leftSector - rightSector;
  return left.title.localeCompare(right.title, "ko-KR");
}

export const industries: Industry[] = rawIndustries
  .map((industry) => ({
    ...industry,
    aliases: unique([...industry.aliases, ...(aliasesByTarget.get(industry.id) ?? [])]),
    searchKeywords: unique([
      ...industry.searchKeywords,
      industry.title,
      industry.englishTitle,
      industry.code,
      industry.sector,
      industry.category,
      industry.subcategory ?? "",
    ]),
    relatedIndustryIds: unique(industry.relatedIndustryIds),
  }))
  .sort(compareIndustries);

export const industryById = new Map(industries.map((industry) => [industry.id, industry]));
export const industryBySlug = new Map(industries.map((industry) => [industry.slug, industry]));

const aliasLookup = new Map<string, Industry>();
for (const industry of industries) {
  aliasLookup.set(normalizeIndustryText(industry.title), industry);
  aliasLookup.set(normalizeIndustryText(industry.englishTitle), industry);
  aliasLookup.set(normalizeIndustryText(industry.code), industry);
  for (const alias of industry.aliases) {
    aliasLookup.set(normalizeIndustryText(alias), industry);
  }
}

export const industryIndex: IndustryIndexItem[] = industries.map((industry) => ({
  id: industry.id,
  slug: industry.slug,
  code: industry.code,
  title: industry.title,
  englishTitle: industry.englishTitle,
  mapType: industry.mapType,
  sector: industry.sector,
  category: industry.category,
  subcategory: industry.subcategory,
  isCore: industry.isCore,
  aliases: industry.aliases,
  searchKeywords: industry.searchKeywords,
  description: industry.description,
  investorQuestion: industry.investorQuestion,
  stageTitles: industry.stages.map((stage) => stage.title),
  pricingPower: industry.pricingPower,
  bottleneck: industry.bottleneck,
  priority: industry.priority,
}));

export const industryStats: IndustryStats = {
  total: industries.length,
  core: industries.filter((industry) => industry.isCore).length,
  base: industries.filter((industry) => industry.mapType === "base").length,
  theme: industries.filter((industry) => industry.mapType === "theme").length,
  stages: industries.reduce((sum, industry) => sum + industry.stages.length, 0),
  sectors: new Set(industries.map((industry) => industry.sector)).size,
};

export const industryCategories = [...new Set(industries.map((industry) => industry.category))]
  .sort((left, right) => left.localeCompare(right, "ko-KR"));

export function getIndustry(slug: string): Industry | undefined {
  return industryBySlug.get(slug);
}

export function getIndustryById(id: string): Industry | undefined {
  return industryById.get(id);
}

export function findIndustry(value: string): Industry | undefined {
  return industryBySlug.get(value) ?? industryById.get(value) ?? aliasLookup.get(normalizeIndustryText(value));
}

export function getRelatedIndustries(industry: Industry, limit = 4): Industry[] {
  const explicit = industry.relatedIndustryIds
    .map((id) => industryById.get(id))
    .filter((item): item is Industry => Boolean(item));

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const fallback = industries.filter((item) => (
    item.id !== industry.id
    && !explicit.some((related) => related.id === item.id)
    && (item.category === industry.category || item.sector === industry.sector)
  ));

  return [...explicit, ...fallback].slice(0, limit);
}

export function getIndustryBadge(industry: Pick<Industry, "isCore" | "mapType">): string {
  if (industry.isCore) return "핵심 산업";
  return industry.mapType === "base" ? "기본 산업" : "융합·테마";
}

export const industryValidation = validateIndustries(industries, aliasMappings);

if (!industryValidation.valid) {
  throw new Error(`산업 데이터 검증 실패:\n${industryValidation.errors.join("\n")}`);
}
