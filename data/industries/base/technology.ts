import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "IT 컨설팅·시스템통합·클라우드 구축",
    "englishTitle": "IT Consulting, Systems Integration & Cloud Implementation",
    "slug": "it-consulting-systems-integration",
    "stages": [
      "기업 IT 수요",
      "컨설팅·아키텍처 설계",
      "시스템통합·개발",
      "클라우드 구축·이전",
      "운영·유지보수",
      "기업·공공 고객"
    ],
    "model": "service",
    "subcategory": "IT 서비스",
    "searchKeywords": [
      "SI",
      "클라우드 전환",
      "IT 아웃소싱"
    ],
    "code": "TEC-01"
  },
  {
    "title": "기업용·소비자용 소프트웨어",
    "englishTitle": "Enterprise & Consumer Software",
    "slug": "enterprise-consumer-software",
    "stages": [
      "개발도구·인재",
      "제품 기획·개발",
      "테스트·배포",
      "라이선스·구독",
      "업데이트·고객지원",
      "기업·소비자"
    ],
    "model": "technology",
    "subcategory": "소프트웨어",
    "searchKeywords": [
      "SaaS",
      "애플리케이션",
      "라이선스"
    ],
    "code": "TEC-02"
  },
  {
    "title": "소비자 디지털 서비스·플랫폼",
    "englishTitle": "Consumer Digital Services & Platforms",
    "slug": "consumer-digital-platforms",
    "stages": [
      "콘텐츠·서비스 공급자",
      "사용자 획득",
      "검색·추천",
      "플랫폼 운영",
      "광고·구독·거래",
      "소비자"
    ],
    "model": "platform",
    "subcategory": "인터넷 플랫폼",
    "searchKeywords": [
      "인터넷 플랫폼",
      "앱",
      "마켓플레이스"
    ],
    "code": "TEC-03"
  },
  {
    "title": "반도체",
    "englishTitle": "Semiconductors",
    "slug": "semiconductors",
    "stages": [
      "EDA·반도체 IP",
      "웨이퍼·소재",
      "칩 설계",
      "웨이퍼 제조",
      "패키징·테스트",
      "모듈·유통",
      "전자제품·산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "반도체",
    "searchKeywords": [
      "칩",
      "파운드리",
      "메모리"
    ],
    "relatedIndustryIds": [
      "ai-semiconductors",
      "semiconductor-equipment",
      "memory-semiconductors",
      "foundry"
    ],
    "code": "TEC-04"
  },
  {
    "title": "전자부품",
    "englishTitle": "Electronic Components",
    "slug": "electronic-components",
    "stages": [
      "금속·세라믹·수지",
      "부품 설계",
      "소자·부품 제조",
      "모듈 조립",
      "품질검사·유통",
      "전자제품 제조사"
    ],
    "model": "manufacturing",
    "subcategory": "전자부품",
    "searchKeywords": [
      "수동부품",
      "센서",
      "커넥터"
    ],
    "code": "TEC-05"
  },
  {
    "title": "첨단 생산기술 장비",
    "englishTitle": "Advanced Production Technology Equipment",
    "slug": "advanced-production-equipment",
    "stages": [
      "정밀부품·소재",
      "장비 설계",
      "가공·조립",
      "제어 소프트웨어",
      "설치·공정검증",
      "유지보수·부품",
      "제조업체"
    ],
    "model": "manufacturing",
    "subcategory": "생산장비",
    "searchKeywords": [
      "자동화 장비",
      "공정장비",
      "스마트 제조"
    ],
    "relatedIndustryIds": [
      "industrial-robotics-automation",
      "smart-factory",
      "machine-tools-industrial-tools"
    ],
    "code": "TEC-06"
  },
  {
    "title": "컴퓨터·서버·스토리지 하드웨어",
    "englishTitle": "Computer, Server & Storage Hardware",
    "slug": "computer-server-storage-hardware",
    "stages": [
      "반도체·전자부품",
      "보드·시스템 설계",
      "조립·통합",
      "서버·스토리지 제조",
      "채널·클라우드 공급",
      "기업·데이터센터"
    ],
    "model": "manufacturing",
    "subcategory": "컴퓨팅 하드웨어",
    "searchKeywords": [
      "서버",
      "스토리지",
      "PC"
    ],
    "relatedIndustryIds": [
      "ai-data-center",
      "cloud-computing"
    ],
    "code": "TEC-07"
  },
  {
    "title": "사무용 전자기기",
    "englishTitle": "Office Electronics",
    "slug": "office-electronics",
    "stages": [
      "전자부품·기구물",
      "제품 설계",
      "프린터·복합기 제조",
      "기업 채널 유통",
      "소모품·유지보수",
      "기업·공공기관"
    ],
    "model": "manufacturing",
    "subcategory": "사무기기",
    "searchKeywords": [
      "프린터",
      "복합기",
      "소모품"
    ],
    "code": "TEC-08"
  }
];

export const technologyBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "기술·IT",
    category: "기술·IT",
    priorityStart: 1000,
  },
  seeds,
);
