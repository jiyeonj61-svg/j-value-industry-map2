import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "종합 석유·가스",
    "englishTitle": "Integrated Oil & Gas",
    "slug": "integrated-oil-gas",
    "stages": [
      "광구·탐사",
      "원유·가스 생산",
      "파이프라인·해운",
      "정유·가스처리",
      "석유화학·제품판매",
      "주유소·트레이딩",
      "산업·소비자"
    ],
    "model": "energy",
    "subcategory": "석유·가스",
    "searchKeywords": [
      "오일메이저",
      "석유",
      "가스"
    ],
    "code": "ENE-01"
  },
  {
    "title": "원유·천연가스 탐사·생산",
    "englishTitle": "Oil & Gas Exploration & Production",
    "slug": "oil-gas-exploration-production",
    "stages": [
      "광권 확보",
      "지질탐사",
      "시추·완결",
      "원유·가스 생산",
      "집하·처리",
      "판매·헤지",
      "정유·발전·산업 고객"
    ],
    "model": "resource",
    "subcategory": "석유·가스",
    "searchKeywords": [
      "E&P",
      "탐사생산",
      "유전"
    ],
    "code": "ENE-02"
  },
  {
    "title": "해양시추·해양 유전서비스",
    "englishTitle": "Offshore Drilling & Oilfield Services",
    "slug": "offshore-drilling-oilfield-services",
    "stages": [
      "석유사 개발계획",
      "시추선·장비 조달",
      "해양시추",
      "완결·해저설비",
      "생산지원·정비",
      "일일요율·서비스료",
      "석유·가스 생산사"
    ],
    "model": "energy",
    "subcategory": "유전서비스",
    "searchKeywords": [
      "해양시추",
      "드릴십",
      "오프쇼어"
    ],
    "code": "ENE-03"
  },
  {
    "title": "정유·석유제품 판매",
    "englishTitle": "Refining & Petroleum Products Marketing",
    "slug": "refining-petroleum-products-marketing",
    "stages": [
      "원유 조달",
      "정제·분해",
      "휘발유·디젤·항공유 생산",
      "저장·파이프라인",
      "도매·주유소 유통",
      "트레이딩·재고관리",
      "운송·산업·소비자"
    ],
    "model": "energy",
    "subcategory": "정유",
    "searchKeywords": [
      "정유",
      "휘발유",
      "정제마진"
    ],
    "code": "ENE-04"
  },
  {
    "title": "유전 장비·서비스",
    "englishTitle": "Oilfield Equipment & Services",
    "slug": "oilfield-equipment-services",
    "stages": [
      "석유사 설비투자",
      "강관·펌프·센서",
      "장비 설계·제조",
      "시추·완결 서비스",
      "생산 최적화",
      "부품·정비",
      "E&P 고객"
    ],
    "model": "manufacturing",
    "subcategory": "유전서비스",
    "searchKeywords": [
      "유전장비",
      "시추서비스",
      "완결"
    ],
    "code": "ENE-05"
  },
  {
    "title": "파이프라인·미드스트림",
    "englishTitle": "Pipelines & Midstream",
    "slug": "pipelines-midstream",
    "stages": [
      "생산자 계약",
      "집하 파이프라인",
      "가스처리·분리",
      "장거리 운송",
      "저장·터미널",
      "처리량 기반 요금",
      "정유·발전·수출 고객"
    ],
    "model": "energy",
    "subcategory": "미드스트림",
    "searchKeywords": [
      "파이프라인",
      "미드스트림",
      "터미널"
    ],
    "code": "ENE-06"
  },
  {
    "title": "석탄",
    "englishTitle": "Coal",
    "slug": "coal",
    "stages": [
      "광권·탐사",
      "광산 개발",
      "채굴",
      "선별·세척",
      "철도·항만 물류",
      "장기계약·현물판매",
      "발전·제철 고객"
    ],
    "model": "resource",
    "subcategory": "석탄",
    "searchKeywords": [
      "석탄",
      "원료탄",
      "유연탄"
    ],
    "code": "ENE-07"
  },
  {
    "title": "바이오연료·대체연료",
    "englishTitle": "Biofuels & Alternative Fuels",
    "slug": "biofuels-alternative-fuels",
    "stages": [
      "곡물·폐유·바이오매스",
      "전처리",
      "발효·에스테르화",
      "연료 정제",
      "혼합·인증",
      "유통·크레딧",
      "운송·산업 고객"
    ],
    "model": "energy",
    "subcategory": "대체연료",
    "searchKeywords": [
      "바이오디젤",
      "에탄올",
      "대체연료"
    ],
    "code": "ENE-08"
  },
  {
    "title": "재생에너지 장비",
    "englishTitle": "Renewable Energy Equipment",
    "slug": "renewable-energy-equipment",
    "stages": [
      "실리콘·금속·복합소재",
      "부품·시스템 설계",
      "모듈·터빈·인버터 제조",
      "품질·인증",
      "EPC·개발사 공급",
      "서비스·교체",
      "발전사업자·기업"
    ],
    "model": "manufacturing",
    "subcategory": "재생에너지",
    "searchKeywords": [
      "재생에너지장비",
      "태양광장비",
      "풍력장비"
    ],
    "code": "ENE-09"
  }
];

export const energyBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "에너지",
    category: "에너지",
    priorityStart: 3100,
  },
  seeds,
);
