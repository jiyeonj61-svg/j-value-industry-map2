import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "상업은행·지역은행",
    "englishTitle": "Commercial & Regional Banks",
    "slug": "commercial-banks",
    "stages": [
      "예금·자본 조달",
      "고객 유치",
      "신용심사",
      "대출·결제 제공",
      "이자·수수료 수취",
      "충당금·손실흡수",
      "주주"
    ],
    "model": "finance",
    "subcategory": "은행",
    "aliases": [
      "지역은행",
      "상업은행"
    ],
    "searchKeywords": [
      "은행",
      "예대마진",
      "NIM"
    ],
    "description": "예금과 자기자본을 조달해 가계·기업에 대출과 결제 서비스를 제공하고, 이자 스프레드와 수수료에서 신용손실을 차감해 이익을 만드는 산업입니다.",
    "investorQuestion": "대출 성장을 늦추더라도 낮은 조달비용과 보수적인 신용심사로 장기 자기자본수익률을 지킬 수 있는 은행은 누구인가?",
    "pricingPower": "안정적인 저원가 예금, 지역·업종별 고객관계, 결제·현금관리 서비스에서 생기는 전환비용",
    "bottleneck": "예금 유치 경쟁, 자본·유동성 규제, 신용인력과 데이터, 자산·부채 만기 불일치",
    "profitTrap": "경기 호황기에 대출 물량을 늘리기 위해 금리와 담보조건을 낮춰 미래 충당금과 자본손실을 떠안는 은행",
    "leadingIndicators": [
      "순이자마진·예금 베타",
      "대출 성장·연체 전이율",
      "대손충당금·보통주자본비율"
    ],
    "code": "FIN-01"
  },
  {
    "title": "소비자금융·신용대출",
    "englishTitle": "Consumer Finance & Credit Lending",
    "slug": "consumer-finance-credit-lending",
    "stages": [
      "은행·채권 자금조달",
      "고객·리드 확보",
      "신용평가·한도설정",
      "대출·할부 제공",
      "상환관리",
      "연체·추심·충당금",
      "주주"
    ],
    "model": "finance",
    "subcategory": "소비자금융",
    "searchKeywords": [
      "신용대출",
      "할부금융",
      "소비자금융"
    ],
    "code": "FIN-02"
  },
  {
    "title": "주택담보대출 금융",
    "englishTitle": "Mortgage Finance",
    "slug": "mortgage-finance",
    "stages": [
      "예금·채권·창고대출",
      "차주 유치",
      "담보평가·심사",
      "주택담보대출 실행",
      "유동화·매각",
      "원리금 관리·손실흡수",
      "투자자·주주"
    ],
    "model": "finance",
    "subcategory": "모기지 금융",
    "searchKeywords": [
      "주택담보대출",
      "모기지",
      "유동화"
    ],
    "code": "FIN-03"
  },
  {
    "title": "금융정보·지수·데이터 제공",
    "englishTitle": "Financial Information, Indices & Data",
    "slug": "financial-information-index-data",
    "stages": [
      "거래소·공시·대체데이터",
      "데이터 수집·정제",
      "지수·평가모형 개발",
      "단말·API 배포",
      "라이선스·구독",
      "워크플로 통합",
      "금융기관·투자자"
    ],
    "model": "technology",
    "subcategory": "금융 데이터",
    "searchKeywords": [
      "금융데이터",
      "지수",
      "신용평가"
    ],
    "code": "FIN-04"
  },
  {
    "title": "종합 금융서비스",
    "englishTitle": "Diversified Financial Services",
    "slug": "diversified-financial-services",
    "stages": [
      "자본·예금 조달",
      "고객 획득",
      "대출·투자·결제",
      "리스크 통합관리",
      "수수료·이자 수취",
      "자본배분·손실흡수",
      "주주"
    ],
    "model": "finance",
    "subcategory": "종합금융",
    "searchKeywords": [
      "금융지주",
      "복합금융",
      "카드"
    ],
    "code": "FIN-05"
  },
  {
    "title": "자산운용·수탁",
    "englishTitle": "Asset Management & Custody",
    "slug": "asset-management-custody",
    "stages": [
      "고객 자금 유치",
      "상품·전략 설계",
      "투자집행",
      "리스크·컴플라이언스",
      "수탁·기록관리",
      "운용·수탁보수",
      "기관·개인 투자자"
    ],
    "model": "finance",
    "subcategory": "자산관리",
    "searchKeywords": [
      "자산운용",
      "수탁",
      "AUM"
    ],
    "code": "FIN-06"
  },
  {
    "title": "투자은행·증권·브로커리지",
    "englishTitle": "Investment Banking, Securities & Brokerage",
    "slug": "investment-banking-brokerage",
    "stages": [
      "자본·인력·거래소 연결",
      "기업·투자자 고객 유치",
      "자문·인수·중개",
      "거래실행·청산",
      "시장·신용위험 관리",
      "수수료·스프레드",
      "주주"
    ],
    "model": "finance",
    "subcategory": "증권·IB",
    "searchKeywords": [
      "증권사",
      "브로커리지",
      "투자은행"
    ],
    "code": "FIN-07"
  },
  {
    "title": "복합 모기지 REIT",
    "englishTitle": "Hybrid Mortgage REIT",
    "slug": "hybrid-mortgage-reit",
    "stages": [
      "주식·차입 조달",
      "주거·상업 모기지 매입",
      "레버리지·헤지",
      "이자·원금 회수",
      "신용손실 관리",
      "과세소득 계산",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "모기지 REIT",
    "aliases": [
      "복합 모기지 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "mREIT"
    ],
    "code": "FIN-08"
  },
  {
    "title": "상업용 모기지 REIT",
    "englishTitle": "Commercial Mortgage REIT",
    "slug": "commercial-mortgage-reit",
    "stages": [
      "주식·차입 조달",
      "상업용 부동산 대출 발굴",
      "담보·차주 심사",
      "대출 실행·보유",
      "이자·수수료 회수",
      "부실·담보처분",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "모기지 REIT",
    "aliases": [
      "상업용 모기지 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "CRE"
    ],
    "code": "FIN-09"
  },
  {
    "title": "주거용 모기지 REIT",
    "englishTitle": "Residential Mortgage REIT",
    "slug": "residential-mortgage-reit",
    "stages": [
      "주식·환매조건부 조달",
      "주택저당증권 매입",
      "금리헤지·레버리지",
      "쿠폰·원금 회수",
      "조기상환·듀레이션 관리",
      "과세소득 배분",
      "주주 배당"
    ],
    "model": "reit",
    "subcategory": "모기지 REIT",
    "aliases": [
      "주거용 모기지 리츠"
    ],
    "searchKeywords": [
      "REIT",
      "리츠",
      "MBS"
    ],
    "code": "FIN-10"
  },
  {
    "title": "폐쇄형 펀드·투자회사",
    "englishTitle": "Closed-End Funds & Investment Companies",
    "slug": "closed-end-funds-investment-companies",
    "stages": [
      "주식 발행·상장",
      "투자전략·포트폴리오 구성",
      "자산 매입",
      "운용·레버리지",
      "배당·분배",
      "시장가격·할인율",
      "투자자"
    ],
    "model": "finance",
    "subcategory": "투자기구",
    "searchKeywords": [
      "폐쇄형 펀드",
      "CEF",
      "투자회사"
    ],
    "code": "FIN-11"
  },
  {
    "title": "개방형·기타 투자기구",
    "englishTitle": "Open-End & Other Investment Vehicles",
    "slug": "open-end-investment-vehicles",
    "stages": [
      "투자자 납입",
      "펀드 상품 설계",
      "자산 매입·환매",
      "운용·평가",
      "수탁·사무관리",
      "보수·분배",
      "투자자"
    ],
    "model": "finance",
    "subcategory": "투자기구",
    "searchKeywords": [
      "뮤추얼펀드",
      "ETF 외 투자기구",
      "펀드"
    ],
    "code": "FIN-12"
  },
  {
    "title": "생명보험",
    "englishTitle": "Life Insurance",
    "slug": "life-insurance",
    "stages": [
      "고객·설계사 유치",
      "보험료 수취",
      "위험선별·상품가격",
      "재보험·준비금",
      "보험금·해지 지급",
      "플로트 운용",
      "계약자·주주"
    ],
    "model": "insurance",
    "subcategory": "보험",
    "searchKeywords": [
      "생명보험",
      "보험",
      "플로트"
    ],
    "description": "장기간 보험료를 먼저 받고 사망·연금·저축성 위험을 인수한 뒤, 준비금과 재보험을 관리하며 플로트를 운용하는 산업입니다.",
    "investorQuestion": "판매 성장보다 보수적인 가정과 낮은 해지·사업비로 장기 부채를 정확히 가격 책정하는 보험사는 누구인가?",
    "pricingPower": "강한 판매채널과 브랜드, 건강·행동 데이터 기반 위험선별, 장기 계약과 높은 전환비용",
    "bottleneck": "금리·장수·해지 가정, 자본규제, 판매채널 비용, 준비금 적정성과 자산·부채 듀레이션",
    "profitTrap": "공시이율과 판매수수료를 높여 계약을 늘리지만 장기 보증비용과 해지행태를 낙관적으로 가정하는 상품",
    "leadingIndicators": [
      "신계약가치·계약서비스마진",
      "해지율·사업비율",
      "운용수익률·지급여력비율"
    ],
    "code": "FIN-13"
  },
  {
    "title": "종합보험",
    "englishTitle": "Multiline Insurance",
    "slug": "multiline-insurance",
    "stages": [
      "고객·브로커 유치",
      "보험료 수취",
      "생명·손해 위험선별",
      "재보험·준비금",
      "보험금 지급",
      "플로트 운용",
      "계약자·주주"
    ],
    "model": "insurance",
    "subcategory": "보험",
    "searchKeywords": [
      "종합보험",
      "보험그룹",
      "플로트"
    ],
    "code": "FIN-14"
  },
  {
    "title": "보험중개",
    "englishTitle": "Insurance Brokerage",
    "slug": "insurance-brokerage",
    "stages": [
      "기업·개인 고객 유치",
      "위험 진단",
      "보험사 견적 비교",
      "계약 배치",
      "갱신·클레임 지원",
      "수수료·컨설팅",
      "고객·보험사"
    ],
    "model": "service",
    "subcategory": "보험 유통",
    "searchKeywords": [
      "보험중개",
      "브로커",
      "보험대리점"
    ],
    "code": "FIN-15"
  },
  {
    "title": "재보험",
    "englishTitle": "Reinsurance",
    "slug": "reinsurance",
    "stages": [
      "원보험사 위험",
      "인수·모델링",
      "재보험료 수취",
      "위험 분산·대체자본",
      "대형손해 지급",
      "준비금·투자운용",
      "원보험사·주주"
    ],
    "model": "insurance",
    "subcategory": "보험",
    "searchKeywords": [
      "재보험",
      "대재해",
      "보험자본"
    ],
    "code": "FIN-16"
  },
  {
    "title": "손해보험",
    "englishTitle": "Property & Casualty Insurance",
    "slug": "property-casualty-insurance",
    "stages": [
      "고객·대리점 유치",
      "보험료 수취",
      "자동차·재산 위험선별",
      "재보험·준비금",
      "손해사정·보험금 지급",
      "플로트 운용",
      "계약자·주주"
    ],
    "model": "insurance",
    "subcategory": "보험",
    "searchKeywords": [
      "손해보험",
      "자동차보험",
      "재산보험"
    ],
    "code": "FIN-17"
  }
];

export const financialsBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "금융",
    category: "금융",
    priorityStart: 1300,
  },
  seeds,
);
