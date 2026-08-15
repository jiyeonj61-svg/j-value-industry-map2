import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "병원·의료시설",
    "englishTitle": "Hospitals & Medical Facilities",
    "slug": "hospitals-medical-facilities",
    "stages": [
      "자본·부지 조달",
      "의료시설 구축",
      "의료진·장비 확보",
      "진료·수술·입원",
      "보험청구·수납",
      "퇴원·후속관리",
      "환자·보험자"
    ],
    "model": "healthcare",
    "subcategory": "의료서비스",
    "searchKeywords": [
      "병원",
      "의료시설",
      "입원"
    ],
    "code": "HLT-01"
  },
  {
    "title": "관리형 의료·헬스플랜",
    "englishTitle": "Managed Care & Health Plans",
    "slug": "managed-care-health-plans",
    "stages": [
      "보험료·고용주 계약",
      "가입자 모집",
      "의료 네트워크 구성",
      "급여설계·사전승인",
      "진료비 심사·지급",
      "질병관리·갱신",
      "가입자·고용주"
    ],
    "model": "finance",
    "subcategory": "헬스플랜",
    "searchKeywords": [
      "건강보험",
      "관리형 의료",
      "HMO"
    ],
    "code": "HLT-02"
  },
  {
    "title": "질병관리·헬스케어 운영서비스",
    "englishTitle": "Disease Management & Healthcare Operations Services",
    "slug": "disease-management-healthcare-operations",
    "stages": [
      "환자·보험자 수요",
      "건강데이터 수집",
      "위험군 분류",
      "케어 프로그램 운영",
      "의료기관 연계",
      "성과 측정·청구",
      "환자·고용주·보험자"
    ],
    "model": "healthcare",
    "subcategory": "헬스케어 운영",
    "searchKeywords": [
      "질병관리",
      "케어매니지먼트",
      "의료운영"
    ],
    "code": "HLT-03"
  },
  {
    "title": "기타 헬스케어 서비스",
    "englishTitle": "Other Healthcare Services",
    "slug": "other-healthcare-services",
    "stages": [
      "의료 수요 발굴",
      "전문인력·시설 확보",
      "서비스 설계",
      "진료지원·운영",
      "청구·정산",
      "품질관리·재이용",
      "환자·의료기관"
    ],
    "model": "healthcare",
    "subcategory": "의료지원 서비스",
    "searchKeywords": [
      "의료지원",
      "헬스케어 아웃소싱"
    ],
    "code": "HLT-04"
  },
  {
    "title": "의료기기",
    "englishTitle": "Medical Devices",
    "slug": "medical-devices",
    "stages": [
      "정밀소재·부품",
      "연구개발·설계",
      "임상·인허가",
      "기기 제조",
      "병원 유통·설치",
      "소모품·서비스",
      "의료진·환자"
    ],
    "model": "healthcare",
    "subcategory": "의료기기",
    "searchKeywords": [
      "진단기기",
      "수술기기",
      "FDA"
    ],
    "relatedIndustryIds": [
      "medical-devices-robotic-surgery",
      "clinical-lab-diagnostics",
      "medical-consumables"
    ],
    "code": "HLT-05"
  },
  {
    "title": "의료소모품",
    "englishTitle": "Medical Supplies & Consumables",
    "slug": "medical-consumables",
    "stages": [
      "원재료",
      "제품 설계·인증",
      "대량 제조",
      "멸균·품질검사",
      "병원·약국 유통",
      "반복 사용·폐기",
      "의료기관·환자"
    ],
    "model": "healthcare",
    "subcategory": "의료소모품",
    "searchKeywords": [
      "소모품",
      "멸균",
      "병원유통"
    ],
    "code": "HLT-06"
  },
  {
    "title": "임상검사·진단 서비스",
    "englishTitle": "Clinical Laboratory & Diagnostic Services",
    "slug": "clinical-lab-diagnostics",
    "stages": [
      "검사 의뢰",
      "검체 채취·물류",
      "시약·장비",
      "검사·분석",
      "판독·품질관리",
      "보험청구·결과전달",
      "의료진·환자"
    ],
    "model": "healthcare",
    "subcategory": "진단 서비스",
    "searchKeywords": [
      "진단검사",
      "검체",
      "임상검사"
    ],
    "relatedIndustryIds": [
      "ai-diagnostics-digital-health",
      "medical-devices"
    ],
    "code": "HLT-07"
  },
  {
    "title": "바이오테크",
    "englishTitle": "Biotechnology",
    "slug": "biotechnology",
    "stages": [
      "기초연구·표적발굴",
      "후보물질 개발",
      "전임상",
      "임상시험",
      "허가·기술이전",
      "생산·상업화",
      "환자·의료체계"
    ],
    "model": "healthcare",
    "subcategory": "바이오의약",
    "searchKeywords": [
      "바이오",
      "신약개발",
      "임상"
    ],
    "relatedIndustryIds": [
      "pharmaceuticals",
      "cro-clinical-trials",
      "biopharma-cdmo"
    ],
    "code": "HLT-08"
  },
  {
    "title": "제약",
    "englishTitle": "Pharmaceuticals",
    "slug": "pharmaceuticals",
    "stages": [
      "표적·후보물질",
      "전임상 연구",
      "임상시험",
      "규제 허가·약가",
      "원료·완제 생산",
      "도매·병원·약국",
      "환자·보험자"
    ],
    "model": "healthcare",
    "subcategory": "제약",
    "searchKeywords": [
      "의약품",
      "신약",
      "제네릭"
    ],
    "relatedIndustryIds": [
      "biotechnology",
      "obesity-drugs",
      "biosimilars",
      "cell-gene-therapy"
    ],
    "description": "후보물질 발굴부터 임상·허가·생산·유통을 거쳐 환자에게 의약품을 제공하고 특허·급여·상업화 역량으로 가치를 회수하는 산업입니다.",
    "investorQuestion": "임상 성공 가능성과 특허기간을 감안했을 때 연구개발비가 반복 가능한 현금흐름으로 전환되는 사업모델은 무엇인가?",
    "pricingPower": "임상적으로 차별화된 치료효과, 특허·허가 독점, 의사 처방 습관과 보험 급여 접근성",
    "bottleneck": "임상시험 성공률, 규제 허가, 생산 품질, 약가·급여 협상과 특허 만료",
    "profitTrap": "후기 임상 실패 위험을 과소평가하거나, 특허 만료 전 후속 파이프라인 없이 판매비와 인수비용만 확대하는 사업자",
    "leadingIndicators": [
      "임상 마일스톤·허가 일정",
      "처방량·시장 접근성",
      "특허 만료·파이프라인 생산성"
    ],
    "code": "HLT-09"
  },
  {
    "title": "대마·카나비스 의약산업",
    "englishTitle": "Medical Cannabis Industry",
    "slug": "medical-cannabis",
    "stages": [
      "품종·종자",
      "재배·추출",
      "성분 표준화",
      "임상·규제 승인",
      "의약품 제조",
      "약국·의료 유통",
      "환자"
    ],
    "model": "healthcare",
    "subcategory": "카나비스 의약",
    "searchKeywords": [
      "의료용 대마",
      "카나비스",
      "CBD"
    ],
    "code": "HLT-10"
  }
];

export const healthcareBaseIndustries = defineIndustries(
  {
    mapType: "base",
    sector: "헬스케어",
    category: "헬스케어",
    priorityStart: 1200,
  },
  seeds,
);
