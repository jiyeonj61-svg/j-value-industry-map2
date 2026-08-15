import type { AliasMapping, Industry } from "@/data/industries/types";

export type IndustryValidationResult = {
  valid: boolean;
  errors: string[];
  warnings: string[];
};

export function normalizeIndustryText(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase("ko-KR")
    .replace(/[\s·•\-–—_/\\()[\]{}]/g, "")
    .replace(/[.,:;!?'"`~]/g, "");
}

function findDuplicates(values: Array<{ value: string; label: string }>): string[] {
  const seen = new Map<string, string>();
  const duplicates: string[] = [];

  for (const item of values) {
    const previous = seen.get(item.value);
    if (previous) {
      duplicates.push(`${item.label} ↔ ${previous}`);
    } else {
      seen.set(item.value, item.label);
    }
  }

  return duplicates;
}

export function validateIndustries(
  industries: Industry[],
  aliases: AliasMapping[],
): IndustryValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const idSet = new Set(industries.map((industry) => industry.id));
  const slugSet = new Set(industries.map((industry) => industry.slug));

  const duplicateIds = findDuplicates(
    industries.map((industry) => ({ value: industry.id, label: industry.title })),
  );
  const duplicateSlugs = findDuplicates(
    industries.map((industry) => ({ value: industry.slug, label: industry.title })),
  );
  const duplicateCodes = findDuplicates(
    industries.map((industry) => ({ value: industry.code, label: industry.title })),
  );
  const duplicateTitles = findDuplicates(
    industries.map((industry) => ({
      value: normalizeIndustryText(industry.title),
      label: industry.title,
    })),
  );

  duplicateIds.forEach((item) => errors.push(`중복 id: ${item}`));
  duplicateSlugs.forEach((item) => errors.push(`중복 slug: ${item}`));
  duplicateCodes.forEach((item) => errors.push(`중복 code: ${item}`));
  duplicateTitles.forEach((item) => errors.push(`정규화 제목 중복: ${item}`));

  for (const industry of industries) {
    if (!industry.id || !industry.slug || !industry.code || !industry.title || !industry.englishTitle) {
      errors.push(`필수 식별자 누락: ${industry.title || industry.slug || "알 수 없는 산업"}`);
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(industry.slug)) {
      errors.push(`slug가 kebab-case가 아님: ${industry.title} (${industry.slug})`);
    }
    if (!industry.description.trim() || !industry.investorQuestion.trim()) {
      errors.push(`필수 설명 누락: ${industry.title}`);
    }
    if (!industry.pricingPower.trim() || !industry.bottleneck.trim() || !industry.profitTrap.trim()) {
      errors.push(`투자 관점 필드 누락: ${industry.title}`);
    }
    if (industry.stages.length < 5) {
      errors.push(`밸류체인 단계 5개 미만: ${industry.title} (${industry.stages.length})`);
    }
    if (industry.leadingIndicators.length !== 3) {
      errors.push(`선행지표가 3개가 아님: ${industry.title} (${industry.leadingIndicators.length})`);
    }
    if (industry.parentIndustryId && !idSet.has(industry.parentIndustryId)) {
      errors.push(`존재하지 않는 parentIndustryId: ${industry.title} → ${industry.parentIndustryId}`);
    }
    for (const relatedId of industry.relatedIndustryIds) {
      if (!idSet.has(relatedId)) {
        errors.push(`존재하지 않는 relatedIndustryId: ${industry.title} → ${relatedId}`);
      }
      if (relatedId === industry.id) {
        warnings.push(`자기 자신을 related로 참조: ${industry.title}`);
      }
    }
    const ctaSlug = `/industries/${industry.slug}`.split("/").at(-1);
    if (!ctaSlug || !slugSet.has(ctaSlug)) {
      errors.push(`CTA가 404로 연결될 수 있음: ${industry.title}`);
    }
  }

  const aliasSeen = new Map<string, string>();
  for (const mapping of aliases) {
    if (!idSet.has(mapping.targetId)) {
      errors.push(`존재하지 않는 alias 대상: ${mapping.alias} → ${mapping.targetId}`);
    }
    const normalized = normalizeIndustryText(mapping.alias);
    const previous = aliasSeen.get(normalized);
    if (previous && previous !== mapping.targetId) {
      errors.push(`동일 alias가 다른 산업을 가리킴: ${mapping.alias} → ${previous}, ${mapping.targetId}`);
    }
    aliasSeen.set(normalized, mapping.targetId);
  }

  return { valid: errors.length === 0, errors, warnings };
}
