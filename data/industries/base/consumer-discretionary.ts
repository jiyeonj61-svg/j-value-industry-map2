import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "자동차 정비·서비스",
    "englishTitle": "Automotive Repair & Services",
    "slug": "automotive-repair-services",
    "stages": [
      "차량 보유·고장 수요",
      "부품·소모품 조달",
      "진단·견적",
      "정비·수리",
      "품질보증·보험청구",
      "재방문 관리",
      "차량 소유자"
    ],
    "model": "service",
    "subcategory": "자동차 서비스",
    "searchKeywords": [
      "정비소",
      "애프터마켓",
      "수리"
    ],
    "code": "CDS-01"
  },
  {
    "title": "타이어",
    "englishTitle": "Tires",
    "slug": "tires",
    "stages": [
      "천연·합성고무",
      "카본블랙·보강재",
      "타이어 설계",
      "제조·가황",
      "OEM·교체용 유통",
      "장착·서비스",
      "완성차·운전자"
    ],
    "model": "manufacturing",
    "subcategory": "자동차 부품",
    "searchKeywords": [
      "타이어",
      "교체용",
      "고무"
    ],
    "code": "CDS-02"
  },
  {
    "title": "완성차",
    "englishTitle": "Automobiles",
    "slug": "automobiles",
    "stages": [
      "철강·배터리·부품",
      "차량 설계·플랫폼",
      "부품 조달",
      "조립·품질검사",
      "딜러·직판",
      "금융·애프터서비스",
      "개인·법인 고객"
    ],
    "model": "manufacturing",
    "subcategory": "자동차",
    "searchKeywords": [
      "자동차",
      "OEM",
      "완성차"
    ],
    "relatedIndustryIds": [
      "auto-parts",
      "electric-vehicles",
      "autonomous-driving-adas"
    ],
    "code": "CDS-03"
  },
  {
    "title": "자동차 부품",
    "englishTitle": "Automotive Parts",
    "slug": "auto-parts",
    "stages": [
      "금속·수지·반도체",
      "부품 설계·금형",
      "부품 제조",
      "모듈 조립",
      "완성차 인증·납품",
      "교체용 유통",
      "완성차·정비시장"
    ],
    "model": "manufacturing",
    "subcategory": "자동차 부품",
    "searchKeywords": [
      "부품사",
      "OEM 부품",
      "애프터마켓"
    ],
    "parentIndustryId": "automobiles",
    "relatedIndustryIds": [
      "tires",
      "commercial-vehicles-parts",
      "electric-vehicles"
    ],
    "description": "금속·수지·반도체를 가공해 파워트레인·섀시·전자장치·내장재를 만들고 완성차 생산과 교체용 시장에 공급하는 산업입니다.",
    "investorQuestion": "완성차 고객의 강한 구매력 속에서도 설계 참여·인증·안전성으로 단가와 수익성을 지킬 수 있는 부품사는 누구인가?",
    "pricingPower": "차량 플랫폼 공동개발, 긴 인증주기, 안전·성능에 직접 영향을 주는 핵심부품과 교체용 브랜드",
    "bottleneck": "완성차 생산계획, 반도체·원재료 공급, 품질인증, 고객 집중과 전동화 기술 전환",
    "profitTrap": "단일 완성차 고객에 의존하면서 원재료와 인건비 상승을 납품단가에 반영하지 못하는 범용 부품",
    "leadingIndicators": [
      "완성차 생산·판매량",
      "수주잔고·신차 플랫폼 채택",
      "원재료 가격·납품단가 조정"
    ],
    "code": "CDS-04"
  },
  {
    "title": "교육서비스",
    "englishTitle": "Education Services",
    "slug": "education-services",
    "stages": [
      "학습자 수요",
      "커리큘럼·강사 개발",
      "마케팅·등록",
      "수업·콘텐츠 제공",
      "평가·진도관리",
      "재등록·취업연계",
      "학생·학부모·기업"
    ],
    "model": "service",
    "subcategory": "교육",
    "searchKeywords": [
      "학원",
      "온라인교육",
      "직업교육"
    ],
    "code": "CDS-05"
  },
  {
    "title": "장례·묘지서비스",
    "englishTitle": "Funeral & Cemetery Services",
    "slug": "funeral-cemetery-services",
    "stages": [
      "사전계약·수요 발생",
      "시설·용품 조달",
      "장례 기획",
      "의전·운송·화장",
      "묘지·봉안 운영",
      "정산·사후관리",
      "유가족"
    ],
    "model": "service",
    "subcategory": "생활 서비스",
    "searchKeywords": [
      "장례",
      "묘지",
      "봉안"
    ],
    "code": "CDS-06"
  },
  {
    "title": "인쇄·복사 서비스",
    "englishTitle": "Printing & Copy Services",
    "slug": "printing-copy-services",
    "stages": [
      "원고·디자인",
      "종이·잉크 조달",
      "파일 전처리",
      "인쇄·복사",
      "후가공·제본",
      "배송·매장수령",
      "개인·기업 고객"
    ],
    "model": "service",
    "subcategory": "생활 서비스",
    "searchKeywords": [
      "인쇄",
      "복사",
      "출력"
    ],
    "code": "CDS-07"
  },
  {
    "title": "소비자 렌탈·리스",
    "englishTitle": "Consumer Rental & Leasing",
    "slug": "consumer-rental-leasing",
    "stages": [
      "자본·상품 조달",
      "상품 매입·설치",
      "고객 심사·계약",
      "렌탈·리스 제공",
      "유지보수·회수",
      "재렌탈·중고매각",
      "가정·개인 고객"
    ],
    "model": "finance",
    "subcategory": "렌탈",
    "searchKeywords": [
      "렌탈",
      "리스",
      "구독"
    ],
    "code": "CDS-08"
  },
  {
    "title": "개인용 보관시설",
    "englishTitle": "Personal Storage Facilities",
    "slug": "personal-storage-facilities",
    "stages": [
      "부지·시설 확보",
      "보관공간 구축",
      "지역 고객 유치",
      "유닛 계약·입고",
      "보안·시설관리",
      "임대료 회수",
      "개인·소상공인"
    ],
    "model": "service",
    "subcategory": "보관 서비스",
    "searchKeywords": [
      "셀프스토리지",
      "보관창고",
      "개인창고"
    ],
    "code": "CDS-09"
  },
  {
    "title": "자동판매기·케이터링",
    "englishTitle": "Vending & Catering Services",
    "slug": "vending-catering-services",
    "stages": [
      "식음료·상품 조달",
      "메뉴·상품 구성",
      "시설·기기 설치",
      "조리·보충·운영",
      "현장 판매·결제",
      "위생·재고관리",
      "기업·시설 이용자"
    ],
    "model": "service",
    "subcategory": "식음료 서비스",
    "searchKeywords": [
      "케이터링",
      "자동판매기",
      "급식"
    ],
    "code": "CDS-10"
  },
  {
    "title": "기타 소비자 서비스",
    "englishTitle": "Other Consumer Services",
    "slug": "other-consumer-services",
    "stages": [
      "소비자 문제·수요",
      "서비스 설계",
      "인력·거점 확보",
      "예약·제공",
      "결제·고객지원",
      "재이용·멤버십",
      "개인 고객"
    ],
    "model": "service",
    "subcategory": "생활 서비스",
    "searchKeywords": [
      "생활서비스",
      "개인서비스"
    ],
    "code": "CDS-11"
  },
  {
    "title": "주택건설",
    "englishTitle": "Homebuilding",
    "slug": "homebuilding",
    "stages": [
      "토지·자본 조달",
      "기획·인허가",
      "설계·자재조달",
      "주택 시공",
      "분양·모기지 연계",
      "입주·하자보수",
      "주택 구매자"
    ],
    "model": "manufacturing",
    "subcategory": "주택",
    "searchKeywords": [
      "주택건설",
      "홈빌더",
      "분양"
    ],
    "code": "CDS-12"
  },
  {
    "title": "가구·홈퍼니싱",
    "englishTitle": "Furniture & Home Furnishings",
    "slug": "furniture-home-furnishings",
    "stages": [
      "목재·금속·직물",
      "제품 디자인",
      "부품 가공",
      "가구 조립",
      "도매·리테일·온라인",
      "배송·설치",
      "가정·상업 고객"
    ],
    "model": "consumer",
    "subcategory": "생활용품",
    "searchKeywords": [
      "가구",
      "인테리어",
      "홈퍼니싱"
    ],
    "code": "CDS-13"
  },
  {
    "title": "가전제품",
    "englishTitle": "Household Appliances",
    "slug": "household-appliances",
    "stages": [
      "철강·수지·전자부품",
      "제품 설계",
      "부품·모터 제조",
      "완제품 조립",
      "유통·설치",
      "수리·소모품",
      "가정 고객"
    ],
    "model": "manufacturing",
    "subcategory": "가전",
    "searchKeywords": [
      "가전",
      "백색가전",
      "생활가전"
    ],
    "code": "CDS-14"
  },
  {
    "title": "기타 가정용 장비·제품",
    "englishTitle": "Other Household Equipment & Products",
    "slug": "other-household-equipment-products",
    "stages": [
      "원재료·부품",
      "제품 기획",
      "제조·조립",
      "품질검사",
      "도소매 유통",
      "설치·서비스",
      "가정 고객"
    ],
    "model": "consumer",
    "subcategory": "생활용품",
    "searchKeywords": [
      "가정용품",
      "생활장비"
    ],
    "code": "CDS-15"
  },
  {
    "title": "소비자 전자제품",
    "englishTitle": "Consumer Electronics",
    "slug": "consumer-electronics",
    "stages": [
      "반도체·디스플레이",
      "제품·UX 설계",
      "부품 조달",
      "조립·검사",
      "통신사·리테일 유통",
      "앱·서비스·수리",
      "소비자"
    ],
    "model": "technology",
    "subcategory": "전자제품",
    "searchKeywords": [
      "스마트폰",
      "웨어러블",
      "전자기기"
    ],
    "code": "CDS-16"
  },
  {
    "title": "비디오게임·전자오락",
    "englishTitle": "Video Games & Electronic Entertainment",
    "slug": "video-games-electronic-entertainment",
    "stages": [
      "게임 IP·기획",
      "개발·아트·서버",
      "테스트·퍼블리싱",
      "콘솔·PC·모바일 유통",
      "라이브 운영",
      "아이템·구독·광고",
      "게이머"
    ],
    "model": "media",
    "subcategory": "게임",
    "searchKeywords": [
      "게임",
      "콘솔",
      "모바일게임"
    ],
    "relatedIndustryIds": [
      "games-esports"
    ],
    "code": "CDS-17"
  },
  {
    "title": "완구",
    "englishTitle": "Toys",
    "slug": "toys",
    "stages": [
      "수지·섬유·전자부품",
      "캐릭터·제품 기획",
      "금형·제조",
      "안전검사",
      "도매·리테일",
      "마케팅·라이선스",
      "어린이·가정"
    ],
    "model": "consumer",
    "subcategory": "완구",
    "searchKeywords": [
      "장난감",
      "캐릭터",
      "완구"
    ],
    "code": "CDS-18"
  },
  {
    "title": "스포츠·레크리에이션 용품",
    "englishTitle": "Sporting & Recreational Goods",
    "slug": "sporting-recreational-goods",
    "stages": [
      "소재·부품",
      "제품·브랜드 기획",
      "제조·조립",
      "도매·전문점",
      "온라인·팀 판매",
      "교체·소모품",
      "운동 참여자"
    ],
    "model": "consumer",
    "subcategory": "스포츠용품",
    "searchKeywords": [
      "스포츠용품",
      "레저용품",
      "운동장비"
    ],
    "relatedIndustryIds": [
      "golf-industry",
      "sports-leisure-services"
    ],
    "code": "CDS-19"
  },
  {
    "title": "레저차량·보트",
    "englishTitle": "Recreational Vehicles & Boats",
    "slug": "recreational-vehicles-boats",
    "stages": [
      "엔진·복합소재·부품",
      "제품 설계",
      "차체·선체 제조",
      "조립·검사",
      "딜러·금융",
      "정비·보관",
      "레저 소비자"
    ],
    "model": "manufacturing",
    "subcategory": "레저장비",
    "searchKeywords": [
      "RV",
      "보트",
      "캠핑카"
    ],
    "code": "CDS-20"
  },
  {
    "title": "카메라·사진장비",
    "englishTitle": "Cameras & Photographic Equipment",
    "slug": "cameras-photographic-equipment",
    "stages": [
      "광학유리·센서",
      "렌즈·이미징 설계",
      "부품 제조",
      "카메라 조립",
      "전문·온라인 유통",
      "소프트웨어·서비스",
      "사진가·기업"
    ],
    "model": "technology",
    "subcategory": "전자제품",
    "searchKeywords": [
      "카메라",
      "렌즈",
      "이미징"
    ],
    "code": "CDS-21"
  },
  {
    "title": "의류·패션잡화",
    "englishTitle": "Apparel & Fashion Accessories",
    "slug": "apparel-fashion-accessories",
    "stages": [
      "섬유·가죽·부자재",
      "디자인·상품기획",
      "봉제·생산",
      "브랜드 마케팅",
      "도매·리테일·온라인",
      "재고·할인관리",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "패션",
    "searchKeywords": [
      "의류",
      "패션",
      "잡화"
    ],
    "code": "CDS-22"
  },
  {
    "title": "신발",
    "englishTitle": "Footwear",
    "slug": "footwear",
    "stages": [
      "고무·가죽·원단",
      "디자인·라스트 개발",
      "부품·갑피 생산",
      "조립·품질검사",
      "브랜드·유통",
      "재고·리셀",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "패션",
    "searchKeywords": [
      "신발",
      "운동화",
      "풋웨어"
    ],
    "code": "CDS-23"
  },
  {
    "title": "명품·럭셔리",
    "englishTitle": "Luxury Goods",
    "slug": "luxury-goods",
    "stages": [
      "희소 원재료·장인기술",
      "디자인·브랜드 유산",
      "제조·품질관리",
      "직영점·선별 유통",
      "마케팅·고객관리",
      "수선·리셀·인증",
      "고소득 소비자"
    ],
    "model": "consumer",
    "subcategory": "럭셔리",
    "searchKeywords": [
      "명품",
      "럭셔리",
      "브랜드"
    ],
    "relatedIndustryIds": [
      "collectibles-auctions"
    ],
    "code": "CDS-24"
  },
  {
    "title": "화장품",
    "englishTitle": "Cosmetics",
    "slug": "cosmetics",
    "stages": [
      "원료·용기",
      "R&D·처방",
      "ODM·OEM 생산",
      "브랜드·마케팅",
      "온라인·리테일 유통",
      "재구매·신제품",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "뷰티",
    "searchKeywords": [
      "화장품",
      "뷰티",
      "스킨케어"
    ],
    "relatedIndustryIds": [
      "cosmetics-odm-oem"
    ],
    "code": "CDS-25"
  },
  {
    "title": "영화·공연·엔터테인먼트",
    "englishTitle": "Movies, Live Entertainment & Entertainment",
    "slug": "movies-live-entertainment",
    "stages": [
      "IP·아티스트 발굴",
      "기획·제작",
      "투자·배급",
      "극장·공연장·플랫폼",
      "티켓·광고·판권",
      "굿즈·2차 활용",
      "관객·팬덤"
    ],
    "model": "media",
    "subcategory": "엔터테인먼트",
    "searchKeywords": [
      "영화",
      "공연",
      "콘텐츠"
    ],
    "code": "CDS-26"
  },
  {
    "title": "광고·미디어 대행",
    "englishTitle": "Advertising & Media Agencies",
    "slug": "advertising-media-agencies",
    "stages": [
      "광고주 예산",
      "전략·크리에이티브",
      "콘텐츠 제작",
      "미디어 구매",
      "캠페인 집행",
      "성과측정·CRM",
      "광고주·소비자"
    ],
    "model": "service",
    "subcategory": "광고",
    "searchKeywords": [
      "광고대행사",
      "미디어바잉",
      "마케팅"
    ],
    "relatedIndustryIds": [
      "online-advertising"
    ],
    "code": "CDS-27"
  },
  {
    "title": "출판",
    "englishTitle": "Publishing",
    "slug": "publishing",
    "stages": [
      "저자·IP 확보",
      "편집·디자인",
      "인쇄·디지털 제작",
      "도매·플랫폼 유통",
      "서점·구독 판매",
      "판권·교육 활용",
      "독자"
    ],
    "model": "media",
    "subcategory": "출판",
    "searchKeywords": [
      "책",
      "출판사",
      "전자책"
    ],
    "code": "CDS-28"
  },
  {
    "title": "라디오·TV 방송",
    "englishTitle": "Radio & Television Broadcasting",
    "slug": "radio-tv-broadcasting",
    "stages": [
      "콘텐츠 제작·구매",
      "편성·스튜디오",
      "송출망·주파수",
      "시청자 확보",
      "광고·재송신료",
      "데이터·부가사업",
      "시청자·광고주"
    ],
    "model": "media",
    "subcategory": "방송",
    "searchKeywords": [
      "방송사",
      "TV",
      "라디오"
    ],
    "code": "CDS-29"
  },
  {
    "title": "종합 유통",
    "englishTitle": "General Merchandise Retail",
    "slug": "general-merchandise-retail",
    "stages": [
      "브랜드·상품 소싱",
      "매입·물류",
      "점포·온라인 진열",
      "가격·프로모션",
      "판매·결제",
      "재고·반품·회원관리",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "소매",
    "searchKeywords": [
      "백화점",
      "종합소매",
      "유통"
    ],
    "code": "CDS-30"
  },
  {
    "title": "의류 유통",
    "englishTitle": "Apparel Retail",
    "slug": "apparel-retail",
    "stages": [
      "브랜드·의류 소싱",
      "상품기획·매입",
      "물류·매장 운영",
      "온라인·오프라인 판매",
      "가격·프로모션",
      "재고·반품관리",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "소매",
    "searchKeywords": [
      "패션리테일",
      "의류매장",
      "유통"
    ],
    "code": "CDS-31"
  },
  {
    "title": "주택개선·건자재 유통",
    "englishTitle": "Home Improvement & Building Materials Retail",
    "slug": "home-improvement-building-materials-retail",
    "stages": [
      "건자재·공구 소싱",
      "대량 매입·물류",
      "점포·전문상담",
      "판매·배송",
      "설치·시공 연계",
      "프로회원·재구매",
      "가정·시공업체"
    ],
    "model": "consumer",
    "subcategory": "소매",
    "searchKeywords": [
      "홈임프루브먼트",
      "건자재유통",
      "DIY"
    ],
    "code": "CDS-32"
  },
  {
    "title": "전문 소매",
    "englishTitle": "Specialty Retail",
    "slug": "specialty-retail",
    "stages": [
      "전문상품 소싱",
      "카테고리 기획",
      "점포·온라인 운영",
      "상담·판매",
      "결제·배송",
      "멤버십·A/S",
      "소비자"
    ],
    "model": "consumer",
    "subcategory": "소매",
    "searchKeywords": [
      "전문점",
      "카테고리킬러",
      "리테일"
    ],
    "code": "CDS-33"
  },
  {
    "title": "항공사",
    "englishTitle": "Airlines",
    "slug": "airlines",
    "stages": [
      "항공기·금융 조달",
      "노선·슬롯 확보",
      "예약·가격관리",
      "운항·공항서비스",
      "화물·부가서비스",
      "정비·연료관리",
      "승객·화주"
    ],
    "model": "transport",
    "subcategory": "여객운송",
    "searchKeywords": [
      "항공",
      "여객기",
      "항공사"
    ],
    "code": "CDS-34"
  },
  {
    "title": "여행·관광",
    "englishTitle": "Travel & Tourism",
    "slug": "travel-tourism",
    "stages": [
      "관광자원·공급자",
      "상품 기획·예약재고",
      "마케팅·고객획득",
      "항공·숙박·투어 연결",
      "여행 실행",
      "결제·리뷰·재구매",
      "여행객"
    ],
    "model": "platform",
    "subcategory": "여행",
    "searchKeywords": [
      "여행사",
      "관광",
      "OTA"
    ],
    "code": "CDS-35"
  },
  {
    "title": "카지노·도박",
    "englishTitle": "Casinos & Gambling",
    "slug": "casinos-gambling",
    "stages": [
      "라이선스·자본",
      "시설·게임 콘텐츠",
      "고객 유치·멤버십",
      "게임 운영·베팅",
      "정산·위험관리",
      "호텔·F&B·엔터테인먼트",
      "방문객·온라인 이용자"
    ],
    "model": "consumer",
    "subcategory": "레저·게임",
    "searchKeywords": [
      "카지노",
      "도박",
      "베팅"
    ],
    "description": "규제 라이선스와 자본을 바탕으로 오프라인 시설 또는 온라인 플랫폼에서 게임·베팅을 운영하고, 고객 체류와 반복 방문을 수익화하는 산업입니다.",
    "investorQuestion": "높은 매출 변동성과 규제 위험 속에서도 고객 데이터·입지·라이선스로 지속 가능한 현금흐름을 만드는 사업자는 누구인가?",
    "pricingPower": "희소한 지역 라이선스와 핵심 입지, 충성고객 데이터, 숙박·공연·식음료를 결합한 복합 경험",
    "bottleneck": "규제 허가, 책임도박·자금세탁 방지, 대규모 시설투자, 고객 획득비와 VIP 신용위험",
    "profitTrap": "신규 시설과 프로모션에 과잉투자하거나, 규제·세율 변화와 고객 보조금 때문에 게임 매출이 현금으로 남지 않는 구조",
    "leadingIndicators": [
      "방문객·베팅액·홀드율",
      "객실점유율·비게임 매출",
      "규제·세율·신규 라이선스"
    ],
    "code": "CDS-36"
  },
  {
    "title": "호텔·모텔",
    "englishTitle": "Hotels & Motels",
    "slug": "hotels-motels",
    "stages": [
      "부동산·브랜드 확보",
      "시설 개발·리노베이션",
      "예약 채널·가격관리",
      "객실·F&B 운영",
      "고객 서비스",
      "로열티·재방문",
      "여행객·기업 고객"
    ],
    "model": "service",
    "subcategory": "숙박",
    "searchKeywords": [
      "호텔",
      "모텔",
      "숙박"
    ],
    "code": "CDS-37"
  },
  {
    "title": "스포츠·레저 서비스",
    "englishTitle": "Sports & Leisure Services",
    "slug": "sports-leisure-services",
    "stages": [
      "시설·콘텐츠 확보",
      "회원·관객 유치",
      "예약·프로그램 운영",
      "현장 서비스",
      "식음료·용품·광고",
      "멤버십·재방문",
      "참여자·관객"
    ],
    "model": "service",
    "subcategory": "레저 서비스",
    "searchKeywords": [
      "스포츠시설",
      "레저서비스",
      "회원권"
    ],
    "code": "CDS-38"
  },
  {
    "title": "음식점·주점",
    "englishTitle": "Restaurants & Bars",
    "slug": "restaurants-bars",
    "stages": [
      "식재료·주류 조달",
      "메뉴·브랜드 기획",
      "조리·매장 운영",
      "배달·예약·홀 서비스",
      "결제·프로모션",
      "재방문·가맹 확장",
      "외식 고객"
    ],
    "model": "consumer",
    "subcategory": "외식",
    "searchKeywords": [
      "음식점",
      "주점",
      "레스토랑"
    ],
    "relatedIndustryIds": [
      "restaurant-reservation-platforms"
    ],
    "code": "CDS-39"
  }
];

export const consumerDiscretionaryBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "경기소비재",
    category: "경기소비재",
    priorityStart: 1700,
  },
  seeds,
);
