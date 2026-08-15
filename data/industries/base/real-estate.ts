import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "부동산 보유·개발",
    "englishTitle": "Real Estate Ownership & Development",
    "slug": "real-estate-ownership-development",
    "stages": [
      "자본·토지 조달",
      "기획·인허가",
      "설계·시공",
      "분양·임대 마케팅",
      "자산 운영",
      "매각·재투자",
      "입주자·투자자"
    ],
    "model": "reit",
    "subcategory": "부동산 개발",
    "searchKeywords": [
      "부동산개발",
      "디벨로퍼",
      "임대"
    ],
    "code": "REA-01"
  },
  {
    "title": "부동산 중개·관리·서비스",
    "englishTitle": "Real Estate Brokerage, Management & Services",
    "slug": "real-estate-brokerage-management-services",
    "stages": [
      "매물·소유주 확보",
      "수요자 유치",
      "중개·평가",
      "계약·거래",
      "시설·임대 관리",
      "수수료·관리보수",
      "임차인·소유주"
    ],
    "model": "service",
    "subcategory": "부동산 서비스",
    "searchKeywords": [
      "부동산중개",
      "자산관리",
      "프로퍼티 매니지먼트"
    ],
    "code": "REA-02"
  },
  {
    "title": "복합형 REIT",
    "englishTitle": "Diversified REIT",
    "slug": "diversified-reit",
    "stages": [
      "주식·채권 조달",
      "다양한 부동산 취득",
      "개발·리노베이션",
      "임차인 유치",
      "운영·임대료 회수",
      "자산매각·재투자",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "복합형 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠"
    ],
    "code": "REA-03"
  },
  {
    "title": "헬스케어 REIT",
    "englishTitle": "Healthcare REIT",
    "slug": "healthcare-reit",
    "stages": [
      "주식·채권 조달",
      "병원·요양시설 취득",
      "운영사 계약",
      "시설 투자·관리",
      "임대료 회수",
      "자산 재배치",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "헬스케어 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "요양시설"
    ],
    "code": "REA-04"
  },
  {
    "title": "호텔·숙박 REIT",
    "englishTitle": "Hotel & Lodging REIT",
    "slug": "hotel-lodging-reit",
    "stages": [
      "주식·차입 조달",
      "호텔 자산 취득",
      "브랜드·운영사 계약",
      "객실·F&B 운영",
      "운영이익·임대료 회수",
      "리노베이션·매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "호텔 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "호텔"
    ],
    "code": "REA-05"
  },
  {
    "title": "산업·물류 REIT",
    "englishTitle": "Industrial & Logistics REIT",
    "slug": "industrial-logistics-reit",
    "stages": [
      "주식·채권 조달",
      "물류센터·공장 취득",
      "개발·임차인 맞춤설계",
      "임차인 유치",
      "임대료·운영관리",
      "확장·자산매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "물류 리츠",
      "산업 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "물류센터"
    ],
    "code": "REA-06"
  },
  {
    "title": "인프라 REIT",
    "englishTitle": "Infrastructure REIT",
    "slug": "infrastructure-reit",
    "stages": [
      "자본 조달",
      "통신탑·에너지·운송 자산 취득",
      "장기계약 체결",
      "시설 운영·유지보수",
      "사용료·임대료 회수",
      "증설·재투자",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "인프라 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "인프라"
    ],
    "code": "REA-07"
  },
  {
    "title": "오피스 REIT",
    "englishTitle": "Office REIT",
    "slug": "office-reit",
    "stages": [
      "주식·채권 조달",
      "오피스 취득·개발",
      "임차인 유치",
      "시설·공용공간 운영",
      "임대료·관리비 회수",
      "재계약·자산매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "오피스 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "오피스"
    ],
    "code": "REA-08"
  },
  {
    "title": "주거 REIT",
    "englishTitle": "Residential REIT",
    "slug": "residential-reit",
    "stages": [
      "주식·채권 조달",
      "아파트·주택 취득",
      "임차인 모집",
      "주거시설 운영",
      "임대료 회수",
      "리노베이션·개발",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "주거 리츠",
      "아파트 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "아파트"
    ],
    "code": "REA-09"
  },
  {
    "title": "리테일·쇼핑몰 REIT",
    "englishTitle": "Retail & Shopping Center REIT",
    "slug": "retail-shopping-center-reit",
    "stages": [
      "주식·채권 조달",
      "쇼핑몰·리테일 자산 취득",
      "테넌트 믹스 설계",
      "매장 임대·운영",
      "기본·매출연동 임대료",
      "리노베이션·매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "리테일 리츠",
      "쇼핑몰 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "쇼핑몰"
    ],
    "code": "REA-10"
  },
  {
    "title": "셀프스토리지 REIT",
    "englishTitle": "Self-Storage REIT",
    "slug": "self-storage-reit",
    "stages": [
      "자본 조달",
      "보관시설 취득·개발",
      "지역 마케팅",
      "유닛 임대·가격관리",
      "운영·보안",
      "임대료 회수·증설",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "셀프스토리지 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "보관시설"
    ],
    "code": "REA-11"
  },
  {
    "title": "산림·목재 REIT",
    "englishTitle": "Timber REIT",
    "slug": "timber-reit",
    "stages": [
      "자본 조달",
      "산림 토지 취득",
      "조림·육림",
      "벌목·목재 판매",
      "토지 임대·환경가치",
      "재조림·자산매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "산림 리츠",
      "목재 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "산림"
    ],
    "code": "REA-12"
  },
  {
    "title": "기타 특수 REIT",
    "englishTitle": "Specialty REIT",
    "slug": "specialty-reit",
    "stages": [
      "자본 조달",
      "특수목적 자산 취득",
      "운영사·임차인 계약",
      "시설 운영",
      "임대료·사용료 회수",
      "재투자·자산매각",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "지분형 REIT",
    "aliases": [
      "특수 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "특수부동산"
    ],
    "code": "REA-13"
  }
];

export const realEstateBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "부동산",
    category: "부동산",
    priorityStart: 1500,
  },
  seeds,
);
