import { defineIndustries } from "@/data/industries/factory";
import type { IndustrySeed } from "@/data/industries/types";

const seeds: IndustrySeed[] = [
  {
    "title": "CRO·임상시험",
    "englishTitle": "CRO & Clinical Trials",
    "slug": "cro-clinical-trials",
    "stages": [
      "제약사 개발계획",
      "시험 설계·규제문서",
      "임상기관·환자 모집",
      "임상 운영·모니터링",
      "데이터관리·통계",
      "보고서·허가 지원",
      "제약·바이오 고객"
    ],
    "model": "healthcare",
    "subcategory": "차세대 헬스케어",
    "searchKeywords": [
      "CRO",
      "임상시험",
      "환자모집"
    ],
    "parentIndustryId": "biotechnology",
    "relatedIndustryIds": [
      "pharmaceuticals",
      "biopharma-cdmo"
    ],
    "code": "TH-HLT-01"
  },
  {
    "title": "바이오시밀러",
    "englishTitle": "Biosimilars",
    "slug": "biosimilars",
    "stages": [
      "오리지널 특허·분석",
      "세포주·공정 개발",
      "비교분석·임상",
      "규제 허가",
      "대규모 바이오 생산",
      "병원·약국 유통",
      "환자·보험자"
    ],
    "model": "healthcare",
    "subcategory": "차세대 헬스케어",
    "searchKeywords": [
      "바이오시밀러",
      "복제약",
      "항체"
    ],
    "parentIndustryId": "pharmaceuticals",
    "relatedIndustryIds": [
      "biopharma-cdmo",
      "biotechnology"
    ],
    "code": "TH-HLT-02"
  },
  {
    "title": "세포·유전자 치료제",
    "englishTitle": "Cell & Gene Therapies",
    "slug": "cell-gene-therapy",
    "stages": [
      "벡터·세포 원료",
      "치료제 설계",
      "전임상·임상",
      "환자 채취·제조",
      "품질·콜드체인",
      "병원 투여·추적",
      "희귀·중증 환자"
    ],
    "model": "healthcare",
    "subcategory": "차세대 헬스케어",
    "searchKeywords": [
      "유전자치료",
      "세포치료",
      "CGT"
    ],
    "parentIndustryId": "biotechnology",
    "relatedIndustryIds": [
      "pharmaceuticals",
      "biopharma-cdmo"
    ],
    "code": "TH-HLT-03"
  },
  {
    "title": "디지털 헬스·원격의료",
    "englishTitle": "Digital Health & Telemedicine",
    "slug": "digital-health-telemedicine",
    "stages": [
      "환자·건강데이터",
      "앱·센서·플랫폼",
      "의료진 연결",
      "원격상담·모니터링",
      "처방·검사·결제",
      "보험·기업 계약",
      "환자·고용주·의료기관"
    ],
    "model": "platform",
    "subcategory": "차세대 헬스케어",
    "searchKeywords": [
      "원격의료",
      "디지털헬스",
      "텔레메디슨"
    ],
    "parentIndustryId": "other-healthcare-services",
    "relatedIndustryIds": [
      "ai-diagnostics-digital-health",
      "disease-management-healthcare-operations"
    ],
    "code": "TH-HLT-04"
  },
  {
    "title": "동물의약품·애니멀헬스",
    "englishTitle": "Animal Health & Veterinary Medicines",
    "slug": "animal-health",
    "stages": [
      "동물질병 연구",
      "백신·의약품 개발",
      "임상·규제 승인",
      "제조·품질관리",
      "수의사·농장 유통",
      "진단·예방서비스",
      "반려동물·축산농가"
    ],
    "model": "healthcare",
    "subcategory": "차세대 헬스케어",
    "searchKeywords": [
      "애니멀헬스",
      "동물의약품",
      "수의"
    ],
    "parentIndustryId": "pharmaceuticals",
    "code": "TH-HLT-05"
  }
];

export const nextHealthcareThemeIndustries = defineIndustries(
  {
    mapType: "theme",
    sector: "융합·테마",
    category: "차세대 헬스케어",
    priorityStart: 4700,
  },
  seeds,
);
