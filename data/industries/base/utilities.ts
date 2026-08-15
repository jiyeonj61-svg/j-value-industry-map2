import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "재생에너지 발전",
    "englishTitle": "Renewable Power Generation",
    "slug": "renewable-power-generation",
    "stages": [
      "개발권·부지",
      "발전장비 조달",
      "프로젝트 금융·EPC",
      "태양광·풍력 발전",
      "계통연결",
      "전력판매·인증서",
      "전력시장·기업 고객"
    ],
    "model": "utility",
    "subcategory": "발전",
    "searchKeywords": [
      "재생에너지 발전",
      "IPP",
      "PPA"
    ],
    "relatedIndustryIds": [
      "solar",
      "wind-power",
      "power-grid-transformers"
    ],
    "code": "UTL-01"
  },
  {
    "title": "화력·원자력 등 전통 발전",
    "englishTitle": "Conventional Power Generation",
    "slug": "traditional-power-generation",
    "stages": [
      "연료·발전원 확보",
      "발전소 개발·허가",
      "터빈·보일러·원자로",
      "발전·운영",
      "송전망 연결",
      "전력판매·용량요금",
      "전력시장·소비자"
    ],
    "model": "utility",
    "subcategory": "발전",
    "searchKeywords": [
      "화력발전",
      "원자력발전",
      "발전소"
    ],
    "relatedIndustryIds": [
      "nuclear-smr"
    ],
    "code": "UTL-02"
  },
  {
    "title": "복합 유틸리티",
    "englishTitle": "Multi-Utilities",
    "slug": "multi-utilities",
    "stages": [
      "자본·연료·수원 조달",
      "전력·가스·수도 자산",
      "생산·구매",
      "배전·배관망 운영",
      "검침·요금청구",
      "규제투자·유지보수",
      "가정·기업"
    ],
    "model": "utility",
    "subcategory": "유틸리티",
    "searchKeywords": [
      "복합유틸리티",
      "전기가스수도"
    ],
    "code": "UTL-03"
  },
  {
    "title": "도시가스 유통",
    "englishTitle": "Gas Distribution Utilities",
    "slug": "gas-distribution",
    "stages": [
      "도매 가스 조달",
      "저장·압력조절",
      "배관망 구축",
      "지역 공급",
      "검침·요금청구",
      "안전점검·증설",
      "가정·상업·산업 고객"
    ],
    "model": "utility",
    "subcategory": "가스 유틸리티",
    "searchKeywords": [
      "도시가스",
      "가스배관",
      "유틸리티"
    ],
    "code": "UTL-04"
  },
  {
    "title": "상하수도·수자원 유틸리티",
    "englishTitle": "Water & Wastewater Utilities",
    "slug": "water-utilities",
    "stages": [
      "수원·취수권",
      "정수처리",
      "상수관망 공급",
      "사용·검침",
      "하수 수집·처리",
      "요금회수·설비투자",
      "가정·기업·지자체"
    ],
    "model": "utility",
    "subcategory": "수자원",
    "searchKeywords": [
      "상수도",
      "하수도",
      "수자원"
    ],
    "relatedIndustryIds": [
      "water-treatment-desalination",
      "waste-management"
    ],
    "code": "UTL-05"
  }
];

export const utilitiesBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "유틸리티·환경",
    category: "유틸리티·환경",
    priorityStart: 3200,
  },
  seeds,
);
