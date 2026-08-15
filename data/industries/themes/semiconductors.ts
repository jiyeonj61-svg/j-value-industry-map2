import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "반도체 팹리스·칩 설계",
    "englishTitle": "Fabless Semiconductors & Chip Design",
    "slug": "fabless-chip-design",
    "stages": [
      "시장·고객 요구",
      "반도체 IP·EDA",
      "아키텍처·회로 설계",
      "검증·테이프아웃",
      "파운드리 생산",
      "패키징·테스트",
      "OEM·클라우드 고객"
    ],
    "model": "technology",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "팹리스",
      "칩설계",
      "테이프아웃"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "semiconductor-ip-eda",
      "foundry",
      "ai-semiconductors"
    ],
    "code": "TH-SEMI-01"
  },
  {
    "title": "반도체 IP·EDA 소프트웨어",
    "englishTitle": "Semiconductor IP & EDA Software",
    "slug": "semiconductor-ip-eda",
    "stages": [
      "공정·설계 요구",
      "IP 블록 개발",
      "EDA 툴 개발",
      "설계·검증 워크플로",
      "라이선스·클라우드 배포",
      "업데이트·지원",
      "팹리스·IDM·파운드리"
    ],
    "model": "technology",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "EDA",
      "반도체IP",
      "설계자동화"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "fabless-chip-design",
      "foundry"
    ],
    "code": "TH-SEMI-02"
  },
  {
    "title": "파운드리",
    "englishTitle": "Semiconductor Foundry",
    "slug": "foundry",
    "stages": [
      "웨이퍼·가스·소재",
      "공정기술 개발",
      "마스크·수율 검증",
      "웨이퍼 제조",
      "계측·품질관리",
      "고객 웨이퍼 출하",
      "팹리스·IDM"
    ],
    "model": "manufacturing",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "파운드리",
      "웨이퍼팹",
      "공정노드"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "semiconductor-equipment",
      "semiconductor-materials",
      "fabless-chip-design"
    ],
    "code": "TH-SEMI-03"
  },
  {
    "title": "메모리 반도체",
    "englishTitle": "Memory Semiconductors",
    "slug": "memory-semiconductors",
    "stages": [
      "웨이퍼·소재",
      "셀·공정 설계",
      "DRAM·NAND 제조",
      "웨이퍼 테스트",
      "패키징·모듈",
      "OEM·데이터센터 공급",
      "서버·모바일·자동차"
    ],
    "model": "manufacturing",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "DRAM",
      "NAND",
      "메모리"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "hbm-memory",
      "semiconductor-equipment"
    ],
    "code": "TH-SEMI-04"
  },
  {
    "title": "반도체 소재·특수가스·화학재료",
    "englishTitle": "Semiconductor Materials, Specialty Gases & Chemicals",
    "slug": "semiconductor-materials",
    "stages": [
      "고순도 광물·화학원료",
      "정제·합성",
      "웨이퍼·포토·가스 생산",
      "초고순도 품질관리",
      "팹 인증·납품",
      "현장 공급·회수",
      "반도체 제조사"
    ],
    "model": "manufacturing",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "특수가스",
      "포토레지스트",
      "웨이퍼"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "industrial-gases",
      "semiconductor-equipment",
      "foundry"
    ],
    "code": "TH-SEMI-05"
  },
  {
    "title": "반도체 후공정·첨단패키징·테스트",
    "englishTitle": "Semiconductor Backend, Advanced Packaging & Testing",
    "slug": "semiconductor-backend-packaging-testing",
    "stages": [
      "웨이퍼 입고",
      "범핑·다이싱",
      "패키지 기판·인터포저",
      "2.5D·3D 조립",
      "열·전기 테스트",
      "모듈·시스템 통합",
      "칩설계사·OEM"
    ],
    "model": "manufacturing",
    "subcategory": "반도체 생태계",
    "searchKeywords": [
      "OSAT",
      "후공정",
      "테스트"
    ],
    "parentIndustryId": "semiconductors",
    "relatedIndustryIds": [
      "advanced-packaging",
      "hbm-memory",
      "semiconductor-substrates-pcb"
    ],
    "code": "TH-SEMI-06"
  },
  {
    "title": "반도체 기판·PCB",
    "englishTitle": "Semiconductor Substrates & PCB",
    "slug": "semiconductor-substrates-pcb",
    "stages": [
      "동박·수지·유리섬유",
      "기판·회로 설계",
      "적층·도금·식각",
      "미세배선·검사",
      "패키지·보드 조립",
      "OEM 납품",
      "반도체·전자기기 고객"
    ],
    "model": "manufacturing",
    "subcategory": "반도체·전자",
    "searchKeywords": [
      "PCB",
      "FC-BGA",
      "패키지기판"
    ],
    "parentIndustryId": "electronic-components",
    "relatedIndustryIds": [
      "semiconductor-backend-packaging-testing",
      "advanced-packaging"
    ],
    "code": "TH-SEMI-07"
  },
  {
    "title": "디스플레이·OLED",
    "englishTitle": "Displays & OLED",
    "slug": "display-oled",
    "stages": [
      "유리·유기재료·부품",
      "패널 설계",
      "TFT·발광층 공정",
      "봉지·모듈 조립",
      "검사·수율관리",
      "세트업체 납품",
      "스마트폰·TV·차량"
    ],
    "model": "manufacturing",
    "subcategory": "전자 생태계",
    "searchKeywords": [
      "OLED",
      "디스플레이",
      "패널"
    ],
    "parentIndustryId": "electronic-components",
    "relatedIndustryIds": [
      "consumer-electronics"
    ],
    "code": "TH-SEMI-08"
  },
  {
    "title": "광통신·광모듈",
    "englishTitle": "Optical Communications & Modules",
    "slug": "optical-communications",
    "stages": [
      "광반도체·레이저",
      "광소자 설계",
      "트랜시버·모듈 제조",
      "고속 테스트",
      "네트워크 장비 통합",
      "통신망·데이터센터 설치",
      "통신사·클라우드 고객"
    ],
    "model": "technology",
    "subcategory": "통신 인프라",
    "searchKeywords": [
      "광모듈",
      "트랜시버",
      "광통신"
    ],
    "parentIndustryId": "telecommunications-equipment",
    "relatedIndustryIds": [
      "ai-data-center",
      "space-satellite"
    ],
    "code": "TH-SEMI-09"
  }
];

export const semiconductorThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "반도체·전자 생태계",
    priorityStart: 4100,
  },
  seeds,
);
