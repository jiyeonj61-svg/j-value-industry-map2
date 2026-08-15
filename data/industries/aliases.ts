import type { AliasMapping } from "@/data/industries/types";

/**
 * 동일한 산업 범위를 다른 이름으로 부르는 경우만 수동 통합합니다.
 * 상위 산업과 세부 산업이 다른 경우에는 별도 지도를 유지하고 parent/related 관계로 연결합니다.
 */
export const aliasMappings: AliasMapping[] = [
  { alias: "AI 가속기·GPU·NPU", targetId: "ai-semiconductors" },
  { alias: "GPU·NPU 가속기", targetId: "ai-semiconductors" },
  { alias: "반도체 제조장비", targetId: "semiconductor-equipment" },
  { alias: "송배전망·변압기·전력기기", targetId: "power-grid-transformers" },
  { alias: "송배전 전력기기", targetId: "power-grid-transformers" },
  { alias: "원자력발전", targetId: "nuclear-smr" },
  { alias: "원전 산업", targetId: "nuclear-smr" },
  { alias: "GLP-1 치료제", targetId: "obesity-drugs" },
  { alias: "비만·당뇨·GLP-1 치료제", targetId: "obesity-drugs" },
  { alias: "CMO·CDMO", targetId: "biopharma-cdmo" },
  { alias: "바이오 CMO", targetId: "biopharma-cdmo" },
  { alias: "디지털 결제·핀테크", targetId: "payments-platforms" },
  { alias: "핀테크 결제", targetId: "payments-platforms" },
  { alias: "산업용 로봇", targetId: "industrial-robotics-automation" },
  { alias: "공장 자동화 로봇", targetId: "industrial-robotics-automation" },
  { alias: "데이터 분석·옵저버빌리티", targetId: "data-platforms-analytics" },
  { alias: "빅데이터·데이터 분석·옵저버빌리티", targetId: "data-platforms-analytics" },
  { alias: "산업가스", targetId: "industrial-gases" },
  { alias: "우주·위성", targetId: "space-satellite" },
  { alias: "위성 산업", targetId: "space-satellite" },
  { alias: "폐기물 처리·환경서비스", targetId: "waste-management" },
  { alias: "폐기물·환경서비스", targetId: "waste-management" },
  { alias: "AI 인프라 데이터센터", targetId: "ai-data-center" },
  { alias: "클라우드 인프라", targetId: "cloud-computing" },
  { alias: "배터리·ESS", targetId: "batteries-ess" },
  { alias: "고대역폭 메모리", targetId: "hbm-memory" },
];
