import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "전자상거래·풀필먼트",
    "englishTitle": "E-Commerce & Fulfillment",
    "slug": "ecommerce-fulfillment",
    "stages": [
      "판매자·상품 소싱",
      "온라인 검색·마케팅",
      "주문·결제",
      "창고·재고관리",
      "피킹·포장·배송",
      "반품·고객데이터",
      "소비자·브랜드"
    ],
    "model": "platform",
    "subcategory": "소비·플랫폼 혁신",
    "searchKeywords": [
      "이커머스",
      "풀필먼트",
      "전자상거래"
    ],
    "relatedIndustryIds": [
      "logistics-warehouse-automation",
      "parcel-express",
      "payments-platforms"
    ],
    "code": "TH-CON-01"
  },
  {
    "title": "블록체인·가상자산 인프라",
    "englishTitle": "Blockchain & Digital Asset Infrastructure",
    "slug": "blockchain-crypto-infrastructure",
    "stages": [
      "프로토콜·토큰 설계",
      "검증자·노드",
      "지갑·수탁",
      "거래소·브로커",
      "결제·정산·스테이블코인",
      "규제·보안·데이터",
      "개인·기관·개발자"
    ],
    "model": "platform",
    "subcategory": "금융 혁신",
    "searchKeywords": [
      "블록체인",
      "가상자산",
      "암호화폐"
    ],
    "code": "TH-CON-02"
  },
  {
    "title": "화장품 ODM·OEM",
    "englishTitle": "Cosmetics ODM & OEM",
    "slug": "cosmetics-odm-oem",
    "stages": [
      "브랜드 제품기획",
      "원료·용기 소싱",
      "처방 R&D",
      "ODM·OEM 생산",
      "품질·규제 인증",
      "브랜드 납품·출시",
      "소비자"
    ],
    "model": "manufacturing",
    "subcategory": "소비재 제조",
    "searchKeywords": [
      "화장품ODM",
      "OEM",
      "뷰티제조"
    ],
    "parentIndustryId": "cosmetics",
    "code": "TH-CON-03"
  },
  {
    "title": "음악·K-POP·공연산업",
    "englishTitle": "Music, K-Pop & Live Entertainment",
    "slug": "music-kpop-live-entertainment",
    "stages": [
      "아티스트·IP 발굴",
      "트레이닝·음원 제작",
      "유통·스트리밍",
      "팬덤·마케팅",
      "콘서트·투어",
      "굿즈·광고·라이선스",
      "팬·플랫폼·브랜드"
    ],
    "model": "media",
    "subcategory": "콘텐츠 혁신",
    "searchKeywords": [
      "K-POP",
      "음악",
      "공연"
    ],
    "code": "TH-CON-04"
  },
  {
    "title": "게임·e스포츠",
    "englishTitle": "Games & Esports",
    "slug": "games-esports",
    "stages": [
      "게임 IP·개발",
      "퍼블리싱·플랫폼",
      "라이브 운영",
      "선수·리그·대회",
      "스트리밍·커뮤니티",
      "아이템·광고·스폰서",
      "게이머·팬덤"
    ],
    "model": "media",
    "subcategory": "콘텐츠 혁신",
    "searchKeywords": [
      "e스포츠",
      "게임",
      "리그"
    ],
    "parentIndustryId": "video-games-electronic-entertainment",
    "code": "TH-CON-05"
  },
  {
    "title": "OTT·스트리밍·웹툰·크리에이터 경제",
    "englishTitle": "OTT, Streaming, Webtoons & Creator Economy",
    "slug": "ott-streaming-creator-economy",
    "stages": [
      "창작자·IP",
      "제작·편집",
      "플랫폼 유통·추천",
      "구독·광고·후원",
      "팬 커뮤니티",
      "판권·커머스·라이선스",
      "시청자·독자·브랜드"
    ],
    "model": "media",
    "subcategory": "콘텐츠 혁신",
    "searchKeywords": [
      "OTT",
      "스트리밍",
      "웹툰",
      "크리에이터"
    ],
    "code": "TH-CON-06"
  }
];

export const consumerPlatformThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "소비·콘텐츠·금융 혁신",
    priorityStart: 4800,
  },
  seeds,
);
