import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "복합소재",
    "englishTitle": "Composite Materials",
    "slug": "composite-materials",
    "stages": [
      "탄소섬유·수지·보강재",
      "소재 설계",
      "프리프레그·성형",
      "경화·가공",
      "부품 인증·납품",
      "수리·재활용",
      "항공·자동차·산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "첨단소재",
    "searchKeywords": [
      "복합소재",
      "탄소섬유",
      "프리프레그"
    ],
    "code": "MAT-01"
  },
  {
    "title": "임업·산림",
    "englishTitle": "Forestry & Timberlands",
    "slug": "forestry-timberlands",
    "stages": [
      "산림 토지·묘목",
      "조림·육림",
      "벌목",
      "원목 선별·운송",
      "제재·펄프 공급",
      "재조림·탄소관리",
      "건설·제지 고객"
    ],
    "model": "resource",
    "subcategory": "산림자원",
    "searchKeywords": [
      "임업",
      "산림",
      "원목"
    ],
    "code": "MAT-02"
  },
  {
    "title": "펄프·제지",
    "englishTitle": "Pulp & Paper",
    "slug": "pulp-paper",
    "stages": [
      "목재·폐지",
      "칩·펄프 생산",
      "제지·코팅",
      "절단·포장",
      "도매·인쇄·포장 공급",
      "회수·재활용",
      "출판·소비재 고객"
    ],
    "model": "manufacturing",
    "subcategory": "제지",
    "searchKeywords": [
      "펄프",
      "종이",
      "제지"
    ],
    "code": "MAT-03"
  },
  {
    "title": "섬유소재",
    "englishTitle": "Textile Materials",
    "slug": "textile-materials",
    "stages": [
      "면화·합성섬유 원료",
      "방사",
      "직조·편직",
      "염색·가공",
      "원단 유통",
      "의류·산업재 제조",
      "브랜드·소비자"
    ],
    "model": "manufacturing",
    "subcategory": "섬유",
    "searchKeywords": [
      "원단",
      "섬유",
      "방사"
    ],
    "code": "MAT-04"
  },
  {
    "title": "종합광업",
    "englishTitle": "Diversified Mining",
    "slug": "diversified-mining",
    "stages": [
      "광구·탐사권",
      "탐사·매장량 평가",
      "광산 개발",
      "채굴",
      "선광·정련",
      "물류·판매",
      "금속·산업 고객"
    ],
    "model": "resource",
    "subcategory": "광업",
    "searchKeywords": [
      "광산",
      "채굴",
      "금속"
    ],
    "relatedIndustryIds": [
      "critical-minerals-rare-earths"
    ],
    "code": "MAT-05"
  },
  {
    "title": "철강",
    "englishTitle": "Steel",
    "slug": "steel",
    "stages": [
      "철광석·원료탄·스크랩",
      "제선·환원",
      "제강",
      "압연·도금",
      "서비스센터·유통",
      "가공·용접",
      "건설·자동차·기계 고객"
    ],
    "model": "resource",
    "subcategory": "금속",
    "searchKeywords": [
      "철강",
      "열연",
      "냉연"
    ],
    "code": "MAT-06"
  },
  {
    "title": "금속가공",
    "englishTitle": "Metal Fabrication",
    "slug": "metal-fabrication",
    "stages": [
      "강재·비철금속",
      "절단·성형",
      "기계가공·용접",
      "표면처리",
      "부품·구조물 조립",
      "OEM 납품",
      "건설·기계 고객"
    ],
    "model": "manufacturing",
    "subcategory": "금속",
    "searchKeywords": [
      "금속가공",
      "용접",
      "판금"
    ],
    "code": "MAT-07"
  },
  {
    "title": "알루미늄",
    "englishTitle": "Aluminum",
    "slug": "aluminum",
    "stages": [
      "보크사이트",
      "알루미나 정련",
      "전해제련",
      "주조·압연·압출",
      "유통·가공",
      "재활용",
      "자동차·포장·건설 고객"
    ],
    "model": "resource",
    "subcategory": "비철금속",
    "searchKeywords": [
      "알루미늄",
      "보크사이트",
      "압연"
    ],
    "code": "MAT-08"
  },
  {
    "title": "구리",
    "englishTitle": "Copper",
    "slug": "copper",
    "stages": [
      "광산 탐사",
      "채굴",
      "선광",
      "제련·정련",
      "동판·전선 가공",
      "유통·재활용",
      "전력·전자·건설 고객"
    ],
    "model": "resource",
    "subcategory": "비철금속",
    "searchKeywords": [
      "구리",
      "동광",
      "전선"
    ],
    "code": "MAT-09"
  },
  {
    "title": "비철금속",
    "englishTitle": "Non-Ferrous Metals",
    "slug": "nonferrous-metals",
    "stages": [
      "광석·스크랩",
      "채굴·회수",
      "제련·정련",
      "합금·주조",
      "압연·가공",
      "유통·재활용",
      "전자·자동차·산업 고객"
    ],
    "model": "resource",
    "subcategory": "비철금속",
    "searchKeywords": [
      "비철금속",
      "아연",
      "납"
    ],
    "code": "MAT-10"
  },
  {
    "title": "다이아몬드·보석",
    "englishTitle": "Diamonds & Gemstones",
    "slug": "diamonds-gemstones",
    "stages": [
      "광산·원석 조달",
      "채굴·선별",
      "절단·연마",
      "감정·등급",
      "도매·보석세팅",
      "리테일·경매",
      "소비자·수집가"
    ],
    "model": "resource",
    "subcategory": "귀금속",
    "searchKeywords": [
      "다이아몬드",
      "보석",
      "감정"
    ],
    "code": "MAT-11"
  },
  {
    "title": "금광",
    "englishTitle": "Gold Mining",
    "slug": "gold-mining",
    "stages": [
      "광구·탐사",
      "매장량 평가",
      "광산 개발",
      "채굴·파쇄",
      "침출·제련",
      "금 판매·헤지",
      "중앙은행·투자자·산업 고객"
    ],
    "model": "resource",
    "subcategory": "귀금속",
    "searchKeywords": [
      "금광",
      "금",
      "광산"
    ],
    "code": "MAT-12"
  },
  {
    "title": "백금·귀금속",
    "englishTitle": "Platinum & Precious Metals",
    "slug": "platinum-precious-metals",
    "stages": [
      "광구·탐사",
      "채굴",
      "선광",
      "제련·분리",
      "금속 판매·재활용",
      "촉매·보석 가공",
      "자동차·산업·투자자"
    ],
    "model": "resource",
    "subcategory": "귀금속",
    "searchKeywords": [
      "백금",
      "팔라듐",
      "귀금속"
    ],
    "code": "MAT-13"
  },
  {
    "title": "종합화학",
    "englishTitle": "Diversified Chemicals",
    "slug": "diversified-chemicals",
    "stages": [
      "원유·가스·광물 원료",
      "기초원료 생산",
      "중간체·폴리머",
      "특수제품 배합",
      "산업·소비재 유통",
      "기술지원·재활용",
      "다양한 제조 고객"
    ],
    "model": "manufacturing",
    "subcategory": "화학",
    "searchKeywords": [
      "화학",
      "종합화학",
      "폴리머"
    ],
    "code": "MAT-14"
  },
  {
    "title": "기초화학·합성섬유",
    "englishTitle": "Basic Chemicals & Synthetic Fibers",
    "slug": "basic-chemicals-synthetic-fibers",
    "stages": [
      "나프타·가스·염류",
      "크래킹·기초화학",
      "모노머·중간체",
      "수지·합성섬유",
      "대량 저장·운송",
      "제조업체 공급",
      "포장·섬유·건설 고객"
    ],
    "model": "resource",
    "subcategory": "화학",
    "searchKeywords": [
      "기초화학",
      "합성섬유",
      "석유화학"
    ],
    "code": "MAT-15"
  },
  {
    "title": "비료",
    "englishTitle": "Fertilizers",
    "slug": "fertilizers",
    "stages": [
      "천연가스·인광석·칼륨광",
      "암모니아·산 생산",
      "질소·인산·칼륨 비료",
      "혼합·과립",
      "농자재 유통",
      "농가 사용",
      "작물·식품 공급망"
    ],
    "model": "resource",
    "subcategory": "농업소재",
    "searchKeywords": [
      "비료",
      "암모니아",
      "농자재"
    ],
    "code": "MAT-16"
  },
  {
    "title": "특수화학",
    "englishTitle": "Specialty Chemicals",
    "slug": "specialty-chemicals",
    "stages": [
      "정밀 원료",
      "응용 R&D",
      "배합·합성",
      "소량 다품종 생산",
      "고객 인증·기술지원",
      "장기공급·유통",
      "반도체·자동차·소비재 고객"
    ],
    "model": "manufacturing",
    "subcategory": "화학",
    "searchKeywords": [
      "특수화학",
      "첨가제",
      "정밀화학"
    ],
    "code": "MAT-17"
  }
];

export const materialsBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "기초소재",
    category: "기초소재·광업",
    priorityStart: 2900,
  },
  seeds,
);
