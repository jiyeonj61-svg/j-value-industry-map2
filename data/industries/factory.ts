import type {
  Industry,
  IndustryCollectionDefaults,
  IndustryModel,
  IndustrySeed,
  IndustryStage,
} from "@/data/industries/types";

const DEFAULT_ANALYSIS_DATE = "2026-08-15";

function stableVariant(value: string, modulo: number): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash % modulo;
}

function pickStage(stages: IndustryStage[], index: number): string {
  const safeIndex = Math.max(0, Math.min(stages.length - 1, index));
  return stages[safeIndex]?.title ?? "핵심 단계";
}

function deriveDescription(
  seed: IndustrySeed,
  stages: IndustryStage[],
  model: IndustryModel,
): string {
  const first = pickStage(stages, 0);
  const middle = pickStage(stages, Math.floor(stages.length / 2));
  const last = pickStage(stages, stages.length - 1);
  const variant = stableVariant(seed.slug, 4);

  const templates: Record<IndustryModel, string[]> = {
    manufacturing: [
      `${first}에서 ${last}까지 이어지는 생산·유통 구조로, ${seed.title}의 부가가치가 기술·설비·고객 접점 사이에 배분됩니다.`,
      `${seed.title}은 ${first}을 확보해 ${middle}을 거친 뒤 ${last}의 수요로 연결하는 제조 생태계입니다.`,
      `${first}, ${middle}, ${last}가 맞물리며 품질·납기·규모의 경제가 수익성을 좌우하는 산업입니다.`,
      `${seed.title} 밸류체인은 ${first}의 조달 경쟁력과 ${middle}의 공정 역량, ${last}의 구매력이 함께 이익률을 결정합니다.`,
    ],
    technology: [
      `${first}을 기반으로 ${middle}을 구축하고 ${last}에 반복적으로 가치를 제공하는 기술 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 데이터·전환비용·개발 생태계가 경쟁력을 좌우합니다.`,
      `${first}에서 시작된 기술 투자가 ${middle}을 거쳐 ${last}의 생산성과 이용 경험으로 전환되는 구조입니다.`,
      `${seed.title}의 수익은 ${middle}에 쌓이는 데이터와 ${last}의 지속 사용이 얼마나 반복매출로 이어지는지에 달려 있습니다.`,
    ],
    service: [
      `${first}에서 고객 수요를 확보해 ${middle}을 수행하고 ${last}까지 관계를 유지하는 서비스 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}의 품질을 연결해 계약·이용료·부가서비스 매출을 만듭니다.`,
      `${first}의 유입을 ${middle}의 운영 역량으로 처리해 ${last}의 재구매와 장기계약으로 전환하는 구조입니다.`,
      `${seed.title}에서는 ${middle}의 표준화와 ${last}의 유지율이 인력 투입 대비 현금창출력을 좌우합니다.`,
    ],
    platform: [
      `${first}과 ${last}를 ${middle}에서 연결하며 거래·데이터·부가서비스를 축적하는 플랫폼 산업입니다.`,
      `${seed.title}은 ${first}의 참여를 늘리고 ${middle}의 매칭 효율을 높여 ${last}의 거래를 반복시키는 구조입니다.`,
      `${first}, ${middle}, ${last}가 서로를 끌어당길 때 네트워크 효과와 데이터 우위가 생기는 산업입니다.`,
      `${seed.title}의 경제성은 ${middle}에서 거래 마찰을 줄이고 ${last}의 재이용을 수수료·광고·구독으로 전환하는 데 달려 있습니다.`,
    ],
    healthcare: [
      `${first}에서 시작해 ${middle}을 거쳐 ${last}에게 치료·진단·돌봄 가치를 전달하는 헬스케어 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last} 사이에서 임상 근거·허가·급여·서비스 품질이 수익을 결정합니다.`,
      `${first}의 과학적·운영적 성과가 ${middle}의 검증을 통과해 ${last}의 실제 의료 이용으로 이어지는 구조입니다.`,
      `${seed.title} 밸류체인은 ${middle}의 규제·품질 요건과 ${last}의 지불 의사가 현금전환 속도를 좌우합니다.`,
    ],
    finance: [
      `${first}에서 자금을 조달해 ${middle}에서 위험을 선별하고 ${last}에 손익을 배분하는 금융 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}의 연결을 통해 금리·수수료·신용비용을 관리하는 구조입니다.`,
      `${first}의 조달비용과 ${middle}의 심사·운용 역량이 ${last}에 남는 자기자본수익률을 결정합니다.`,
      `${seed.title}에서는 ${middle}에서 잘못 가격 책정한 위험이 시간이 지나 ${last}의 손실로 나타납니다.`,
    ],
    insurance: [
      `${first}에서 보험료를 확보해 ${middle}에서 위험을 분산하고 ${last}에 잔여이익을 귀속시키는 보험 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 언더라이팅 규율과 플로트 운용이 성과를 좌우합니다.`,
      `${first}의 고객획득 비용과 ${middle}의 손해관리 능력이 ${last}에 남는 결합비율과 자본수익률을 결정합니다.`,
      `${seed.title} 밸류체인은 ${middle}에서 위험을 정확히 선별하고 ${last}까지 장기 부채를 안정적으로 관리하는 구조입니다.`,
    ],
    reit: [
      `${first}으로 자본을 조달해 ${middle}을 운영하고 ${last}에 임대현금흐름을 배분하는 부동산 투자 구조입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 입지·임차인 질·차입비용이 배당 여력을 좌우합니다.`,
      `${first}의 자본비용과 ${middle}의 점유율·임대료가 ${last}에 귀속되는 배당가능이익을 결정합니다.`,
      `${seed.title}에서는 ${middle}의 운영 효율과 ${last}의 재투자 규율이 자산가치와 현금흐름의 지속성을 만듭니다.`,
    ],
    resource: [
      `${first}을 확보해 ${middle}에서 채굴·가공하고 ${last}의 산업 수요에 공급하는 자원 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last} 사이에서 품위·회수율·물류비·가격 사이클이 수익성을 결정합니다.`,
      `${first}의 매장량과 ${middle}의 현금원가가 ${last}의 가격 변동 속에서도 생존 가능한지를 가르는 구조입니다.`,
      `${seed.title} 밸류체인은 ${middle}의 증설 속도와 ${last}의 재고 사이클에 따라 초과이익과 공급과잉이 반복됩니다.`,
    ],
    energy: [
      `${first}에서 에너지원이나 장비를 확보해 ${middle}에서 변환·운송하고 ${last}에 에너지를 공급하는 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 장기계약·설비가동률·연료가격이 현금흐름을 좌우합니다.`,
      `${first}의 조달 경쟁력과 ${middle}의 인프라 제약이 ${last}의 가격과 공급 안정성으로 이어지는 구조입니다.`,
      `${seed.title}에서는 ${middle}의 대규모 설비투자가 ${last}의 장기 수요와 계약으로 회수되는지가 핵심입니다.`,
    ],
    utility: [
      `${first}에서 공급원을 확보해 ${middle}의 규제 인프라를 거쳐 ${last}에 필수 서비스를 제공하는 유틸리티 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 요금 규제·설비 신뢰도·자본비용이 수익을 결정합니다.`,
      `${first}의 비용을 ${middle}에서 안정적으로 회수해 ${last}의 사용량과 규제수익으로 전환하는 구조입니다.`,
      `${seed.title} 밸류체인은 ${middle}의 장기 자산과 ${last}의 필수 수요를 바탕으로 낮은 변동성과 높은 자본집약도가 공존합니다.`,
    ],
    transport: [
      `${first}에서 운송 수요를 확보해 ${middle}의 자산과 네트워크로 처리하고 ${last}에 화물·승객을 전달하는 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 가동률·노선 밀도·연료비·운임이 수익성을 좌우합니다.`,
      `${first}의 물동량을 ${middle}의 고정자산으로 소화해 ${last}의 납기와 서비스 수준으로 전환하는 구조입니다.`,
      `${seed.title}에서는 ${middle}의 네트워크 밀도와 ${last}의 반복 수요가 단위당 비용을 낮추는 핵심입니다.`,
    ],
    media: [
      `${first}에서 콘텐츠와 시청자를 확보해 ${middle}에서 유통·추천하고 ${last}의 광고·구독 지출로 수익화하는 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last}를 연결하며 지식재산·도달률·체류시간이 협상력을 만듭니다.`,
      `${first}의 제작비를 ${middle}의 유통 규모로 분산해 ${last}의 반복 소비와 광고수요로 회수하는 구조입니다.`,
      `${seed.title}의 이익은 ${middle}에서 이용자 관계를 직접 보유하고 ${last}의 결제를 얼마나 낮은 추가비용으로 확대하는지에 달려 있습니다.`,
    ],
    consumer: [
      `${first}에서 상품·경험을 기획해 ${middle}에서 생산·유통하고 ${last}의 선택과 재구매로 연결하는 소비 산업입니다.`,
      `${seed.title}은 ${first}, ${middle}, ${last} 사이에서 브랜드·채널·재고회전이 마진을 결정합니다.`,
      `${first}의 제품 차별화를 ${middle}의 유통력으로 확장해 ${last}의 객단가와 반복구매로 전환하는 구조입니다.`,
      `${seed.title} 밸류체인은 ${middle}에서 재고와 판촉을 통제하고 ${last}의 충성도를 유지할 때 현금흐름이 좋아집니다.`,
    ],
  };

  return templates[model][variant];
}

function deriveQuestion(seed: IndustrySeed, stages: IndustryStage[], model: IndustryModel): string {
  const middle = pickStage(stages, Math.floor(stages.length / 2));
  const late = pickStage(stages, Math.max(1, stages.length - 2));
  const variant = stableVariant(`${seed.slug}-question`, 4);

  const shared = [
    `${seed.title} 수요가 늘어날 때 ${middle}와 ${late} 중 어느 단계가 가격 결정력과 현금흐름을 오래 지킬 수 있는가?`,
    `${seed.title}에서 매출 성장보다 높은 자본수익률을 만드는 병목과 반복매출은 어느 단계에 있는가?`,
    `${middle}의 경쟁우위가 공급 증가와 가격 정상화 이후에도 유지될 수 있는가?`,
    `${late}의 고객 관계를 소유하면서 비용 상승과 경기 변동을 가격에 전가할 수 있는 사업자는 누구인가?`,
  ];

  if (model === "finance" || model === "insurance" || model === "reit") {
    return [
      `${seed.title}에서 성장 속도보다 위험 가격과 자본비용을 더 잘 통제하는 단계는 어디인가?`,
      `${middle}에서 취한 위험이 시간이 지나도 ${late}의 현금흐름과 자본을 훼손하지 않는가?`,
      `${seed.title}의 장부상 이익이 실제 배당가능 현금과 자기자본 증가로 이어지는가?`,
      `${late}의 수익률이 금리·손실·공실 변동을 감안해도 자본비용을 안정적으로 웃도는가?`,
    ][variant];
  }

  return shared[variant];
}

function derivePricingPower(seed: IndustrySeed, stages: IndustryStage[], model: IndustryModel): string {
  const middle = pickStage(stages, Math.floor(stages.length / 2));
  const late = pickStage(stages, Math.max(1, stages.length - 2));

  if (model === "finance") {
    return `${middle} 단계의 데이터·심사 규율과 ${late} 단계의 고객관계·낮은 조달비용`;
  }
  if (model === "insurance") {
    return `${middle} 단계의 위험선별 데이터와 ${late} 단계의 갱신·유통 관계, 보수적인 준비금 운용`;
  }
  if (model === "reit") {
    return `${middle} 단계의 희소 입지·임차인 전환비용과 ${late} 단계의 높은 점유율·장기 임대계약`;
  }
  if (model === "platform") {
    return `${middle} 단계의 네트워크 밀도·데이터와 ${late} 단계의 반복 거래·높은 전환비용`;
  }
  if (model === "resource") {
    return `${middle} 단계의 낮은 현금원가·희소 매장량과 ${late} 단계의 장기 오프테이크 계약`;
  }
  if (model === "utility") {
    return `${middle} 단계의 독점적 네트워크와 ${late} 단계의 규제요금·필수 수요`;
  }
  return `${middle} 단계의 인증·기술·규모의 경제와 ${late} 단계의 브랜드·고객 전환비용`;
}

function deriveBottleneck(seed: IndustrySeed, stages: IndustryStage[], model: IndustryModel): string {
  const early = pickStage(stages, Math.min(1, stages.length - 1));
  const middle = pickStage(stages, Math.floor(stages.length / 2));

  if (model === "finance" || model === "insurance") {
    return `${early}의 조달·판매 채널, ${middle}의 데이터·인력·규제 역량, 손실이 뒤늦게 드러나는 위험`;
  }
  if (model === "reit") {
    return `${early}의 자본조달 비용, ${middle}의 입지·개발허가·임차인 확보, 만기 집중된 차입구조`;
  }
  if (model === "technology" || model === "platform") {
    return `${early}의 핵심 인재·데이터 확보와 ${middle}의 시스템 통합·보안·확장성`;
  }
  return `${early}의 원재료·부품·인허가 제약과 ${middle}의 증설기간·수율·숙련인력`;
}

function deriveProfitTrap(seed: IndustrySeed, stages: IndustryStage[], model: IndustryModel): string {
  const early = pickStage(stages, 0);
  const middle = pickStage(stages, Math.floor(stages.length / 2));
  const late = pickStage(stages, Math.max(1, stages.length - 2));

  if (model === "finance" || model === "insurance") {
    return `${middle}에서 가격보다 물량을 우선해 위험을 낮게 책정하거나, ${late}의 손실·해지 비용을 과소평가하는 사업자`;
  }
  if (model === "reit") {
    return `${early}을 비싸게 조달한 뒤 ${middle}의 개발비와 공실을 통제하지 못하고 배당을 차입으로 보전하는 구조`;
  }
  if (model === "platform") {
    return `${middle}에서 보조금과 마케팅비로 거래를 만들지만 ${late}의 재이용·테이크레이트가 낮은 사업자`;
  }
  if (model === "technology") {
    return `${middle}의 차별화가 약해 무료 번들에 대체되거나, ${late} 사용량이 늘수록 인프라·지원 원가도 같은 속도로 커지는 구조`;
  }
  if (model === "resource" || model === "energy") {
    return `${early} 가격이 높을 때 과잉투자하고 ${middle}의 원가·부채를 줄이지 못해 가격 하락기에 현금이 소진되는 사업자`;
  }
  return `${middle}에서 차별화 없이 설비와 재고만 늘리거나, ${late}의 구매력에 원가 상승을 전가하지 못하는 사업자`;
}

function deriveIndicators(seed: IndustrySeed, stages: IndustryStage[], model: IndustryModel): string[] {
  const first = pickStage(stages, 0);
  const middle = pickStage(stages, Math.floor(stages.length / 2));
  const last = pickStage(stages, stages.length - 1);

  if (model === "finance") {
    return [`${seed.title} 조달금리·스프레드`, `${middle} 취급액·승인율`, `${last} 연체율·충당금·자본비율`];
  }
  if (model === "insurance") {
    return [`${seed.title} 보험료 성장·갱신률`, `${middle} 손해율·사업비율`, `${last} 준비금·운용수익률`];
  }
  if (model === "reit") {
    return [`${seed.title} 점유율·임대료`, `${middle} 신규 공급·흡수율`, `${last} 차입금리·배당가능이익`];
  }
  if (model === "platform") {
    return [`${first} 활성 이용자·공급자 수`, `${middle} 거래액·전환율`, `${last} 유지율·테이크레이트`];
  }
  if (model === "technology") {
    return [`${seed.title} 신규계약·수주잔고`, `${middle} 사용량·가동률`, `${last} 유지율·고객당 매출`];
  }
  if (model === "healthcare") {
    return [`${seed.title} 환자수·처방량`, `${middle} 임상·허가·급여 일정`, `${last} 가격·가동률·상환율`];
  }
  if (model === "resource") {
    return [`${seed.title} 현물·선물가격`, `${middle} 생산량·품위·현금원가`, `${last} 재고·수입·가동률`];
  }
  if (model === "energy" || model === "utility") {
    return [`${first} 가격·조달량`, `${middle} 가동률·설비투자`, `${last} 수요·요금·장기계약`];
  }
  if (model === "transport") {
    return [`${first} 물동량·예약량`, `${middle} 가동률·운임`, `${last} 납기·단위당 비용`];
  }
  return [`${first} 주문·가격`, `${middle} 가동률·납기`, `${last} 수요·재고·객단가`];
}

function makeStage(slug: string, stage: string | Omit<IndustryStage, "id">, index: number): IndustryStage {
  if (typeof stage === "string") {
    return {
      id: `${slug}-${String(index + 1).padStart(2, "0")}`,
      title: stage,
    };
  }

  return {
    id: `${slug}-${String(index + 1).padStart(2, "0")}`,
    ...stage,
  };
}

export function defineIndustries(
  defaults: IndustryCollectionDefaults,
  seeds: IndustrySeed[],
): Industry[] {
  return seeds.map((seed, index) => {
    const stages = seed.stages.map((stage, stageIndex) => makeStage(seed.slug, stage, stageIndex));
    const model = seed.model ?? defaults.model ?? "manufacturing";

    return {
      id: seed.id ?? seed.slug,
      slug: seed.slug,
      code: seed.code,
      title: seed.title,
      englishTitle: seed.englishTitle,
      mapType: defaults.mapType,
      sector: defaults.sector,
      category: seed.category ?? defaults.category,
      subcategory: seed.subcategory,
      isCore: defaults.isCore ?? false,
      aliases: seed.aliases ?? [],
      searchKeywords: seed.searchKeywords ?? [],
      parentIndustryId: seed.parentIndustryId,
      relatedIndustryIds: seed.relatedIndustryIds ?? [],
      description: seed.description ?? deriveDescription(seed, stages, model),
      investorQuestion: seed.investorQuestion ?? deriveQuestion(seed, stages, model),
      stages,
      pricingPower: seed.pricingPower ?? derivePricingPower(seed, stages, model),
      bottleneck: seed.bottleneck ?? deriveBottleneck(seed, stages, model),
      profitTrap: seed.profitTrap ?? deriveProfitTrap(seed, stages, model),
      leadingIndicators: seed.leadingIndicators ?? deriveIndicators(seed, stages, model),
      analysisDate: seed.analysisDate ?? defaults.analysisDate ?? DEFAULT_ANALYSIS_DATE,
      priority: seed.priority ?? (defaults.priorityStart ?? 1000) + index,
    };
  });
}
