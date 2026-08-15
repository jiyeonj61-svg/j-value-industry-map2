import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const coreSeeds: IndustrySeed[] = [
  {
    "slug": "ai-data-center",
    "code": "AI-DC",
    "title": "AI 데이터센터",
    "englishTitle": "AI Data Center",
    "category": "AI·디지털 인프라",
    "subcategory": "AI·디지털 인프라",
    "model": "platform",
    "stages": [
      "전력 생산",
      "송배전·변압기",
      "부지·건설",
      "냉각·전력관리",
      "GPU·HBM·서버",
      "네트워크",
      "클라우드",
      "AI 소프트웨어",
      "기업 고객"
    ],
    "searchKeywords": [
      "AI",
      "전력",
      "GPU",
      "클라우드"
    ],
    "description": "전력·냉각·GPU·네트워크·클라우드가 결합해 AI 연산을 공급하는 자본집약적 생태계입니다.",
    "investorQuestion": "AI 설비투자가 늘어날 때 실제 이익은 밸류체인의 어느 단계에 가장 오래 남는가?",
    "pricingPower": "고성능 가속기·HBM, 전력·냉각 핵심장비, 대규모 클라우드 운영 역량",
    "bottleneck": "전력 인입, 변압기 납기, 고밀도 냉각, 첨단 가속기와 메모리 공급",
    "profitTrap": "차별화가 약한 범용 서버 조립, 고정가격 단순 건설 하도급, 과도한 차입형 개발",
    "leadingIndicators": [
      "하이퍼스케일러 설비투자",
      "데이터센터 전력 사용 승인",
      "GPU·HBM 출하와 리드타임"
    ],
    "analysisDate": "2026-08-12",
    "priority": 1,
    "relatedIndustryIds": [
      "power-grid-transformers",
      "ai-semiconductors",
      "hbm-memory",
      "cloud-computing"
    ]
  },
  {
    "slug": "cloud-computing",
    "code": "CLOUD",
    "title": "클라우드 컴퓨팅",
    "englishTitle": "Cloud Computing",
    "category": "AI·디지털 인프라",
    "subcategory": "AI·디지털 인프라",
    "model": "platform",
    "stages": [
      "반도체",
      "서버·데이터센터",
      "IaaS",
      "PaaS·데이터",
      "SaaS",
      "기업 고객"
    ],
    "searchKeywords": [
      "IaaS",
      "PaaS",
      "SaaS",
      "반복매출"
    ],
    "description": "서버와 데이터센터 자원을 IaaS·PaaS·SaaS 형태로 기업에 제공하는 반복매출 중심 산업입니다.",
    "investorQuestion": "클라우드 지출 증가가 인프라 사업자와 소프트웨어 사업자 중 누구의 현금흐름으로 더 잘 전환되는가?",
    "pricingPower": "대규모 인프라, 높은 전환비용, 데이터와 개발도구가 결합된 플랫폼",
    "bottleneck": "전력과 컴퓨팅 용량, 고객 마이그레이션 역량, AI용 고성능 인프라",
    "profitTrap": "가격경쟁이 심한 범용 리셀링, 차별화 없는 관리서비스, 고객 획득비가 과도한 SaaS",
    "leadingIndicators": [
      "클라우드 사업자 매출 성장률",
      "잔여계약가치와 수주잔고",
      "기업 IT 예산과 워크로드 이전율"
    ],
    "analysisDate": "2026-08-12",
    "priority": 6,
    "relatedIndustryIds": [
      "ai-data-center",
      "generative-ai-agents",
      "data-platforms-analytics",
      "cybersecurity"
    ]
  },
  {
    "slug": "generative-ai-agents",
    "code": "AI-AGENT",
    "title": "생성형 AI·AI 에이전트",
    "englishTitle": "Generative AI & AI Agents",
    "category": "AI·디지털 인프라",
    "subcategory": "AI·디지털 인프라",
    "model": "platform",
    "stages": [
      "데이터·콘텐츠",
      "학습 인프라",
      "기초모델",
      "오케스트레이션·도구",
      "AI 에이전트",
      "업무 애플리케이션",
      "기업·소비자"
    ],
    "searchKeywords": [
      "생성형AI",
      "에이전트",
      "소프트웨어",
      "자동화"
    ],
    "description": "기초모델과 기업 데이터, 업무도구를 연결해 반복 업무와 의사결정을 자동화하는 소프트웨어 생태계입니다.",
    "investorQuestion": "모델 성능이 평준화될 때 고객 관계와 데이터, 업무 흐름을 소유하는 곳은 어디인가?",
    "pricingPower": "독점 데이터, 업무시스템 통합, 높은 전환비용과 명확한 생산성 개선을 제공하는 애플리케이션",
    "bottleneck": "신뢰성·보안·추론비용, 기업 데이터 연결, 실제 업무에 대한 권한과 책임 설계",
    "profitTrap": "기초모델 API를 단순 포장한 기능, 낮은 유지율, 사용량 증가만큼 원가가 커지는 서비스",
    "leadingIndicators": [
      "유료 좌석과 사용량",
      "기업 AI 예산",
      "추론비용 하락과 고객당 총이익"
    ],
    "analysisDate": "2026-08-12",
    "priority": 8,
    "relatedIndustryIds": [
      "cloud-computing",
      "data-platforms-analytics",
      "ai-semiconductors"
    ]
  },
  {
    "slug": "cybersecurity",
    "code": "CYBER",
    "title": "사이버보안",
    "englishTitle": "Cybersecurity",
    "category": "AI·디지털 인프라",
    "subcategory": "AI·디지털 인프라",
    "model": "platform",
    "stages": [
      "IT 자산",
      "ID·접근관리",
      "단말·네트워크",
      "클라우드·데이터 보안",
      "관제·MDR",
      "기업·정부"
    ],
    "searchKeywords": [
      "보안",
      "SaaS",
      "클라우드",
      "반복매출"
    ],
    "description": "기업의 계정·단말·네트워크·클라우드·데이터를 보호하고 사고 대응을 제공하는 필수 소프트웨어 산업입니다.",
    "investorQuestion": "보안 예산이 늘어도 수많은 도구 중 플랫폼화와 반복매출을 동시에 달성하는 기업은 누구인가?",
    "pricingPower": "핵심 시스템에 깊게 통합되고 사고 비용을 줄이며 여러 보안도구를 통합하는 플랫폼",
    "bottleneck": "보안 전문인력, 실시간 위협 데이터, 복잡한 멀티클라우드 환경",
    "profitTrap": "단일 기능형 도구, 높은 영업비용, 무료 번들에 쉽게 대체되는 제품",
    "leadingIndicators": [
      "연간 반복매출과 순매출유지율",
      "대형 보안사고 빈도",
      "플랫폼 모듈 채택 수"
    ],
    "analysisDate": "2026-08-12",
    "priority": 12,
    "relatedIndustryIds": [
      "cloud-computing",
      "data-platforms-analytics"
    ]
  },
  {
    "slug": "data-platforms-analytics",
    "code": "DATA",
    "title": "데이터 플랫폼·분석",
    "englishTitle": "Data Platforms & Analytics",
    "category": "AI·디지털 인프라",
    "subcategory": "AI·디지털 인프라",
    "model": "platform",
    "stages": [
      "데이터 원천",
      "수집·연결",
      "저장·레이크하우스",
      "처리·거버넌스",
      "BI·AI 분석",
      "의사결정·자동화"
    ],
    "searchKeywords": [
      "데이터",
      "분석",
      "레이크하우스",
      "AI"
    ],
    "description": "분산된 데이터를 수집·저장·정제·분석해 AI와 경영 의사결정에 사용할 수 있게 만드는 산업입니다.",
    "investorQuestion": "데이터가 늘어날수록 사용량과 전환비용이 함께 커지는 플랫폼은 어디인가?",
    "pricingPower": "데이터가 집중되고 다양한 도구가 연결되며 사용량 기반 확장이 가능한 핵심 플랫폼",
    "bottleneck": "데이터 품질, 거버넌스, 시스템 간 호환성, 비용 통제",
    "profitTrap": "단순 대시보드, 프로젝트성 SI 매출, 클라우드 원가를 통제하지 못하는 서비스",
    "leadingIndicators": [
      "고객당 사용량",
      "대형 고객 수",
      "클라우드 데이터 처리량과 계약잔액"
    ],
    "analysisDate": "2026-08-12",
    "priority": 24,
    "relatedIndustryIds": [
      "cloud-computing",
      "generative-ai-agents",
      "cybersecurity"
    ]
  },
  {
    "slug": "ai-semiconductors",
    "code": "AI-CHIP",
    "title": "AI 반도체",
    "englishTitle": "AI Semiconductors",
    "category": "반도체·첨단 제조",
    "subcategory": "반도체·첨단 제조",
    "model": "manufacturing",
    "stages": [
      "EDA·IP",
      "칩 설계",
      "파운드리",
      "HBM",
      "첨단 패키징",
      "가속기·보드",
      "서버",
      "클라우드·기업"
    ],
    "searchKeywords": [
      "GPU",
      "ASIC",
      "EDA",
      "AI"
    ],
    "description": "AI 학습과 추론에 필요한 GPU·ASIC·가속기와 관련 설계 생태계를 다룹니다.",
    "investorQuestion": "성능 경쟁이 지속될 때 설계, 제조, 메모리, 시스템 중 어느 단계가 초과이익을 지키는가?",
    "pricingPower": "검증된 소프트웨어 생태계, 최첨단 성능, 공급 제한과 높은 고객 전환비용",
    "bottleneck": "첨단 공정, HBM, 패키징 용량, 전력효율과 소프트웨어 호환성",
    "profitTrap": "소프트웨어 생태계가 약한 후발 칩, 단일 고객 의존 설계사, 재고 위험이 큰 유통",
    "leadingIndicators": [
      "AI 가속기 주문과 출하",
      "첨단 공정 가동률",
      "클라우드 AI 인프라 투자"
    ],
    "analysisDate": "2026-08-12",
    "priority": 2,
    "relatedIndustryIds": [
      "semiconductors",
      "hbm-memory",
      "semiconductor-equipment",
      "advanced-packaging"
    ],
    "parentIndustryId": "semiconductors"
  },
  {
    "slug": "hbm-memory",
    "code": "HBM",
    "title": "HBM·고성능 메모리",
    "englishTitle": "HBM & High-Performance Memory",
    "category": "반도체·첨단 제조",
    "subcategory": "반도체·첨단 제조",
    "model": "manufacturing",
    "stages": [
      "실리콘 웨이퍼",
      "DRAM 제조",
      "TSV·적층",
      "검사",
      "첨단 패키징",
      "GPU·가속기",
      "AI 서버"
    ],
    "searchKeywords": [
      "HBM",
      "메모리",
      "AI",
      "패키징"
    ],
    "description": "AI 가속기의 데이터 병목을 줄이는 고대역폭 메모리와 적층·검사 생태계입니다.",
    "investorQuestion": "공급 부족이 해소된 뒤에도 기술격차와 고객 인증이 높은 마진을 지켜줄 수 있는가?",
    "pricingPower": "선단 제품 수율, 고객 인증, 적층·열관리 기술과 제한된 공급자 수",
    "bottleneck": "수율, TSV 공정, 패키징 용량, 열관리와 고객 인증 기간",
    "profitTrap": "범용 메모리 공급과잉, 기술 전환 실패, 대규모 투자 후 가격 하락",
    "leadingIndicators": [
      "HBM 비트 출하",
      "평균판매가격",
      "주요 GPU 플랫폼 채택과 고객 인증"
    ],
    "analysisDate": "2026-08-12",
    "priority": 5,
    "relatedIndustryIds": [
      "memory-semiconductors",
      "ai-semiconductors",
      "advanced-packaging"
    ],
    "parentIndustryId": "memory-semiconductors"
  },
  {
    "slug": "semiconductor-equipment",
    "code": "SEMI-EQ",
    "title": "반도체 장비",
    "englishTitle": "Semiconductor Equipment",
    "category": "반도체·첨단 제조",
    "subcategory": "반도체·첨단 제조",
    "model": "manufacturing",
    "stages": [
      "정밀부품·소재",
      "노광",
      "증착",
      "식각·세정",
      "계측·검사",
      "웨이퍼 팹",
      "반도체",
      "전자제품·AI"
    ],
    "searchKeywords": [
      "노광",
      "증착",
      "식각",
      "검사"
    ],
    "description": "노광·증착·식각·세정·검사 등 반도체 미세공정을 가능하게 하는 장비 산업입니다.",
    "investorQuestion": "공정 난도가 올라갈수록 어떤 장비의 공정 기여도와 서비스 매출이 구조적으로 증가하는가?",
    "pricingPower": "공정 수율을 좌우하는 독점 기술, 긴 인증기간, 설치 기반에서 발생하는 서비스 매출",
    "bottleneck": "초정밀 광학·부품, 공정 레시피, 고객 인증, 엔지니어 서비스 역량",
    "profitTrap": "범용 부품, 특정 투자 사이클에 과도하게 노출된 장비, 고객 다변화가 약한 업체",
    "leadingIndicators": [
      "웨이퍼 팹 장비 지출",
      "수주잔고와 리드타임",
      "선단공정·메모리 설비투자"
    ],
    "analysisDate": "2026-08-12",
    "priority": 3,
    "relatedIndustryIds": [
      "semiconductors",
      "semiconductor-materials",
      "foundry"
    ],
    "parentIndustryId": "semiconductors"
  },
  {
    "slug": "advanced-packaging",
    "code": "PKG",
    "title": "첨단 패키징",
    "englishTitle": "Advanced Semiconductor Packaging",
    "category": "반도체·첨단 제조",
    "subcategory": "반도체·첨단 제조",
    "model": "manufacturing",
    "stages": [
      "기판·소재",
      "범핑·TSV",
      "본딩·칩렛 통합",
      "패키징 장비",
      "검사",
      "모듈",
      "AI 서버·전자제품"
    ],
    "searchKeywords": [
      "칩렛",
      "CoWoS",
      "기판",
      "후공정"
    ],
    "description": "여러 칩과 HBM을 고밀도로 연결해 성능과 전력효율을 높이는 후공정 생태계입니다.",
    "investorQuestion": "칩렛 시대에 기판·본딩·검사·열관리 중 어느 기술이 가장 강한 병목과 고객 락인을 만드는가?",
    "pricingPower": "고수율 미세 연결, 고급 기판, 열관리와 대형 고객 인증을 보유한 공급자",
    "bottleneck": "고급 기판, 본딩 장비, 수율과 열 방출, 대형 패키지 생산능력",
    "profitTrap": "표준화된 저사양 후공정, 설비 과잉, 인건비 경쟁 중심의 조립",
    "leadingIndicators": [
      "첨단 패키징 증설",
      "AI 가속기 출하",
      "고급 기판 가격과 가동률"
    ],
    "analysisDate": "2026-08-12",
    "priority": 10,
    "relatedIndustryIds": [
      "semiconductor-backend-packaging-testing",
      "ai-semiconductors",
      "hbm-memory"
    ],
    "parentIndustryId": "semiconductor-backend-packaging-testing"
  },
  {
    "slug": "industrial-robotics-automation",
    "code": "ROBOT",
    "title": "산업용 로봇·자동화",
    "englishTitle": "Industrial Robotics & Automation",
    "category": "반도체·첨단 제조",
    "subcategory": "반도체·첨단 제조",
    "model": "manufacturing",
    "stages": [
      "센서·서보·감속기",
      "제어기",
      "로봇 본체",
      "시스템 통합",
      "공장·물류 자동화",
      "소프트웨어·유지보수",
      "제조기업"
    ],
    "searchKeywords": [
      "로봇",
      "자동화",
      "스마트팩토리",
      "센서"
    ],
    "description": "센서·모터·감속기·제어기와 소프트웨어를 결합해 제조와 물류 작업을 자동화하는 산업입니다.",
    "investorQuestion": "로봇 보급이 늘 때 하드웨어 판매보다 반복적인 소프트웨어·서비스 수익을 만드는 곳은 어디인가?",
    "pricingPower": "정밀 핵심부품, 검증된 제어 소프트웨어, 현장 데이터와 설치 기반 서비스",
    "bottleneck": "고정밀 감속기·서보, 통합 엔지니어, 안전 인증과 현장 커스터마이징",
    "profitTrap": "저가 범용 로봇 조립, 일회성 SI 프로젝트, 서비스 매출이 약한 업체",
    "leadingIndicators": [
      "로봇 수주와 출하",
      "제조업 설비투자",
      "자동차·전자 업종 가동률"
    ],
    "analysisDate": "2026-08-12",
    "priority": 14,
    "relatedIndustryIds": []
  },
  {
    "slug": "power-grid-transformers",
    "code": "GRID",
    "title": "전력망·변압기",
    "englishTitle": "Power Grid & Transformers",
    "category": "에너지·전력",
    "subcategory": "에너지·전력",
    "model": "energy",
    "stages": [
      "발전",
      "초고압 송전",
      "변전소",
      "변압기·차단기",
      "배전망",
      "스마트그리드",
      "데이터센터·산업·가정"
    ],
    "searchKeywords": [
      "변압기",
      "송배전",
      "전력망",
      "데이터센터"
    ],
    "description": "발전된 전기를 고압 송전·변전·배전해 데이터센터와 산업·가정에 공급하는 필수 인프라입니다.",
    "investorQuestion": "전력 수요가 늘어날 때 장기 수주잔고와 가격 전가력을 가진 장비·부품은 무엇인가?",
    "pricingPower": "장기간 인증, 높은 신뢰성, 제한된 생산능력을 가진 대형 변압기와 핵심 전력장비",
    "bottleneck": "대형 변압기 생산능력, 전력망 인허가, 전기강판·구리, 전문인력",
    "profitTrap": "원재료 가격을 전가하지 못하는 고정가 계약, 저사양 범용 장비, 과도한 프로젝트 리스크",
    "leadingIndicators": [
      "전력망 투자예산",
      "변압기 수주잔고와 리드타임",
      "전력 수요와 신규 발전·데이터센터 접속"
    ],
    "analysisDate": "2026-08-12",
    "priority": 4,
    "relatedIndustryIds": [
      "renewable-power-generation",
      "solar",
      "wind-power",
      "ai-data-center"
    ]
  },
  {
    "slug": "nuclear-smr",
    "code": "NUCLEAR",
    "title": "원전·SMR",
    "englishTitle": "Nuclear Power & SMR",
    "category": "에너지·전력",
    "subcategory": "에너지·전력",
    "model": "energy",
    "stages": [
      "우라늄 채굴",
      "전환·농축",
      "핵연료",
      "원자로·기자재",
      "EPC·건설",
      "발전소 운영",
      "전력 판매",
      "해체·폐기물"
    ],
    "searchKeywords": [
      "원전",
      "SMR",
      "우라늄",
      "전력"
    ],
    "description": "우라늄 연료부터 원자로 설계·기자재·건설·운영·폐기물 관리까지 이어지는 장주기 산업입니다.",
    "investorQuestion": "정책 기대가 실제 수주와 현금흐름으로 전환될 때 가장 확실한 통행료 사업은 어디인가?",
    "pricingPower": "인증된 핵심 기자재, 연료 서비스, 장기 운영·정비와 높은 규제 진입장벽",
    "bottleneck": "규제 승인, 대형 프로젝트 금융, 전문 공급망, 건설기간과 비용 통제",
    "profitTrap": "책임 범위가 큰 고정가 EPC, 초기 기술 검증 전 과도한 투자, 정책 의존 프로젝트",
    "leadingIndicators": [
      "최종투자결정과 착공",
      "원전 수주·규제 승인",
      "우라늄·농축 서비스 계약"
    ],
    "analysisDate": "2026-08-12",
    "priority": 7,
    "relatedIndustryIds": [
      "traditional-power-generation",
      "uranium-nuclear-fuel-cycle",
      "power-grid-transformers"
    ]
  },
  {
    "slug": "lng",
    "code": "LNG",
    "title": "LNG",
    "englishTitle": "Liquefied Natural Gas",
    "category": "에너지·전력",
    "subcategory": "에너지·전력",
    "model": "energy",
    "stages": [
      "가스전",
      "집하·파이프라인",
      "액화",
      "LNG 운반선",
      "재기화 터미널",
      "파이프라인",
      "발전·산업·도시가스"
    ],
    "searchKeywords": [
      "천연가스",
      "액화",
      "운반선",
      "터미널"
    ],
    "description": "가스전 개발부터 액화·운송·재기화·발전까지 천연가스를 세계 시장에 연결하는 공급망입니다.",
    "investorQuestion": "LNG 가격이 움직일 때 상품가격에 베팅하지 않고 계약과 인프라로 돈을 버는 구간은 어디인가?",
    "pricingPower": "장기 사용계약이 있는 액화·터미널, 제한된 운송능력, 핵심 기자재와 서비스",
    "bottleneck": "액화설비, 운반선, 터미널 인허가, 장기 가스 공급계약",
    "profitTrap": "현물가격 방향에 의존하는 고비용 생산자, 과도한 차입 프로젝트, 용선료 급변 노출",
    "leadingIndicators": [
      "액화 프로젝트 최종투자결정",
      "LNG 운반선 발주·운임",
      "유럽·아시아 현물가격과 재고"
    ],
    "analysisDate": "2026-08-12",
    "priority": 9,
    "relatedIndustryIds": [
      "integrated-oil-gas",
      "pipelines-midstream",
      "gas-distribution",
      "shipbuilding-marine-equipment"
    ]
  },
  {
    "slug": "batteries-ess",
    "code": "ESS",
    "title": "배터리·에너지저장장치",
    "englishTitle": "Batteries & Energy Storage Systems",
    "category": "에너지·전력",
    "subcategory": "에너지·전력",
    "model": "energy",
    "stages": [
      "리튬·니켈·흑연",
      "양극·음극·전해질",
      "배터리 셀",
      "팩·BMS",
      "ESS 통합",
      "전력시장·고객",
      "재활용"
    ],
    "searchKeywords": [
      "배터리",
      "ESS",
      "전력",
      "재활용"
    ],
    "description": "광물·소재·셀·팩·전력제어를 결합해 전기를 저장하고 필요할 때 공급하는 산업입니다.",
    "investorQuestion": "배터리 가격이 하락할수록 셀 제조사와 시스템·전력시장 운영자 중 누가 더 많은 가치를 가져가는가?",
    "pricingPower": "안전성과 성능이 검증된 시스템, 장기 서비스, 전력시장 최적화 소프트웨어",
    "bottleneck": "계통 연결, 화재 안전, 핵심광물 공급, 프로젝트 금융과 전력시장 규칙",
    "profitTrap": "과잉설비 셀 제조, 원재료 가격 변동을 전가하지 못하는 계약, 낮은 차별화",
    "leadingIndicators": [
      "ESS 설치량과 수주",
      "배터리 원가와 셀 가격",
      "전력가격 변동성과 계통 접속 대기"
    ],
    "analysisDate": "2026-08-12",
    "priority": 15,
    "relatedIndustryIds": []
  },
  {
    "slug": "critical-minerals-rare-earths",
    "code": "MINERAL",
    "title": "핵심광물·희토류",
    "englishTitle": "Critical Minerals & Rare Earths",
    "category": "에너지·전력",
    "subcategory": "에너지·전력",
    "model": "energy",
    "stages": [
      "탐사",
      "채굴",
      "선광",
      "정제·분리",
      "금속·합금",
      "자석·배터리 소재",
      "전기차·전력·전자",
      "재활용"
    ],
    "searchKeywords": [
      "리튬",
      "희토류",
      "정제",
      "공급망"
    ],
    "description": "배터리·모터·반도체·전력망에 필요한 광물을 채굴·정제·소재화하는 전략 공급망입니다.",
    "investorQuestion": "광물 가격 급등보다 정제·분리·소재 기술과 장기 계약으로 안정적인 수익을 만드는 곳은 어디인가?",
    "pricingPower": "고순도 정제·분리 기술, 제한된 허가 자산, 고객 인증과 장기 공급계약",
    "bottleneck": "정제능력, 환경 인허가, 지정학적 집중, 프로젝트 개발기간",
    "profitTrap": "고비용 단일 광산, 원자재 가격 의존, 증설 시점이 가격 고점과 겹치는 사업",
    "leadingIndicators": [
      "광물 가격과 재고",
      "정제설비 증설",
      "장기 오프테이크 계약과 정책 지원"
    ],
    "analysisDate": "2026-08-12",
    "priority": 21,
    "relatedIndustryIds": [
      "lithium-nickel-cobalt",
      "rare-earth-permanent-magnets",
      "diversified-mining"
    ],
    "parentIndustryId": "diversified-mining"
  },
  {
    "slug": "obesity-drugs",
    "code": "GLP-1",
    "title": "비만치료제",
    "englishTitle": "Obesity Therapeutics",
    "category": "헬스케어·바이오",
    "subcategory": "헬스케어·바이오",
    "model": "healthcare",
    "stages": [
      "표적 발굴",
      "임상시험",
      "원료·바이오 생산",
      "충전·완제",
      "펜·주사기",
      "유통·PBM",
      "병원·약국",
      "환자"
    ],
    "searchKeywords": [
      "GLP-1",
      "제약",
      "임상",
      "의료"
    ],
    "description": "표적 발굴과 임상개발부터 원료·주사기·유통·보험급여까지 이어지는 고성장 치료 생태계입니다.",
    "investorQuestion": "시장 성장률보다 생산능력, 복약편의, 급여 접근성과 장기 환자 유지율을 누가 지배하는가?",
    "pricingPower": "차별화된 효능·안전성, 특허, 대규모 생산능력과 보험·유통 접근성",
    "bottleneck": "원료와 충전능력, 주사 디바이스, 보험급여, 환자 지속복용과 부작용 관리",
    "profitTrap": "차별화가 약한 후발 약물, 임상 실패, 높은 판매비와 가격인하 압력",
    "leadingIndicators": [
      "처방량과 환자 지속률",
      "생산능력 증설",
      "보험급여·가격 정책과 임상 데이터"
    ],
    "analysisDate": "2026-08-12",
    "priority": 11,
    "relatedIndustryIds": [
      "pharmaceuticals",
      "biotechnology",
      "digital-health-telemedicine"
    ],
    "parentIndustryId": "pharmaceuticals"
  },
  {
    "slug": "medical-devices-robotic-surgery",
    "code": "MEDTECH",
    "title": "의료기기·로봇수술",
    "englishTitle": "Medical Devices & Robotic Surgery",
    "category": "헬스케어·바이오",
    "subcategory": "헬스케어·바이오",
    "model": "healthcare",
    "stages": [
      "소재·정밀부품",
      "기기 설계",
      "임상·규제",
      "제조",
      "병원 구매",
      "설치·교육",
      "소모품·서비스",
      "시술·환자"
    ],
    "searchKeywords": [
      "의료기기",
      "로봇수술",
      "소모품",
      "병원"
    ],
    "description": "정밀부품과 규제 승인, 병원 설치 기반, 소모품·서비스 매출이 결합된 헬스케어 산업입니다.",
    "investorQuestion": "장비 판매 이후 소모품·시술·서비스가 반복될수록 경제성이 좋아지는 플랫폼은 어디인가?",
    "pricingPower": "임상적 효용, 의사 학습곡선, 설치 기반과 전용 소모품·서비스",
    "bottleneck": "규제 승인, 병원 예산, 의사 교육, 정밀부품과 품질관리",
    "profitTrap": "일회성 장비 판매, 차별화 없는 소모품, 상환가격 압박과 제품 리콜",
    "leadingIndicators": [
      "설치 대수",
      "시술 건수와 소모품 매출",
      "규제 승인·병원 설비투자"
    ],
    "analysisDate": "2026-08-12",
    "priority": 16,
    "relatedIndustryIds": [
      "medical-devices",
      "clinical-lab-diagnostics",
      "ai-diagnostics-digital-health"
    ],
    "parentIndustryId": "medical-devices"
  },
  {
    "slug": "ai-diagnostics-digital-health",
    "code": "HEALTH-AI",
    "title": "AI 진단·디지털 헬스",
    "englishTitle": "AI Diagnostics & Digital Health",
    "category": "헬스케어·바이오",
    "subcategory": "헬스케어·바이오",
    "model": "healthcare",
    "stages": [
      "의료데이터·기기",
      "알고리즘 개발",
      "임상 검증",
      "규제·수가",
      "병원 시스템 통합",
      "의료진",
      "환자 모니터링"
    ],
    "searchKeywords": [
      "의료AI",
      "진단",
      "디지털헬스",
      "데이터"
    ],
    "description": "의료데이터와 알고리즘을 임상 워크플로·원격 모니터링·치료 의사결정에 연결하는 산업입니다.",
    "investorQuestion": "높은 정확도보다 실제 병원 업무에 통합되고 보험수가를 받는 솔루션은 무엇인가?",
    "pricingPower": "임상 효용과 비용절감을 입증하고 병원 시스템에 깊게 통합된 솔루션",
    "bottleneck": "데이터 접근, 규제 승인, 보험수가, 병원 IT 통합과 의료진 신뢰",
    "profitTrap": "파일럿에 머무는 솔루션, 낮은 재구매율, 규제·수가 없는 소비자 앱",
    "leadingIndicators": [
      "유료 병원 수와 사용량",
      "규제 승인·수가 적용",
      "임상 결과와 재계약률"
    ],
    "analysisDate": "2026-08-12",
    "priority": 20,
    "relatedIndustryIds": [
      "digital-health-telemedicine",
      "clinical-lab-diagnostics",
      "medical-devices-robotic-surgery"
    ]
  },
  {
    "slug": "biopharma-cdmo",
    "code": "CDMO",
    "title": "바이오의약품 CDMO",
    "englishTitle": "Biopharma CDMO",
    "category": "헬스케어·바이오",
    "subcategory": "헬스케어·바이오",
    "model": "healthcare",
    "stages": [
      "신약 발굴",
      "세포주·공정개발",
      "임상용 생산",
      "상업 원액",
      "충전·완제",
      "품질·규제",
      "제약사 유통"
    ],
    "searchKeywords": [
      "CDMO",
      "바이오",
      "생산",
      "장기계약"
    ],
    "description": "제약사의 후보물질을 임상·상업 생산 규모로 이전하고 품질·규제 요건에 맞춰 제조하는 산업입니다.",
    "investorQuestion": "증설 경쟁 속에서 고객 전환비용과 장기 계약, 높은 가동률을 함께 확보한 생산자는 누구인가?",
    "pricingPower": "높은 품질 신뢰도, 복잡한 공정, 규제 이력과 고객 전환비용",
    "bottleneck": "숙련인력, 대형 배양·충전능력, 기술이전, 품질관리와 규제 대응",
    "profitTrap": "수요 확정 전 과잉 증설, 낮은 가동률, 단순 저가 생산 경쟁",
    "leadingIndicators": [
      "수주잔고와 가동률",
      "생물의약품 승인·임상 파이프라인",
      "신규 생산능력 가동 시점"
    ],
    "analysisDate": "2026-08-12",
    "priority": 18,
    "relatedIndustryIds": [
      "biotechnology",
      "pharmaceuticals",
      "cro-clinical-trials",
      "biosimilars"
    ]
  },
  {
    "slug": "senior-care-health-services",
    "code": "SENIOR",
    "title": "고령화 돌봄·의료서비스",
    "englishTitle": "Senior Care & Health Services",
    "category": "헬스케어·바이오",
    "subcategory": "헬스케어·바이오",
    "model": "healthcare",
    "stages": [
      "보험·정부·개인 재원",
      "병원·클리닉",
      "약국·진단",
      "재활·요양",
      "재택돌봄",
      "디지털 모니터링",
      "고령자·가족"
    ],
    "searchKeywords": [
      "고령화",
      "요양",
      "재택의료",
      "헬스서비스"
    ],
    "description": "병원·약국·재활·요양·재택관리와 보험 재원이 고령자와 가족의 장기 돌봄 수요를 지원하는 산업입니다.",
    "investorQuestion": "인력집약적 비용을 통제하면서 지역 밀도와 반복 이용을 통해 규모의 경제를 만드는 곳은 어디인가?",
    "pricingPower": "지역 네트워크, 높은 점유율, 전문 인력과 보험계약, 통합 돌봄 데이터",
    "bottleneck": "간호·돌봄 인력, 보험수가, 시설 허가, 지역별 공급 불균형",
    "profitTrap": "낮은 수가의 인력집약 서비스, 시설 과잉투자, 품질 문제와 높은 이직률",
    "leadingIndicators": [
      "고령인구와 이용률",
      "보험수가·정부정책",
      "인건비와 시설 가동률"
    ],
    "analysisDate": "2026-08-12",
    "priority": 30,
    "relatedIndustryIds": []
  },
  {
    "slug": "waste-management",
    "code": "WASTE",
    "title": "폐기물 처리",
    "englishTitle": "Waste Management",
    "category": "산업재·인프라",
    "subcategory": "산업재·인프라",
    "model": "manufacturing",
    "stages": [
      "폐기물 발생",
      "수거",
      "집하·운반",
      "선별",
      "재활용·처리",
      "소각·매립",
      "에너지·원료 회수"
    ],
    "searchKeywords": [
      "폐기물",
      "매립",
      "소각",
      "필수서비스"
    ],
    "description": "폐기물 수거·선별·재활용·소각·매립을 지역 기반 허가 자산과 장기 계약으로 운영하는 필수 산업입니다.",
    "investorQuestion": "폐기물 양이 늘어날 때 수거량보다 허가된 처리용량과 지역 밀도를 가진 사업자가 더 유리한 이유는 무엇인가?",
    "pricingPower": "허가가 제한된 처리시설, 높은 지역 밀도, 장기 계약과 자체 매립·소각 능력",
    "bottleneck": "신규 허가, 처리용량, 지역 주민 수용성, 운송거리와 환경 규제",
    "profitTrap": "단순 수거 하도급, 재활용 원재료 가격 의존, 처리시설 없이 운송만 하는 사업",
    "leadingIndicators": [
      "처리단가와 물량",
      "매립·소각 잔여용량",
      "건설·산업 활동과 환경 규제"
    ],
    "analysisDate": "2026-08-12",
    "priority": 13,
    "relatedIndustryIds": [
      "recycling-circular-economy",
      "pollution-control-equipment",
      "water-utilities"
    ]
  },
  {
    "slug": "industrial-gases",
    "code": "GAS",
    "title": "산업용 가스",
    "englishTitle": "Industrial Gases",
    "category": "산업재·인프라",
    "subcategory": "산업재·인프라",
    "model": "manufacturing",
    "stages": [
      "공기·원료",
      "분리·생산설비",
      "온사이트 플랜트",
      "파이프라인·벌크·실린더",
      "고객 공정",
      "유지보수·계약갱신"
    ],
    "searchKeywords": [
      "산소",
      "질소",
      "수소",
      "장기계약"
    ],
    "description": "산소·질소·수소·특수가스를 현장설비·파이프라인·벌크·실린더로 공급하는 장기계약형 산업입니다.",
    "investorQuestion": "가스 자체보다 고객 공장에 붙어 있는 설비와 계약 구조가 왜 높은 전환비용을 만드는가?",
    "pricingPower": "고객 현장에 설치된 설비, 장기 인수계약, 높은 안전·품질 신뢰도와 지역 네트워크",
    "bottleneck": "대규모 초기자본, 에너지 비용, 고객 공장 인허가, 초고순도 품질관리",
    "profitTrap": "현물 판매 비중이 높은 유통, 낮은 밀도의 실린더 배송, 전력비 전가가 어려운 계약",
    "leadingIndicators": [
      "온사이트 신규 프로젝트",
      "산업생산과 고객 가동률",
      "전력비·계약 가격조정"
    ],
    "analysisDate": "2026-08-12",
    "priority": 19,
    "relatedIndustryIds": [
      "semiconductor-materials",
      "basic-chemicals-synthetic-fibers",
      "hydrogen-ammonia"
    ]
  },
  {
    "slug": "shipbuilding-shipping",
    "code": "MARINE",
    "title": "조선·해운",
    "englishTitle": "Shipbuilding & Shipping",
    "category": "산업재·인프라",
    "subcategory": "산업재·인프라",
    "model": "manufacturing",
    "stages": [
      "후판·엔진·기자재",
      "선박 설계",
      "조선소",
      "금융·선급",
      "선주·운항",
      "항만·물류",
      "화주"
    ],
    "searchKeywords": [
      "조선",
      "해운",
      "LNG선",
      "기자재"
    ],
    "description": "선박 기자재·조선소·선주·항만이 세계 교역과 에너지 운송을 연결하는 경기순환형 산업입니다.",
    "investorQuestion": "발주 호황에서 조선소, 기자재, 선주 중 누가 가격과 계약조건을 가장 유리하게 확보하는가?",
    "pricingPower": "특수선 기술, 제한된 도크, 인증된 핵심 기자재, 공급이 부족한 선복",
    "bottleneck": "도크와 숙련인력, 엔진·기자재, 선급 인증, 금융과 환경규제 대응",
    "profitTrap": "원가 상승을 반영 못한 장기 고정가 수주, 선가 고점의 과잉 발주, 높은 운임 변동성",
    "leadingIndicators": [
      "신조선가와 수주잔고",
      "운임·선복 공급",
      "선박 해체와 환경규제"
    ],
    "analysisDate": "2026-08-12",
    "priority": 17,
    "relatedIndustryIds": [
      "shipbuilding-marine-equipment",
      "maritime-transport",
      "lng"
    ]
  },
  {
    "slug": "logistics-warehouse-automation",
    "code": "LOGI",
    "title": "물류·창고 자동화",
    "englishTitle": "Logistics & Warehouse Automation",
    "category": "산업재·인프라",
    "subcategory": "산업재·인프라",
    "model": "manufacturing",
    "stages": [
      "화주·판매자",
      "물류센터",
      "컨베이어·로봇",
      "WMS·제어",
      "풀필먼트",
      "간선운송",
      "라스트마일",
      "소비자"
    ],
    "searchKeywords": [
      "물류",
      "창고",
      "자동화",
      "풀필먼트"
    ],
    "description": "창고 설비·로봇·WMS·운송망을 결합해 주문을 보관·피킹·배송하는 공급망 산업입니다.",
    "investorQuestion": "전자상거래 물량 증가가 누구에게는 매출만 늘리고 누구에게는 규모의 경제를 만드는가?",
    "pricingPower": "고밀도 물류망, 핵심 소프트웨어, 고객 운영에 깊게 통합된 자동화와 장기 계약",
    "bottleneck": "좋은 입지, 자동화 통합인력, 피크 수요 처리, 라스트마일 비용",
    "profitTrap": "차별화 없는 운송, 낮은 가동률의 물류센터, 고객 한 곳에 의존한 맞춤 설비",
    "leadingIndicators": [
      "택배·풀필먼트 물량",
      "물류센터 공실률",
      "자동화 수주와 고객당 처리량"
    ],
    "analysisDate": "2026-08-12",
    "priority": 25,
    "relatedIndustryIds": [
      "ecommerce-fulfillment",
      "construction-material-handling-equipment",
      "parcel-express"
    ]
  },
  {
    "slug": "space-satellite",
    "code": "SPACE",
    "title": "우주·위성통신",
    "englishTitle": "Space & Satellite Communications",
    "category": "산업재·인프라",
    "subcategory": "산업재·인프라",
    "model": "manufacturing",
    "stages": [
      "반도체·부품",
      "위성 제조",
      "발사체",
      "발사 서비스",
      "위성운영",
      "지상국",
      "통신·관측 데이터",
      "정부·기업·소비자"
    ],
    "searchKeywords": [
      "위성",
      "발사체",
      "통신",
      "우주데이터"
    ],
    "description": "위성 부품·제조·발사·지상국·데이터 서비스가 연결되는 고위험·장기 성장 산업입니다.",
    "investorQuestion": "발사 횟수보다 반복적인 통신·관측 데이터와 지상 인프라 수익을 만드는 곳은 어디인가?",
    "pricingPower": "희소한 주파수·궤도, 검증된 발사 신뢰성, 독점 데이터와 장기 정부 계약",
    "bottleneck": "발사 신뢰성, 자본조달, 주파수·규제, 위성 수명과 지상망 구축",
    "profitTrap": "수익화 전 대규모 위성망 투자, 일회성 하드웨어 판매, 낮은 발사 성공률",
    "leadingIndicators": [
      "발사 일정과 성공률",
      "수주잔고·정부계약",
      "가입자·데이터 매출과 위성 가동률"
    ],
    "analysisDate": "2026-08-12",
    "priority": 23,
    "relatedIndustryIds": [
      "aerospace",
      "optical-communications",
      "drones-uam"
    ]
  },
  {
    "slug": "payments-platforms",
    "code": "PAY",
    "title": "결제 플랫폼",
    "englishTitle": "Payment Platforms",
    "category": "소비·플랫폼",
    "subcategory": "소비·플랫폼",
    "model": "platform",
    "stages": [
      "소비자",
      "가맹점",
      "게이트웨이·PSP",
      "매입사",
      "카드망·계좌이체",
      "발급사·은행",
      "정산·데이터 서비스"
    ],
    "searchKeywords": [
      "핀테크",
      "결제",
      "네트워크",
      "수수료"
    ],
    "description": "소비자와 가맹점, 은행, 카드 네트워크를 연결해 승인·정산·데이터·부가서비스 수익을 만드는 산업입니다.",
    "investorQuestion": "결제액이 늘어날 때 규제와 가격경쟁을 이기고 네트워크 효과를 유지하는 사업자는 누구인가?",
    "pricingPower": "광범위한 수용망, 높은 승인율, 위험관리 데이터와 가맹점용 부가서비스",
    "bottleneck": "규제·라이선스, 사기방지, 은행 연결, 글로벌 현지화와 안정적인 처리 인프라",
    "profitTrap": "단순 결제대행, 높은 보조금과 고객획득비, 신용손실을 잘못 떠안는 사업",
    "leadingIndicators": [
      "총결제액과 처리건수",
      "테이크레이트",
      "가맹점 유지율과 부가서비스 침투율"
    ],
    "analysisDate": "2026-08-12",
    "priority": 22,
    "relatedIndustryIds": [
      "transaction-processing-payment-infrastructure",
      "ecommerce-fulfillment",
      "blockchain-crypto-infrastructure"
    ]
  },
  {
    "slug": "online-advertising",
    "code": "ADTECH",
    "title": "온라인 광고",
    "englishTitle": "Online Advertising",
    "category": "소비·플랫폼",
    "subcategory": "소비·플랫폼",
    "model": "platform",
    "stages": [
      "광고주",
      "대행사·DSP",
      "광고거래소",
      "퍼블리셔·플랫폼",
      "타기팅·측정",
      "소비자",
      "구매 전환"
    ],
    "searchKeywords": [
      "광고",
      "플랫폼",
      "데이터",
      "경매"
    ],
    "description": "광고주 예산을 데이터·경매·미디어 지면과 연결해 소비자의 발견과 구매 전환을 만드는 산업입니다.",
    "investorQuestion": "개인정보 규제가 강화될수록 이용자 관계와 1차 데이터를 직접 보유한 플랫폼이 왜 유리한가?",
    "pricingPower": "대규모 이용자 트래픽, 구매의도 데이터, 폐쇄형 측정과 높은 광고 효율",
    "bottleneck": "정확한 측정, 개인정보 규제, 광고 사기, 양질의 지면과 이용자 데이터",
    "profitTrap": "차별화 없는 중개, 낮은 투명성, 트래픽 구매에 의존하는 미디어",
    "leadingIndicators": [
      "광고 단가와 노출량",
      "광고주 수·광고 효율",
      "전자상거래와 브랜드 마케팅 예산"
    ],
    "analysisDate": "2026-08-12",
    "priority": 26,
    "relatedIndustryIds": [
      "advertising-media-agencies",
      "consumer-digital-platforms",
      "ott-streaming-creator-economy"
    ]
  },
  {
    "slug": "restaurant-reservation-platforms",
    "code": "DINING",
    "title": "외식·예약 플랫폼",
    "englishTitle": "Restaurant & Reservation Platforms",
    "category": "소비·플랫폼",
    "subcategory": "소비·플랫폼",
    "model": "platform",
    "stages": [
      "소비자 발견",
      "검색·콘텐츠",
      "예약·대기 플랫폼",
      "매장 CRM·POS",
      "광고·결제",
      "레스토랑",
      "재방문 고객"
    ],
    "searchKeywords": [
      "외식",
      "예약",
      "POS",
      "광고"
    ],
    "description": "고객 발견·예약·대기·결제·CRM과 매장 운영을 연결하는 지역 네트워크형 플랫폼 산업입니다.",
    "investorQuestion": "예약 건수보다 소비자 트래픽과 매장 운영데이터를 함께 확보한 플랫폼이 왜 강한가?",
    "pricingPower": "소비자 트래픽과 인기 매장 공급을 동시에 확보한 양면시장, 운영도구와 결제 결합",
    "bottleneck": "인기 매장 확보, 지역별 밀도, 노쇼 관리, POS·결제 통합",
    "profitTrap": "할인쿠폰 의존, 지역 밀도가 낮은 확장, 예약 수수료만으로 경쟁하는 플랫폼",
    "leadingIndicators": [
      "월간 이용자와 예약건수",
      "활성 매장 수",
      "광고·결제·소프트웨어 매출 비중"
    ],
    "analysisDate": "2026-08-12",
    "priority": 27,
    "relatedIndustryIds": [
      "restaurants-bars",
      "consumer-digital-platforms",
      "payments-platforms"
    ]
  },
  {
    "slug": "golf-industry",
    "code": "GOLF",
    "title": "골프산업",
    "englishTitle": "Golf Industry",
    "category": "소비·플랫폼",
    "subcategory": "소비·플랫폼",
    "model": "platform",
    "stages": [
      "장비·의류",
      "유통",
      "골프장·연습장",
      "레슨",
      "예약·운영 기술",
      "대회·미디어",
      "골퍼"
    ],
    "searchKeywords": [
      "골프장",
      "연습장",
      "레슨",
      "장비"
    ],
    "description": "장비·의류·골프장·연습장·레슨·예약·미디어가 골퍼의 지속적인 참여와 지출을 만드는 산업입니다.",
    "investorQuestion": "신규 골퍼 유입보다 반복 방문·레슨·회원권·소모품 지출을 오래 붙잡는 사업은 무엇인가?",
    "pricingPower": "좋은 입지와 제한된 티타임, 강한 브랜드, 회원 데이터와 반복 이용 프로그램",
    "bottleneck": "부지·인허가, 계절성, 강사 품질, 지역 수요와 시설 가동률",
    "profitTrap": "재고가 많은 유통, 유행 의존 장비, 낮은 가동률과 고정비가 큰 시설",
    "leadingIndicators": [
      "라운드 수와 이용객",
      "장비 판매·재고",
      "회원 재등록률과 객단가"
    ],
    "analysisDate": "2026-08-12",
    "priority": 28,
    "relatedIndustryIds": [
      "sporting-recreational-goods",
      "sports-leisure-services",
      "travel-tourism"
    ]
  },
  {
    "slug": "collectibles-auctions",
    "code": "COLLECT",
    "title": "수집품·경매산업",
    "englishTitle": "Collectibles & Auctions",
    "category": "소비·플랫폼",
    "subcategory": "소비·플랫폼",
    "model": "platform",
    "stages": [
      "창작자·브랜드",
      "1차 판매",
      "감정·등급",
      "마켓플레이스·경매",
      "결제",
      "물류·보험·보관",
      "수집가·투자자"
    ],
    "searchKeywords": [
      "경매",
      "수집품",
      "인증",
      "마켓플레이스"
    ],
    "description": "브랜드·창작자·감정·등급·마켓플레이스·경매·보관이 희소 자산의 유통과 가격발견을 만드는 산업입니다.",
    "investorQuestion": "거래 열기가 식어도 인증·데이터·신뢰와 반복 수수료를 유지할 수 있는 플랫폼은 어디인가?",
    "pricingPower": "희소 매물, 신뢰받는 인증·등급, 거래 데이터와 강한 구매자·판매자 네트워크",
    "bottleneck": "진품 신뢰, 고품질 매물 확보, 유동성, 보관·보험과 규제",
    "profitTrap": "재고를 직접 떠안는 딜러, 투기 열기에 의존한 플랫폼, 위조·분쟁 비용이 큰 거래",
    "leadingIndicators": [
      "총거래액과 경매 낙찰률",
      "활성 구매자·판매자",
      "재구매율과 감정·등급 처리량"
    ],
    "analysisDate": "2026-08-12",
    "priority": 29,
    "relatedIndustryIds": [
      "luxury-goods",
      "specialty-retail",
      "blockchain-crypto-infrastructure"
    ]
  }
];

export const coreIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "핵심 산업",
    isCore: true,
    analysisDate: "2026-08-12",
    priorityStart: 1,
  },
  coreSeeds,
);
