export type IndustryMapType = "base" | "theme";

export const sectorOrder = [
  "기술·IT",
  "통신",
  "헬스케어",
  "금융",
  "부동산",
  "경기소비재",
  "필수소비재",
  "산업재",
  "기초소재",
  "에너지",
  "유틸리티·환경",
  "융합·테마",
] as const;

export type IndustrySector = (typeof sectorOrder)[number];

export type IndustryStage = {
  id: string;
  title: string;
  description?: string;
};

export type Industry = {
  id: string;
  slug: string;
  code: string;

  title: string;
  englishTitle: string;

  mapType: IndustryMapType;
  sector: IndustrySector;
  category: string;
  subcategory?: string;

  isCore: boolean;
  aliases: string[];
  searchKeywords: string[];

  parentIndustryId?: string;
  relatedIndustryIds: string[];

  description: string;
  investorQuestion: string;

  stages: IndustryStage[];

  pricingPower: string;
  bottleneck: string;
  profitTrap: string;
  leadingIndicators: string[];

  analysisDate?: string;
  priority: number;
};

export type IndustryIndexItem = {
  id: string;
  slug: string;
  code: string;
  title: string;
  englishTitle: string;
  mapType: IndustryMapType;
  sector: IndustrySector;
  category: string;
  subcategory?: string;
  isCore: boolean;
  aliases: string[];
  searchKeywords: string[];
  description: string;
  investorQuestion: string;
  stageTitles: string[];
  pricingPower: string;
  bottleneck: string;
  priority: number;
};

export type IndustryStats = {
  total: number;
  core: number;
  base: number;
  theme: number;
  stages: number;
  sectors: number;
};

export type AliasMapping = {
  alias: string;
  targetId: string;
};

export type IndustryModel =
  | "manufacturing"
  | "technology"
  | "service"
  | "platform"
  | "healthcare"
  | "finance"
  | "insurance"
  | "reit"
  | "resource"
  | "energy"
  | "utility"
  | "transport"
  | "media"
  | "consumer";

export type IndustrySeed = {
  id?: string;
  slug: string;
  code: string;
  title: string;
  englishTitle: string;
  category?: string;
  subcategory?: string;
  model?: IndustryModel;
  stages: Array<string | Omit<IndustryStage, "id">>;
  aliases?: string[];
  searchKeywords?: string[];
  parentIndustryId?: string;
  relatedIndustryIds?: string[];
  description?: string;
  investorQuestion?: string;
  pricingPower?: string;
  bottleneck?: string;
  profitTrap?: string;
  leadingIndicators?: string[];
  analysisDate?: string;
  priority?: number;
};

export type IndustryCollectionDefaults = {
  mapType: IndustryMapType;
  sector: IndustrySector;
  category: string;
  isCore?: boolean;
  model?: IndustryModel;
  analysisDate?: string;
  priorityStart?: number;
};
