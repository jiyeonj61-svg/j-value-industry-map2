import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "전기차",
    "englishTitle": "Electric Vehicles",
    "slug": "electric-vehicles",
    "stages": [
      "리튬·배터리 소재",
      "배터리 셀·팩",
      "모터·인버터",
      "차량 플랫폼·부품",
      "완성차 조립",
      "판매·충전·서비스",
      "개인·법인 운전자"
    ],
    "model": "manufacturing",
    "subcategory": "미래 모빌리티",
    "searchKeywords": [
      "EV",
      "전기자동차",
      "배터리차"
    ],
    "parentIndustryId": "automobiles",
    "relatedIndustryIds": [
      "battery-cells",
      "ev-charging-infrastructure",
      "auto-parts"
    ],
    "code": "TH-MOB-01"
  },
  {
    "title": "자율주행·ADAS",
    "englishTitle": "Autonomous Driving & ADAS",
    "slug": "autonomous-driving-adas",
    "stages": [
      "카메라·라이다·레이더",
      "차량용 반도체",
      "지도·데이터",
      "인지·판단 소프트웨어",
      "차량 통합·검증",
      "OTA·운행 데이터",
      "완성차·운전자·로보택시"
    ],
    "model": "technology",
    "subcategory": "미래 모빌리티",
    "searchKeywords": [
      "자율주행",
      "ADAS",
      "라이다"
    ],
    "parentIndustryId": "automobiles",
    "relatedIndustryIds": [
      "ai-semiconductors",
      "electric-vehicles"
    ],
    "code": "TH-MOB-02"
  },
  {
    "title": "전기차 충전 인프라",
    "englishTitle": "EV Charging Infrastructure",
    "slug": "ev-charging-infrastructure",
    "stages": [
      "전력망·부지",
      "충전기·전력전자",
      "설치·계통연결",
      "충전 네트워크·앱",
      "결제·로밍",
      "운영·유지보수",
      "전기차 운전자·플릿"
    ],
    "model": "utility",
    "subcategory": "미래 모빌리티",
    "searchKeywords": [
      "EV충전",
      "급속충전",
      "충전소"
    ],
    "parentIndustryId": "electric-vehicles",
    "relatedIndustryIds": [
      "power-grid-transformers",
      "payments-platforms"
    ],
    "code": "TH-MOB-03"
  },
  {
    "title": "스마트 모빌리티·MaaS",
    "englishTitle": "Smart Mobility & MaaS",
    "slug": "smart-mobility-maas",
    "stages": [
      "교통수단·운영사",
      "실시간 위치·요금 데이터",
      "통합 검색·경로",
      "예약·배차",
      "결제·정산",
      "구독·도시 데이터",
      "승객·도시·기업"
    ],
    "model": "platform",
    "subcategory": "미래 모빌리티",
    "searchKeywords": [
      "MaaS",
      "모빌리티플랫폼",
      "통합교통"
    ],
    "relatedIndustryIds": [
      "consumer-digital-platforms",
      "payments-platforms"
    ],
    "code": "TH-MOB-04"
  },
  {
    "title": "조선·선박기자재",
    "englishTitle": "Shipbuilding & Marine Equipment",
    "slug": "shipbuilding-marine-equipment",
    "stages": [
      "후판·엔진·전자장비",
      "선박 설계",
      "블록·기자재 제조",
      "도크 조립",
      "시운전·인도",
      "A/S·개조·정비",
      "선주·해운사·에너지사"
    ],
    "model": "manufacturing",
    "subcategory": "해양 인프라",
    "searchKeywords": [
      "조선",
      "선박기자재",
      "엔진"
    ],
    "parentIndustryId": "shipbuilding-shipping",
    "relatedIndustryIds": [
      "maritime-transport",
      "lng"
    ],
    "code": "TH-MOB-05"
  },
  {
    "title": "항공기 정비·MRO",
    "englishTitle": "Aircraft Maintenance, Repair & Overhaul",
    "slug": "aircraft-mro",
    "stages": [
      "항공기 운항·정비수요",
      "부품·엔진 조달",
      "점검·진단",
      "기체·엔진 정비",
      "부품수리·교체",
      "인증·납기",
      "항공사·리스사·군"
    ],
    "model": "service",
    "subcategory": "항공 인프라",
    "searchKeywords": [
      "MRO",
      "항공정비",
      "엔진정비"
    ],
    "parentIndustryId": "aerospace",
    "relatedIndustryIds": [
      "airlines"
    ],
    "code": "TH-MOB-06"
  },
  {
    "title": "드론·UAM",
    "englishTitle": "Drones & Urban Air Mobility",
    "slug": "drones-uam",
    "stages": [
      "배터리·모터·센서",
      "기체·비행제어 설계",
      "부품·기체 제조",
      "인증·교통관리",
      "운항·버티포트",
      "정비·데이터 서비스",
      "물류·도시·기업 고객"
    ],
    "model": "technology",
    "subcategory": "미래 항공",
    "searchKeywords": [
      "드론",
      "UAM",
      "도심항공"
    ],
    "relatedIndustryIds": [
      "aerospace",
      "autonomous-driving-adas"
    ],
    "code": "TH-MOB-07"
  },
  {
    "title": "방산전자·레이더·유도무기",
    "englishTitle": "Defense Electronics, Radar & Guided Weapons",
    "slug": "defense-electronics-guided-weapons",
    "stages": [
      "정부 요구성능",
      "반도체·센서·추진체",
      "레이더·유도체계 설계",
      "체계 통합·생산",
      "시험평가",
      "납품·군수지원",
      "군·동맹국"
    ],
    "model": "manufacturing",
    "subcategory": "방산 기술",
    "searchKeywords": [
      "레이더",
      "유도무기",
      "방산전자"
    ],
    "parentIndustryId": "defense",
    "relatedIndustryIds": [
      "semiconductor-equipment",
      "aerospace"
    ],
    "code": "TH-MOB-08"
  },
  {
    "title": "모듈러 건축·스마트건설",
    "englishTitle": "Modular Construction & Smart Building",
    "slug": "modular-smart-construction",
    "stages": [
      "설계·BIM",
      "표준 모듈·자재",
      "공장 제작",
      "현장 운송·조립",
      "센서·건물시스템 통합",
      "운영·유지보수",
      "발주처·입주자"
    ],
    "model": "manufacturing",
    "subcategory": "스마트 인프라",
    "searchKeywords": [
      "모듈러건축",
      "스마트건설",
      "BIM"
    ],
    "parentIndustryId": "general-construction",
    "relatedIndustryIds": [
      "digital-twin",
      "hvac-building-climate-control"
    ],
    "code": "TH-MOB-09"
  }
];

export const mobilityInfrastructureThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "미래 모빌리티·인프라·방산",
    priorityStart: 4500,
  },
  seeds,
);
