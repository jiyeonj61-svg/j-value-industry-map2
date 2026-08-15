import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "종합건설",
    "englishTitle": "General Construction",
    "slug": "general-construction",
    "stages": [
      "수주·자본조달",
      "설계·인허가",
      "자재·하도급 조달",
      "현장 시공",
      "공정·원가 관리",
      "준공·하자보수",
      "발주처·사용자"
    ],
    "model": "service",
    "subcategory": "건설",
    "searchKeywords": [
      "건설사",
      "시공",
      "수주"
    ],
    "code": "IND-01"
  },
  {
    "title": "엔지니어링·EPC·플랜트 시공",
    "englishTitle": "Engineering, EPC & Plant Construction",
    "slug": "engineering-epc-plant-construction",
    "stages": [
      "발주처 타당성검토",
      "기본·상세설계",
      "장비·자재 조달",
      "플랜트 시공",
      "시운전·성능보증",
      "유지보수·증설",
      "에너지·산업 고객"
    ],
    "model": "service",
    "subcategory": "건설·플랜트",
    "searchKeywords": [
      "EPC",
      "플랜트",
      "엔지니어링"
    ],
    "code": "IND-02"
  },
  {
    "title": "지붕재·벽체·배관 등 건축제품",
    "englishTitle": "Roofing, Wall, Plumbing & Building Products",
    "slug": "building-products-roofing-wall-plumbing",
    "stages": [
      "금속·수지·목재",
      "제품 설계·규격인증",
      "가공·제조",
      "건자재 유통",
      "현장 설치",
      "보수·교체",
      "건설사·건물주"
    ],
    "model": "manufacturing",
    "subcategory": "건축제품",
    "searchKeywords": [
      "지붕재",
      "배관",
      "벽체"
    ],
    "code": "IND-03"
  },
  {
    "title": "HVAC·냉난방·건물 기후제어",
    "englishTitle": "HVAC & Building Climate Control",
    "slug": "hvac-building-climate-control",
    "stages": [
      "금속·압축기·냉매",
      "시스템 설계",
      "장비 제조",
      "건물 설계·납품",
      "설치·시운전",
      "유지보수·교체",
      "건물주·데이터센터"
    ],
    "model": "manufacturing",
    "subcategory": "건물설비",
    "searchKeywords": [
      "HVAC",
      "냉난방",
      "공조"
    ],
    "relatedIndustryIds": [
      "ai-data-center"
    ],
    "code": "IND-04"
  },
  {
    "title": "시멘트",
    "englishTitle": "Cement",
    "slug": "cement",
    "stages": [
      "석회석·점토 채굴",
      "원료 분쇄·혼합",
      "클링커 소성",
      "시멘트 분쇄",
      "벌크·포장 물류",
      "레미콘·건설 공급",
      "인프라·주택 수요"
    ],
    "model": "resource",
    "subcategory": "건축자재",
    "searchKeywords": [
      "시멘트",
      "클링커",
      "레미콘"
    ],
    "code": "IND-05"
  },
  {
    "title": "기타 건축자재",
    "englishTitle": "Other Building Materials",
    "slug": "other-building-materials",
    "stages": [
      "광물·목재·화학원료",
      "제품 설계",
      "가공·제조",
      "도매·건자재 유통",
      "현장 납품",
      "설치·보수",
      "건설사·소비자"
    ],
    "model": "manufacturing",
    "subcategory": "건축자재",
    "searchKeywords": [
      "건자재",
      "건축소재"
    ],
    "code": "IND-06"
  },
  {
    "title": "항공우주",
    "englishTitle": "Aerospace",
    "slug": "aerospace",
    "stages": [
      "합금·복합소재·전자부품",
      "기체·엔진 설계",
      "부품 제조",
      "최종 조립·시험",
      "인증·납품",
      "정비·부품·서비스",
      "항공사·정부·우주고객"
    ],
    "model": "manufacturing",
    "subcategory": "항공우주",
    "searchKeywords": [
      "항공기",
      "우주",
      "엔진"
    ],
    "relatedIndustryIds": [
      "space-satellite",
      "aircraft-mro"
    ],
    "code": "IND-07"
  },
  {
    "title": "방위산업",
    "englishTitle": "Defense",
    "slug": "defense",
    "stages": [
      "정부 예산·요구성능",
      "연구개발·체계설계",
      "부품·탄약 조달",
      "무기체계 생산",
      "시험평가·인증",
      "납품·군수지원",
      "정부·군"
    ],
    "model": "manufacturing",
    "subcategory": "방산",
    "searchKeywords": [
      "방산",
      "무기",
      "국방"
    ],
    "relatedIndustryIds": [
      "defense-electronics-guided-weapons"
    ],
    "code": "IND-08"
  },
  {
    "title": "전기부품",
    "englishTitle": "Electrical Components",
    "slug": "electrical-components",
    "stages": [
      "구리·철강·절연재",
      "부품 설계",
      "스위치·배선·모터부품 제조",
      "모듈·판넬 조립",
      "산업유통·OEM 납품",
      "설치·교체",
      "전기장비·건설 고객"
    ],
    "model": "manufacturing",
    "subcategory": "전기장비",
    "searchKeywords": [
      "전기부품",
      "스위치",
      "배선"
    ],
    "code": "IND-09"
  },
  {
    "title": "산업용 제어·필터 장비",
    "englishTitle": "Industrial Control & Filtration Equipment",
    "slug": "industrial-control-filtration-equipment",
    "stages": [
      "센서·밸브·필터소재",
      "시스템 설계",
      "제어·필터 장비 제조",
      "공정 통합·설치",
      "모니터링·소모품",
      "유지보수",
      "제조·에너지 고객"
    ],
    "model": "manufacturing",
    "subcategory": "공정장비",
    "searchKeywords": [
      "제어장비",
      "필터",
      "공정제어"
    ],
    "code": "IND-10"
  },
  {
    "title": "계측기·미터·센서",
    "englishTitle": "Instruments, Meters & Sensors",
    "slug": "instruments-meters-sensors",
    "stages": [
      "반도체·정밀소재",
      "센서·계측 설계",
      "부품 제조",
      "교정·인증",
      "산업·유틸리티 납품",
      "소프트웨어·유지보수",
      "공장·연구기관"
    ],
    "model": "technology",
    "subcategory": "계측",
    "searchKeywords": [
      "센서",
      "계측기",
      "미터"
    ],
    "code": "IND-11"
  },
  {
    "title": "오염방지·환경장비",
    "englishTitle": "Pollution Control & Environmental Equipment",
    "slug": "pollution-control-equipment",
    "stages": [
      "필터·촉매·화학소재",
      "환경규제·공정진단",
      "장비·시스템 설계",
      "제조·설치",
      "오염물 처리·모니터링",
      "소모품·유지보수",
      "공장·지자체"
    ],
    "model": "manufacturing",
    "subcategory": "환경장비",
    "searchKeywords": [
      "환경설비",
      "오염방지",
      "배출저감"
    ],
    "relatedIndustryIds": [
      "waste-management",
      "carbon-capture-utilization-storage"
    ],
    "code": "IND-12"
  },
  {
    "title": "기타 산업용 전기·전자장비",
    "englishTitle": "Other Industrial Electrical & Electronic Equipment",
    "slug": "other-industrial-electrical-electronic-equipment",
    "stages": [
      "전자부품·금속",
      "제품·회로 설계",
      "장비 제조",
      "시스템 통합",
      "산업유통·납품",
      "유지보수·교체",
      "산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "산업 전자",
    "searchKeywords": [
      "산업전자",
      "전기장비"
    ],
    "code": "IND-13"
  },
  {
    "title": "복합기업·산업재 지주회사",
    "englishTitle": "Industrial Conglomerates & Holding Companies",
    "slug": "industrial-conglomerates-holding-companies",
    "stages": [
      "자본·사업 포트폴리오",
      "자회사 인수·설립",
      "사업 운영·공유서비스",
      "현금흐름 회수",
      "자본배분·M&A",
      "분할·매각·배당",
      "주주"
    ],
    "model": "finance",
    "subcategory": "복합기업",
    "searchKeywords": [
      "복합기업",
      "산업지주",
      "콩글로머리트"
    ],
    "code": "IND-14"
  },
  {
    "title": "페인트·코팅",
    "englishTitle": "Paints & Coatings",
    "slug": "paints-coatings",
    "stages": [
      "수지·안료·용제",
      "배합·제품개발",
      "혼합·충전",
      "품질·규제검사",
      "산업·건축 유통",
      "도장·보수",
      "건설·자동차·산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "화학제품",
    "searchKeywords": [
      "페인트",
      "코팅",
      "도료"
    ],
    "code": "IND-15"
  },
  {
    "title": "플라스틱 제품",
    "englishTitle": "Plastic Products",
    "slug": "plastic-products",
    "stages": [
      "석유화학 수지",
      "컴파운딩·설계",
      "사출·압출·성형",
      "후가공·조립",
      "OEM·유통",
      "회수·재활용",
      "포장·자동차·소비재 고객"
    ],
    "model": "manufacturing",
    "subcategory": "소재제품",
    "searchKeywords": [
      "플라스틱",
      "사출",
      "수지"
    ],
    "code": "IND-16"
  },
  {
    "title": "유리",
    "englishTitle": "Glass",
    "slug": "glass",
    "stages": [
      "규사·소다회",
      "용해·성형",
      "열처리·코팅",
      "가공·절단",
      "건축·자동차 유통",
      "설치·교체",
      "건설·자동차·전자 고객"
    ],
    "model": "manufacturing",
    "subcategory": "소재제품",
    "searchKeywords": [
      "유리",
      "판유리",
      "특수유리"
    ],
    "code": "IND-17"
  },
  {
    "title": "포장재·용기",
    "englishTitle": "Packaging & Containers",
    "slug": "packaging-containers",
    "stages": [
      "펄프·금속·수지·유리",
      "포장 설계",
      "용기·필름 제조",
      "인쇄·라벨링",
      "식품·소비재 납품",
      "회수·재활용",
      "브랜드·소비자"
    ],
    "model": "manufacturing",
    "subcategory": "포장",
    "searchKeywords": [
      "포장재",
      "용기",
      "캔"
    ],
    "code": "IND-18"
  },
  {
    "title": "일반 산업기계",
    "englishTitle": "General Industrial Machinery",
    "slug": "general-industrial-machinery",
    "stages": [
      "주물·금속·모터",
      "기계 설계",
      "부품 가공",
      "조립·시험",
      "대리점·직판",
      "설치·서비스",
      "제조·공정 고객"
    ],
    "model": "manufacturing",
    "subcategory": "산업기계",
    "searchKeywords": [
      "산업기계",
      "기계장비"
    ],
    "code": "IND-19"
  },
  {
    "title": "농업기계",
    "englishTitle": "Agricultural Machinery",
    "slug": "agricultural-machinery",
    "stages": [
      "철강·엔진·전자부품",
      "기계 설계",
      "부품 제조",
      "트랙터·수확기 조립",
      "딜러·금융",
      "정비·부품",
      "농가·농업법인"
    ],
    "model": "manufacturing",
    "subcategory": "산업기계",
    "searchKeywords": [
      "농기계",
      "트랙터",
      "수확기"
    ],
    "code": "IND-20"
  },
  {
    "title": "건설·하역·물류기계",
    "englishTitle": "Construction, Material Handling & Logistics Equipment",
    "slug": "construction-material-handling-equipment",
    "stages": [
      "철강·엔진·유압부품",
      "장비 설계",
      "부품·차체 제조",
      "굴착기·지게차 조립",
      "딜러·리스",
      "부품·정비",
      "건설·물류 고객"
    ],
    "model": "manufacturing",
    "subcategory": "산업기계",
    "searchKeywords": [
      "건설기계",
      "지게차",
      "하역장비"
    ],
    "relatedIndustryIds": [
      "logistics-warehouse-automation"
    ],
    "code": "IND-21"
  },
  {
    "title": "엔진·터빈",
    "englishTitle": "Engines & Turbines",
    "slug": "engines-turbines",
    "stages": [
      "특수합금·주단조",
      "열역학·기계 설계",
      "정밀부품 가공",
      "엔진·터빈 조립",
      "시험·인증",
      "장기정비·부품",
      "발전·항공·산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "동력장비",
    "searchKeywords": [
      "엔진",
      "터빈",
      "발전기"
    ],
    "code": "IND-22"
  },
  {
    "title": "공작기계·산업용 공구",
    "englishTitle": "Machine Tools & Industrial Tools",
    "slug": "machine-tools-industrial-tools",
    "stages": [
      "특수강·정밀부품",
      "기계·공구 설계",
      "가공·열처리",
      "조립·정밀검사",
      "산업유통·설치",
      "소모품·유지보수",
      "제조업체"
    ],
    "model": "manufacturing",
    "subcategory": "산업기계",
    "searchKeywords": [
      "공작기계",
      "절삭공구",
      "산업공구"
    ],
    "code": "IND-23"
  },
  {
    "title": "특수기계",
    "englishTitle": "Specialty Machinery",
    "slug": "specialty-machinery",
    "stages": [
      "고객 공정 요구",
      "맞춤 설계",
      "정밀부품 조달",
      "장비 제작·조립",
      "공정검증·설치",
      "개조·서비스",
      "특정 산업 고객"
    ],
    "model": "manufacturing",
    "subcategory": "산업기계",
    "searchKeywords": [
      "특수기계",
      "맞춤장비"
    ],
    "code": "IND-24"
  },
  {
    "title": "산업재 유통·산업용품 공급",
    "englishTitle": "Industrial Distribution & Supplies",
    "slug": "industrial-distribution-supplies",
    "stages": [
      "제조사·브랜드 소싱",
      "대량 매입·재고",
      "카탈로그·영업망",
      "주문·피킹·배송",
      "현장 기술지원",
      "반복보충·계약",
      "공장·정비 고객"
    ],
    "model": "service",
    "subcategory": "산업유통",
    "searchKeywords": [
      "산업유통",
      "MRO",
      "산업용품"
    ],
    "code": "IND-25"
  },
  {
    "title": "거래처리·결제 인프라",
    "englishTitle": "Transaction Processing & Payment Infrastructure",
    "slug": "transaction-processing-payment-infrastructure",
    "stages": [
      "은행·가맹점 연결",
      "결제 메시지 수집",
      "승인·라우팅",
      "청산·정산",
      "사기·리스크 관리",
      "데이터·부가서비스",
      "은행·가맹점·소비자"
    ],
    "model": "platform",
    "subcategory": "비즈니스 서비스",
    "searchKeywords": [
      "결제처리",
      "프로세싱",
      "정산"
    ],
    "relatedIndustryIds": [
      "payments-platforms"
    ],
    "code": "IND-26"
  },
  {
    "title": "기업지원·아웃소싱 서비스",
    "englishTitle": "Business Support & Outsourcing Services",
    "slug": "business-support-outsourcing-services",
    "stages": [
      "기업 업무 수요",
      "프로세스 진단",
      "인력·시스템 배치",
      "업무 운영",
      "품질·SLA 관리",
      "계약갱신·추가서비스",
      "기업 고객"
    ],
    "model": "service",
    "subcategory": "비즈니스 서비스",
    "searchKeywords": [
      "BPO",
      "아웃소싱",
      "기업지원"
    ],
    "code": "IND-27"
  },
  {
    "title": "기업교육·인력파견·채용",
    "englishTitle": "Corporate Training, Staffing & Recruitment",
    "slug": "corporate-training-staffing-recruitment",
    "stages": [
      "기업 인력 수요",
      "후보자·강사 확보",
      "평가·매칭",
      "교육·파견·채용",
      "근태·성과관리",
      "수수료·재계약",
      "기업·근로자"
    ],
    "model": "service",
    "subcategory": "인력 서비스",
    "searchKeywords": [
      "인력파견",
      "채용",
      "기업교육"
    ],
    "code": "IND-28"
  },
  {
    "title": "상업인쇄·대량인쇄",
    "englishTitle": "Commercial & High-Volume Printing",
    "slug": "commercial-high-volume-printing",
    "stages": [
      "종이·잉크·원고",
      "프리프레스·판제작",
      "대량 인쇄",
      "후가공·포장",
      "물류·납품",
      "재주문·데이터관리",
      "출판·기업·정부"
    ],
    "model": "manufacturing",
    "subcategory": "인쇄",
    "searchKeywords": [
      "상업인쇄",
      "대량인쇄"
    ],
    "code": "IND-29"
  },
  {
    "title": "보안·경비 서비스",
    "englishTitle": "Security & Guarding Services",
    "slug": "security-guarding-services",
    "stages": [
      "시설 위험진단",
      "경비인력·장비 확보",
      "출입·영상 시스템 설치",
      "상주·순찰 운영",
      "관제·사고대응",
      "계약갱신·부가서비스",
      "기업·주거 고객"
    ],
    "model": "service",
    "subcategory": "보안 서비스",
    "searchKeywords": [
      "경비",
      "보안",
      "관제"
    ],
    "code": "IND-30"
  },
  {
    "title": "트럭운송",
    "englishTitle": "Trucking",
    "slug": "trucking",
    "stages": [
      "화주 물동량",
      "차량·기사 확보",
      "배차·노선 계획",
      "간선·지역 운송",
      "하역·인도",
      "정산·차량관리",
      "화주·수하인"
    ],
    "model": "transport",
    "subcategory": "육상운송",
    "searchKeywords": [
      "트럭",
      "화물운송",
      "운임"
    ],
    "code": "IND-31"
  },
  {
    "title": "상용차·상용차 부품",
    "englishTitle": "Commercial Vehicles & Parts",
    "slug": "commercial-vehicles-parts",
    "stages": [
      "철강·엔진·부품",
      "차량·차체 설계",
      "부품 제조",
      "트럭·버스 조립",
      "딜러·금융",
      "정비·교체부품",
      "운송·건설 고객"
    ],
    "model": "manufacturing",
    "subcategory": "상용차",
    "searchKeywords": [
      "트럭",
      "버스",
      "상용차"
    ],
    "relatedIndustryIds": [
      "auto-parts"
    ],
    "code": "IND-32"
  },
  {
    "title": "철도 운영",
    "englishTitle": "Railroad Operations",
    "slug": "railroad-operations",
    "stages": [
      "선로·터미널 자산",
      "화주·승객 계약",
      "열차편성·배차",
      "철도 운송",
      "터미널·환적",
      "운임·유지보수",
      "화주·승객"
    ],
    "model": "transport",
    "subcategory": "철도",
    "searchKeywords": [
      "철도",
      "화물철도",
      "여객철도"
    ],
    "code": "IND-33"
  },
  {
    "title": "철도차량·철도장비",
    "englishTitle": "Rail Vehicles & Equipment",
    "slug": "rail-vehicles-equipment",
    "stages": [
      "철강·전기부품",
      "차량·신호 설계",
      "차체·대차 제조",
      "열차 조립·시험",
      "철도사업자 납품",
      "정비·부품",
      "철도 운영사"
    ],
    "model": "manufacturing",
    "subcategory": "철도",
    "searchKeywords": [
      "철도차량",
      "신호장비",
      "열차"
    ],
    "code": "IND-34"
  },
  {
    "title": "해상운송",
    "englishTitle": "Maritime Transportation",
    "slug": "maritime-transport",
    "stages": [
      "화주·선복 수요",
      "선박·금융 조달",
      "항로·계약",
      "해상운송",
      "항만·하역",
      "운임·연료·선박관리",
      "화주·수입자"
    ],
    "model": "transport",
    "subcategory": "해상운송",
    "searchKeywords": [
      "해운",
      "컨테이너선",
      "벌크선"
    ],
    "relatedIndustryIds": [
      "shipbuilding-shipping",
      "shipbuilding-marine-equipment"
    ],
    "code": "IND-35"
  },
  {
    "title": "택배·특송",
    "englishTitle": "Parcel & Express Delivery",
    "slug": "parcel-express",
    "stages": [
      "판매자·발송 수요",
      "집하",
      "분류 허브",
      "간선 운송",
      "라스트마일 배송",
      "추적·반품·정산",
      "소비자·기업"
    ],
    "model": "transport",
    "subcategory": "물류",
    "searchKeywords": [
      "택배",
      "특송",
      "라스트마일"
    ],
    "relatedIndustryIds": [
      "ecommerce-fulfillment",
      "logistics-warehouse-automation"
    ],
    "code": "IND-36"
  },
  {
    "title": "상용차·산업장비 리스",
    "englishTitle": "Commercial Vehicle & Industrial Equipment Leasing",
    "slug": "commercial-industrial-equipment-leasing",
    "stages": [
      "자본·장비 조달",
      "자산 매입",
      "고객 신용심사",
      "리스·렌탈 계약",
      "유지보수·가동관리",
      "회수·중고매각",
      "건설·물류·산업 고객"
    ],
    "model": "finance",
    "subcategory": "산업 리스",
    "searchKeywords": [
      "장비리스",
      "상용차리스",
      "렌탈"
    ],
    "code": "IND-37"
  },
  {
    "title": "기타 운송서비스",
    "englishTitle": "Other Transportation Services",
    "slug": "other-transportation-services",
    "stages": [
      "운송 수요",
      "네트워크·자산 확보",
      "예약·배차",
      "운송·중개",
      "추적·고객지원",
      "정산·부가서비스",
      "화주·승객"
    ],
    "model": "transport",
    "subcategory": "운송서비스",
    "searchKeywords": [
      "운송서비스",
      "물류서비스"
    ],
    "code": "IND-38"
  }
];

export const industrialsBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "산업재",
    category: "산업재",
    priorityStart: 2400,
  },
  seeds,
);
