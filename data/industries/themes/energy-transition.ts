import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "이차전지·배터리 셀",
    "englishTitle": "Secondary Batteries & Battery Cells",
    "slug": "battery-cells",
    "stages": [
      "리튬·니켈·코발트",
      "양극·음극·분리막·전해액",
      "전극 제조",
      "셀 조립·활성화",
      "모듈·팩",
      "OEM·ESS 공급",
      "전기차·전력 고객"
    ],
    "model": "manufacturing",
    "subcategory": "배터리",
    "searchKeywords": [
      "배터리셀",
      "이차전지",
      "리튬이온"
    ],
    "parentIndustryId": "batteries-ess",
    "relatedIndustryIds": [
      "battery-materials",
      "electric-vehicles",
      "energy-storage-systems"
    ],
    "code": "TH-ENE-01"
  },
  {
    "title": "양극재·음극재·분리막·전해액",
    "englishTitle": "Battery Materials: Cathode, Anode, Separator & Electrolyte",
    "slug": "battery-materials",
    "stages": [
      "리튬·니켈·흑연·화학원료",
      "전구체·정제",
      "양극재·음극재",
      "분리막·전해액",
      "품질·고객인증",
      "배터리 셀 공급",
      "전기차·ESS"
    ],
    "model": "manufacturing",
    "subcategory": "배터리",
    "searchKeywords": [
      "양극재",
      "음극재",
      "분리막",
      "전해액"
    ],
    "parentIndustryId": "batteries-ess",
    "relatedIndustryIds": [
      "battery-cells",
      "lithium-nickel-cobalt"
    ],
    "code": "TH-ENE-02"
  },
  {
    "title": "ESS·에너지저장장치",
    "englishTitle": "Energy Storage Systems",
    "slug": "energy-storage-systems",
    "stages": [
      "배터리 셀·전력전자",
      "BMS·PCS 설계",
      "랙·컨테이너 통합",
      "EPC·계통연결",
      "운영·최적화",
      "전력시장·서비스 수익",
      "유틸리티·기업·가정"
    ],
    "model": "energy",
    "subcategory": "에너지저장",
    "searchKeywords": [
      "ESS",
      "에너지저장",
      "BESS"
    ],
    "parentIndustryId": "batteries-ess",
    "relatedIndustryIds": [
      "battery-cells",
      "power-grid-transformers",
      "renewable-power-generation"
    ],
    "code": "TH-ENE-03"
  },
  {
    "title": "우라늄·핵연료 주기",
    "englishTitle": "Uranium & Nuclear Fuel Cycle",
    "slug": "uranium-nuclear-fuel-cycle",
    "stages": [
      "우라늄 탐사·채굴",
      "정련·변환",
      "농축",
      "연료봉 제조",
      "원전 사용",
      "사용후연료 저장·처리",
      "원전사업자·정부"
    ],
    "model": "resource",
    "subcategory": "원자력",
    "searchKeywords": [
      "우라늄",
      "핵연료",
      "농축"
    ],
    "parentIndustryId": "nuclear-smr",
    "relatedIndustryIds": [
      "traditional-power-generation"
    ],
    "code": "TH-ENE-04"
  },
  {
    "title": "수소·암모니아",
    "englishTitle": "Hydrogen & Ammonia",
    "slug": "hydrogen-ammonia",
    "stages": [
      "천연가스·물·전력",
      "수소 생산·전해조",
      "암모니아 합성",
      "압축·액화·저장",
      "운송·터미널",
      "발전·산업 활용",
      "발전사·철강·운송 고객"
    ],
    "model": "energy",
    "subcategory": "청정에너지",
    "searchKeywords": [
      "수소",
      "암모니아",
      "전해조"
    ],
    "relatedIndustryIds": [
      "industrial-gases",
      "renewable-power-generation"
    ],
    "code": "TH-ENE-05"
  },
  {
    "title": "태양광",
    "englishTitle": "Solar Power",
    "slug": "solar",
    "stages": [
      "폴리실리콘",
      "잉곳·웨이퍼",
      "태양전지",
      "모듈",
      "인버터·전력기기",
      "EPC·설치",
      "발전·전력판매"
    ],
    "model": "energy",
    "subcategory": "재생에너지",
    "searchKeywords": [
      "태양광",
      "솔라",
      "PV"
    ],
    "parentIndustryId": "renewable-energy-equipment",
    "relatedIndustryIds": [
      "renewable-power-generation",
      "power-grid-transformers",
      "energy-storage-systems"
    ],
    "description": "폴리실리콘과 웨이퍼를 태양전지·모듈로 가공하고, 인버터·EPC·계통연결을 거쳐 장기간 전력을 판매하는 재생에너지 밸류체인입니다.",
    "investorQuestion": "모듈 가격 하락이 반복돼도 고효율 기술·전력변환·개발권·장기계약으로 자본비용을 웃도는 수익을 남기는 단계는 어디인가?",
    "pricingPower": "고효율 셀 기술, 검증된 인버터·전력변환 장비, 희소한 개발권·계통연결과 장기 전력판매계약",
    "bottleneck": "계통연결, 인허가, 적합한 부지, 전력망 증설과 프로젝트 금융",
    "profitTrap": "범용 모듈 공급과잉, 보조금만 전제로 한 개발, 금리와 공사비 상승을 계약가격에 반영하지 못하는 EPC",
    "leadingIndicators": [
      "모듈·폴리실리콘 가격과 재고",
      "신규 설치·계통접속 대기용량",
      "PPA 가격·프로젝트 금융금리"
    ],
    "code": "TH-ENE-06"
  },
  {
    "title": "풍력·해상풍력",
    "englishTitle": "Wind & Offshore Wind",
    "slug": "wind-power",
    "stages": [
      "철강·복합소재·희토류",
      "블레이드·터빈·기어",
      "타워·하부구조",
      "해상설치·EPC",
      "케이블·계통연결",
      "운영·정비",
      "발전·전력판매"
    ],
    "model": "energy",
    "subcategory": "재생에너지",
    "searchKeywords": [
      "풍력",
      "해상풍력",
      "터빈"
    ],
    "parentIndustryId": "renewable-energy-equipment",
    "relatedIndustryIds": [
      "renewable-power-generation",
      "rare-earth-permanent-magnets",
      "power-grid-transformers"
    ],
    "code": "TH-ENE-07"
  },
  {
    "title": "탄소포집·활용·저장",
    "englishTitle": "Carbon Capture, Utilization & Storage",
    "slug": "carbon-capture-utilization-storage",
    "stages": [
      "배출원 진단",
      "포집 설비·흡수제",
      "CO₂ 압축",
      "파이프라인·선박 운송",
      "활용·지중 저장",
      "모니터링·검증",
      "산업체·정부·크레딧 시장"
    ],
    "model": "energy",
    "subcategory": "기후기술",
    "searchKeywords": [
      "CCUS",
      "탄소포집",
      "탄소저장"
    ],
    "relatedIndustryIds": [
      "pollution-control-equipment",
      "pipelines-midstream"
    ],
    "code": "TH-ENE-08"
  },
  {
    "title": "수처리·담수화",
    "englishTitle": "Water Treatment & Desalination",
    "slug": "water-treatment-desalination",
    "stages": [
      "원수·해수 취수",
      "전처리·약품",
      "막·여과·담수화",
      "정수·재이용",
      "배관·저장",
      "운영·유지보수",
      "도시·산업·농업 고객"
    ],
    "model": "utility",
    "subcategory": "수자원",
    "searchKeywords": [
      "수처리",
      "담수화",
      "멤브레인"
    ],
    "parentIndustryId": "water-utilities",
    "relatedIndustryIds": [
      "pollution-control-equipment"
    ],
    "code": "TH-ENE-09"
  },
  {
    "title": "재활용·순환경제",
    "englishTitle": "Recycling & Circular Economy",
    "slug": "recycling-circular-economy",
    "stages": [
      "폐제품·폐기물 발생",
      "수거·역물류",
      "선별·해체",
      "재생원료 가공",
      "재제조·소재 판매",
      "브랜드 회수·인증",
      "제조사·소비자"
    ],
    "model": "resource",
    "subcategory": "순환경제",
    "searchKeywords": [
      "재활용",
      "순환경제",
      "재생원료"
    ],
    "parentIndustryId": "waste-management",
    "relatedIndustryIds": [
      "plastic-products",
      "packaging-containers"
    ],
    "code": "TH-ENE-10"
  },
  {
    "title": "리튬·니켈·코발트 핵심광물",
    "englishTitle": "Lithium, Nickel & Cobalt Critical Minerals",
    "slug": "lithium-nickel-cobalt",
    "stages": [
      "광권·염호·광산",
      "탐사·개발",
      "채굴·추출",
      "정련·황산염 가공",
      "전구체·소재 공급",
      "장기계약·재활용",
      "배터리·자동차 고객"
    ],
    "model": "resource",
    "subcategory": "핵심소재",
    "searchKeywords": [
      "리튬",
      "니켈",
      "코발트"
    ],
    "parentIndustryId": "critical-minerals-rare-earths",
    "relatedIndustryIds": [
      "battery-materials",
      "diversified-mining"
    ],
    "code": "TH-ENE-11"
  },
  {
    "title": "희토류·영구자석",
    "englishTitle": "Rare Earths & Permanent Magnets",
    "slug": "rare-earth-permanent-magnets",
    "stages": [
      "희토류 광산",
      "선광·분리",
      "산화물·금속 정련",
      "합금·자석 제조",
      "모터·구동계 통합",
      "재활용·공급계약",
      "전기차·풍력·로봇 고객"
    ],
    "model": "resource",
    "subcategory": "핵심소재",
    "searchKeywords": [
      "희토류",
      "영구자석",
      "네오디뮴"
    ],
    "parentIndustryId": "critical-minerals-rare-earths",
    "relatedIndustryIds": [
      "wind-power",
      "electric-vehicles",
      "industrial-robotics-automation"
    ],
    "code": "TH-ENE-12"
  }
];

export const energyTransitionThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "에너지전환·기후·핵심소재",
    priorityStart: 4300,
  },
  seeds,
);
