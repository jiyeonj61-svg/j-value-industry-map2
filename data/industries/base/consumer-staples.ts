import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "맥주",
    "englishTitle": "Beer",
    "slug": "beer",
    "stages": [
      "보리·홉·물",
      "맥아·양조",
      "숙성·여과",
      "캔·병 포장",
      "주류 도매·유통",
      "소매·외식 판매",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "음료",
    "searchKeywords": [
      "맥주",
      "양조",
      "주류"
    ],
    "code": "CST-01"
  },
  {
    "title": "증류주·와인",
    "englishTitle": "Spirits & Wine",
    "slug": "spirits-wine",
    "stages": [
      "곡물·포도",
      "발효·증류",
      "숙성·블렌딩",
      "병입·브랜드",
      "주류 도매",
      "소매·외식·면세",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "음료",
    "searchKeywords": [
      "와인",
      "위스키",
      "증류주"
    ],
    "code": "CST-02"
  },
  {
    "title": "탄산음료·비알코올 음료",
    "englishTitle": "Soft Drinks & Non-Alcoholic Beverages",
    "slug": "soft-drinks-nonalcoholic-beverages",
    "stages": [
      "감미료·원액·물",
      "제품개발·농축액",
      "병입·캔 생산",
      "물류·유통",
      "소매·외식 채널",
      "마케팅·냉장설비",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "음료",
    "searchKeywords": [
      "탄산음료",
      "생수",
      "에너지음료"
    ],
    "code": "CST-03"
  },
  {
    "title": "농업·축산·수산·플랜테이션",
    "englishTitle": "Agriculture, Livestock, Fisheries & Plantations",
    "slug": "agriculture-livestock-fisheries-plantations",
    "stages": [
      "종자·사료·치어",
      "토지·농장·양식장",
      "재배·사육·양식",
      "수확·도축·선별",
      "저장·도매",
      "가공업체·소매",
      "소비자"
    ],
    "model": "resource",
    "subcategory": "농수축산",
    "searchKeywords": [
      "농업",
      "축산",
      "수산",
      "플랜테이션"
    ],
    "code": "CST-04"
  },
  {
    "title": "가공식품·포장식품",
    "englishTitle": "Processed & Packaged Foods",
    "slug": "processed-packaged-foods",
    "stages": [
      "농수산 원재료",
      "배합·가공",
      "조리·살균",
      "포장·품질관리",
      "도매·리테일",
      "브랜드·프로모션",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "식품",
    "searchKeywords": [
      "가공식품",
      "포장식품",
      "식품브랜드"
    ],
    "code": "CST-05"
  },
  {
    "title": "과일·곡물 가공",
    "englishTitle": "Fruit & Grain Processing",
    "slug": "fruit-grain-processing",
    "stages": [
      "과일·곡물 조달",
      "세척·선별",
      "제분·압착·건조",
      "원료·제품 포장",
      "식품업체·도매 유통",
      "소매·외식 공급",
      "소비자"
    ],
    "model": "manufacturing",
    "subcategory": "식품 원료",
    "searchKeywords": [
      "제분",
      "과일가공",
      "곡물"
    ],
    "code": "CST-06"
  },
  {
    "title": "설탕",
    "englishTitle": "Sugar",
    "slug": "sugar",
    "stages": [
      "사탕수수·사탕무",
      "수확·운송",
      "압착·정제",
      "결정화·포장",
      "원료 도매",
      "식품·음료 제조",
      "소비자"
    ],
    "model": "resource",
    "subcategory": "식품 원료",
    "searchKeywords": [
      "설탕",
      "사탕수수",
      "감미료"
    ],
    "code": "CST-07"
  },
  {
    "title": "담배",
    "englishTitle": "Tobacco",
    "slug": "tobacco",
    "stages": [
      "담뱃잎 재배",
      "건조·가공",
      "제품 제조",
      "포장·세금납부",
      "도매·소매 유통",
      "브랜드·가격관리",
      "성인 소비자"
    ],
    "model": "consumer",
    "subcategory": "담배",
    "searchKeywords": [
      "담배",
      "니코틴",
      "궐련"
    ],
    "code": "CST-08"
  },
  {
    "title": "식품 도소매",
    "englishTitle": "Food Wholesale & Retail",
    "slug": "food-wholesale-retail",
    "stages": [
      "농가·식품 제조사",
      "도매 매입·집하",
      "저온·상온 물류",
      "매장·온라인 진열",
      "가격·프로모션",
      "판매·재고·폐기관리",
      "가정·외식업체"
    ],
    "model": "consumer",
    "subcategory": "식품 유통",
    "searchKeywords": [
      "식품유통",
      "슈퍼마켓",
      "식자재"
    ],
    "description": "농가와 식품 제조사에서 상품을 집하해 상온·저온 물류와 매장·온라인 채널을 통해 가정과 외식업체에 공급하는 필수 유통 산업입니다.",
    "investorQuestion": "낮은 상품 마진 속에서도 물류밀도·구매력·재고회전·회원데이터로 꾸준한 현금흐름을 만드는 유통사는 누구인가?",
    "pricingPower": "대규모 구매협상력, 촘촘한 물류망, 신선식품 운영 노하우와 높은 지역 점유율·회원 충성도",
    "bottleneck": "냉장물류·점포입지, 신선도와 폐기율, 공급업체 집중, 인건비·운송비와 가격 규제",
    "profitTrap": "매출 확대를 위해 점포와 재고를 늘리지만 회전율이 낮고 판촉·폐기·배송비를 소비자에게 전가하지 못하는 사업자",
    "leadingIndicators": [
      "동일점포 매출·객단가",
      "재고회전·폐기율",
      "식품물가·물류비·매입마진"
    ],
    "code": "CST-09"
  },
  {
    "title": "약국·드럭스토어",
    "englishTitle": "Pharmacies & Drugstores",
    "slug": "pharmacies-drugstores",
    "stages": [
      "제약사·생활용품사",
      "의약품 도매",
      "처방전·고객 유입",
      "조제·판매",
      "보험청구·결제",
      "건강·뷰티 부가판매",
      "환자·소비자"
    ],
    "model": "consumer",
    "subcategory": "소매",
    "searchKeywords": [
      "약국",
      "드럭스토어",
      "의약품유통"
    ],
    "code": "CST-10"
  },
  {
    "title": "개인생활용품",
    "englishTitle": "Personal Care Products",
    "slug": "personal-care-products",
    "stages": [
      "화학·천연 원료",
      "제품·처방 개발",
      "제조·충전",
      "브랜드·마케팅",
      "도소매·온라인",
      "재구매·신제품",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "생활용품",
    "searchKeywords": [
      "퍼스널케어",
      "위생용품",
      "생활용품"
    ],
    "code": "CST-11"
  },
  {
    "title": "세제·휴지 등 비내구성 가정용품",
    "englishTitle": "Household Non-Durables",
    "slug": "household-nondurables",
    "stages": [
      "펄프·화학 원료",
      "제품 설계·배합",
      "대량 제조",
      "포장·물류",
      "대형 유통·온라인",
      "판촉·재구매",
      "가정 고객"
    ],
    "model": "consumer",
    "subcategory": "생활용품",
    "searchKeywords": [
      "세제",
      "휴지",
      "가정용품"
    ],
    "code": "CST-12"
  },
  {
    "title": "기타 필수소비재",
    "englishTitle": "Other Consumer Staples",
    "slug": "other-consumer-staples",
    "stages": [
      "필수 원재료",
      "제품 기획",
      "생산·품질관리",
      "도매·물류",
      "소매·온라인",
      "반복구매·브랜드관리",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "필수소비재",
    "searchKeywords": [
      "필수소비재",
      "생활필수품"
    ],
    "code": "CST-13"
  }
];

export const consumerStaplesBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "필수소비재",
    category: "필수소비재",
    priorityStart: 2200,
  },
  seeds,
);
