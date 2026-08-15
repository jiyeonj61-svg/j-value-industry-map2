# 산업 밸류체인 지도 V2 구현·검증 보고서

기준일: 2026-08-15

## 1. 최종 고유 산업 수

- **247개**
- 기존 핵심 30개와 요청된 기본·융합 후보군을 합친 뒤, 동일 범위 산업을 alias로 통합한 실제 고유 수입니다.

## 2. 핵심 산업 수

- **30개**
- 기존 데이터·slug·URL·우선순위를 그대로 보존했습니다.
- 기존 원본과 신규 `core.ts`의 핵심 필드를 비교한 결과 차이 **0건**입니다.

## 3. 기본 산업 수

- **172개**
- 요청 후보 173개 중 `폐기물 처리·환경서비스`는 기존 핵심 산업 `폐기물 처리`와 동일 범위로 판단해 alias로 통합했습니다.

## 4. 융합·테마 산업 수

- **75개**
- 기존 핵심 산업 30개가 `mapType: "theme"`에 포함됩니다.
- 새로 생성된 비핵심 융합·테마 산업은 **45개**입니다.

## 5. 전체 밸류체인 단계 수

- **1,726개**
- 모든 산업은 최소 5단계 이상이며, 대부분 7단계입니다.

## 6. 기존 산업과 통합된 alias 목록

1. AI 가속기·GPU·NPU → AI 반도체
2. GPU·NPU 가속기 → AI 반도체
3. 반도체 제조장비 → 반도체 장비
4. 송배전망·변압기·전력기기 → 전력망·변압기
5. 송배전 전력기기 → 전력망·변압기
6. 원자력발전 → 원전·SMR
7. 원전 산업 → 원전·SMR
8. GLP-1 치료제 → 비만치료제
9. 비만·당뇨·GLP-1 치료제 → 비만치료제
10. CMO·CDMO → 바이오의약품 CDMO
11. 바이오 CMO → 바이오의약품 CDMO
12. 디지털 결제·핀테크 → 결제 플랫폼
13. 핀테크 결제 → 결제 플랫폼
14. 산업용 로봇 → 산업용 로봇·자동화
15. 공장 자동화 로봇 → 산업용 로봇·자동화
16. 데이터 분석·옵저버빌리티 → 데이터 플랫폼·분석
17. 빅데이터·데이터 분석·옵저버빌리티 → 데이터 플랫폼·분석
18. 산업가스 → 산업용 가스
19. 우주·위성 → 우주·위성통신
20. 위성 산업 → 우주·위성통신
21. 폐기물 처리·환경서비스 → 폐기물 처리
22. 폐기물·환경서비스 → 폐기물 처리
23. AI 인프라 데이터센터 → AI 데이터센터
24. 클라우드 인프라 → 클라우드 컴퓨팅
25. 배터리·ESS → 배터리·에너지저장장치
26. 고대역폭 메모리 → HBM·고성능 메모리

## 7. 새로 생성한 산업 수

- **217개**
- 기본 산업 172개 + 신규 비핵심 융합·테마 45개입니다.

## 8. 변경한 파일 목록

### 기존 파일 수정

- `README.md`
- `app/globals.css`
- `app/page.tsx`
- `app/industries/[slug]/page.tsx`
- `app/sitemap.ts`
- `components/IndustryCard.tsx`
- `components/IndustryExplorer.tsx`
- `lib/industries.ts`
- `package.json`

### 신규 데이터·검증 파일

- `data/industries/types.ts`
- `data/industries/factory.ts`
- `data/industries/core.ts`
- `data/industries/aliases.ts`
- `data/industries/validate.ts`
- `data/industries/index.ts`
- `data/industries/base/technology.ts`
- `data/industries/base/communication.ts`
- `data/industries/base/healthcare.ts`
- `data/industries/base/financials.ts`
- `data/industries/base/real-estate.ts`
- `data/industries/base/consumer-discretionary.ts`
- `data/industries/base/consumer-staples.ts`
- `data/industries/base/industrials.ts`
- `data/industries/base/materials.ts`
- `data/industries/base/energy.ts`
- `data/industries/base/utilities.ts`
- `data/industries/themes/ai-digital.ts`
- `data/industries/themes/semiconductors.ts`
- `data/industries/themes/energy-transition.ts`
- `data/industries/themes/mobility-infrastructure.ts`
- `data/industries/themes/next-healthcare.ts`
- `data/industries/themes/consumer-platforms.ts`
- `scripts/lint-source.cjs`
- `scripts/validate-industries.cjs`
- `docs/implementation-report.md`
- `docs/verification-output.txt`

## 9. 추가한 컴포넌트 목록

- `components/FeaturedMap.tsx`
  - 검색 가능한 산업 선택 팝오버
  - 모바일 bottom sheet
  - 동적 카드 내용·CTA
  - URL 쿼리 상태·뒤로가기·앞으로가기 처리

기존 컴포넌트 중 `IndustryExplorer.tsx`와 `IndustryCard.tsx`는 전체 산업 라이브러리 요구사항에 맞게 재구성했습니다.

## 10. 검색·필터 구현 방식

- 기본 탭: `핵심 산업 30`
- 탭: 핵심 산업 30 / 전체 산업 / 기본 산업 / 융합·테마
- 검색 대상: 한글명, 영문명, 코드, alias, searchKeywords, 대분류, 카테고리, 세부 카테고리
- 검색 입력 시 기본 핵심 탭에서 전체 산업 탭으로 자동 전환
- 대분류 드롭다운 12개
- 추천순·가나다순 정렬
- 최초 24개 노출, 더 보기 시 24개 추가
- 검색·필터·정렬·탭 변경 시 노출 수 24개로 초기화
- `useDeferredValue`와 `useMemo`로 검색 계산을 분리
- 홈페이지에는 상세 데이터가 아닌 `IndustryIndexItem`만 전달

## 11. FEATURED MAP 선택 상태 관리 방식

- 기본 산업: `AI 데이터센터`
- Client Component 내부 `selectedSlug` 상태 사용
- 선택 시 `history.pushState`로 `?featured=<slug>` 변경
- 기본 산업 선택 시 쿼리 파라미터 제거
- 초기 서버 렌더링에서 `searchParams`의 slug를 검증해 hydration 차이 방지
- `popstate` 구독으로 브라우저 뒤로가기·앞으로가기 반영
- 잘못된 slug는 AI 데이터센터로 복귀하고 `replaceState`로 URL 정리
- 8단계 이상은 첫·마지막 단계를 포함해 최대 7개를 균형 추출
- Portal로 렌더링해 카드의 `overflow`와 모서리에 잘리지 않도록 처리

## 12. 실행한 검증 명령어

```bash
node scripts/lint-source.cjs
NODE_PATH=/opt/nvm/versions/node/v22.16.0/lib/node_modules node scripts/validate-industries.cjs
python -c "import tinycss2; ..."
tsc -p /tmp/jvalue-typecheck/tsconfig.json
```

추가 수동 검증:

- 기존 30개 핵심 산업 원본 필드 비교
- 설명·투자질문·가격결정력·병목·수익성 함정 중복도 감사
- parent·related 관계 수와 대상 존재 여부 확인
- 압축파일 무결성 검사

## 13. lint 결과

- **통과**
- TypeScript/TSX 37개 파싱
- 전체 텍스트 소스 38개 검사
- 문법 오류, CRLF, 줄 끝 공백, 파일 끝 개행, CSS 중괄호·문자열 오류 0건
- CSS 파서 검사: 628개 규칙, 파서 오류 0건

## 14. typecheck 결과

- 데이터 전체 strict TypeScript 컴파일: **통과**
- 외부 Next.js·React 모듈을 테스트용 선언으로 대체한 내부 strict TypeScript 검사: **통과**
- 공식 `npm run typecheck`: 이 실행 환경에서 npm registry DNS가 연결되지 않아 의존성 설치를 완료하지 못했으므로 미실행

## 15. build 결과

- 공식 `npm run build`: **이 실행 환경에서는 미실행**
- 이유: `registry.npmjs.org` DNS 조회가 `EAI_AGAIN`으로 실패해 Next.js·React 의존성을 설치할 수 없었습니다.
- 소스 파싱, 데이터 컴파일, 내부 타입 검사, CSS 파싱은 모두 통과했지만, 최종 Next.js 프로덕션 빌드는 GitHub/Vercel 배포 과정에서 반드시 확인해야 합니다.

## 16. 남아 있는 오류 또는 미완료 항목

- 확인된 데이터 오류: **0건**
- 확인된 데이터 경고: **0건**
- 중복 id/slug/code/정규화 제목: **0건**
- 기존 핵심 산업 원본 차이: **0건**
- 남은 검증 항목:
  1. 실제 Next.js 의존성을 설치한 환경에서 `npm run typecheck`
  2. 실제 Next.js 의존성을 설치한 환경에서 `npm run build`
  3. 브라우저에서 1440/1024/768/390px 시각 회귀 확인

Vercel은 배포 시 의존성을 설치하고 프로덕션 빌드를 실행하므로, 배포 로그에서 위 두 명령의 최종 결과를 확인할 수 있습니다.
