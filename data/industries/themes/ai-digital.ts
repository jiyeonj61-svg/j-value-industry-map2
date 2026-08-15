import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "엣지 컴퓨팅",
    "englishTitle": "Edge Computing",
    "slug": "edge-computing",
    "stages": [
      "센서·단말 데이터",
      "엣지 반도체·장비",
      "현장 서버·게이트웨이",
      "로컬 분석·AI 추론",
      "클라우드 동기화",
      "운영·보안 관리",
      "산업·통신·소비자"
    ],
    "model": "technology",
    "subcategory": "AI·인프라",
    "searchKeywords": [
      "엣지",
      "분산컴퓨팅",
      "IoT"
    ],
    "relatedIndustryIds": [
      "cloud-computing",
      "ai-semiconductors",
      "telecommunications-equipment"
    ],
    "code": "TH-AI-01"
  },
  {
    "title": "디지털 트윈",
    "englishTitle": "Digital Twin",
    "slug": "digital-twin",
    "stages": [
      "물리 자산·센서",
      "데이터 수집·연결",
      "3D·공정 모델링",
      "시뮬레이션·예측",
      "운영 시스템 연동",
      "최적화·유지보수",
      "제조·건설·도시 고객"
    ],
    "model": "technology",
    "subcategory": "산업 소프트웨어",
    "searchKeywords": [
      "디지털트윈",
      "시뮬레이션",
      "산업AI"
    ],
    "relatedIndustryIds": [
      "smart-factory",
      "data-platforms-analytics"
    ],
    "code": "TH-AI-02"
  },
  {
    "title": "스마트팩토리",
    "englishTitle": "Smart Factory",
    "slug": "smart-factory",
    "stages": [
      "공장·공정 진단",
      "센서·제어장비",
      "MES·데이터 플랫폼",
      "로봇·자동화 설비",
      "AI 품질·예지보전",
      "통합운영·서비스",
      "제조기업"
    ],
    "model": "technology",
    "subcategory": "산업 디지털화",
    "searchKeywords": [
      "스마트공장",
      "MES",
      "공장자동화"
    ],
    "relatedIndustryIds": [
      "industrial-robotics-automation",
      "digital-twin",
      "advanced-production-equipment"
    ],
    "code": "TH-AI-03"
  },
  {
    "title": "휴머노이드·서비스 로봇",
    "englishTitle": "Humanoid & Service Robots",
    "slug": "humanoid-service-robots",
    "stages": [
      "감속기·모터·센서",
      "AI 모델·제어 SW",
      "로봇 설계",
      "부품·본체 제조",
      "학습·안전검증",
      "배치·로봇서비스",
      "공장·물류·가정 고객"
    ],
    "model": "technology",
    "subcategory": "로봇",
    "searchKeywords": [
      "휴머노이드",
      "서비스로봇",
      "피지컬AI"
    ],
    "relatedIndustryIds": [
      "industrial-robotics-automation",
      "ai-semiconductors",
      "smart-factory"
    ],
    "code": "TH-AI-04"
  }
];

export const aiDigitalThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "AI·디지털 전환",
    priorityStart: 4000,
  },
  seeds,
);
