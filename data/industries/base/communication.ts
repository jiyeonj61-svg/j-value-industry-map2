import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "통신장비",
    "englishTitle": "Telecommunications Equipment",
    "slug": "telecommunications-equipment",
    "stages": [
      "반도체·광부품",
      "무선·유선 장비 설계",
      "기지국·라우터 제조",
      "통신사 인증",
      "망 구축·유지보수",
      "통신사업자·기업"
    ],
    "model": "manufacturing",
    "subcategory": "통신 인프라",
    "searchKeywords": [
      "5G",
      "라우터",
      "기지국"
    ],
    "code": "COM-01"
  },
  {
    "title": "케이블TV·유료방송",
    "englishTitle": "Cable TV & Pay Television",
    "slug": "cable-pay-tv",
    "stages": [
      "콘텐츠 제작·구매",
      "채널 편성",
      "케이블·위성 전송망",
      "가입자 유치",
      "셋톱박스·고객관리",
      "가정·기업 시청자"
    ],
    "model": "media",
    "subcategory": "방송 플랫폼",
    "searchKeywords": [
      "유료방송",
      "케이블",
      "셋톱박스"
    ],
    "code": "COM-02"
  },
  {
    "title": "유선·무선 통신서비스",
    "englishTitle": "Fixed & Wireless Telecommunications Services",
    "slug": "fixed-wireless-telecom-services",
    "stages": [
      "주파수·망 자산",
      "기지국·광케이블 구축",
      "가입자 유치",
      "음성·데이터 서비스",
      "과금·고객관리",
      "개인·기업 고객"
    ],
    "model": "utility",
    "subcategory": "통신서비스",
    "searchKeywords": [
      "이동통신",
      "유선통신",
      "통신사"
    ],
    "code": "COM-03"
  }
];

export const communicationBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "통신",
    category: "통신",
    priorityStart: 1100,
  },
  seeds,
);
