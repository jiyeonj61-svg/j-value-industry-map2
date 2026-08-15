# J개미 가치투자연구소 — 산업 밸류체인 지도

원재료·자금조달부터 최종 고객까지 제품, 서비스, 돈, 위험과 협상력이 이동하는 구조를 선택형 지도로 보여주는 Next.js 프로젝트입니다.

## 현재 데이터 규모

- 전체 고유 산업: **247개**
- 기존 핵심 산업: **30개**
- 기본 산업: **172개**
- 융합·테마 산업: **75개** — 핵심 산업 30개 포함
- 새로 생성한 고유 산업: **217개**
- 전체 밸류체인 단계: **1,726개**
- 대분류: **12개**

모든 숫자는 `data/industries/index.ts`의 실제 데이터에서 자동 계산됩니다.

## 주요 기능

### 산업 라이브러리

- `핵심 산업 30 / 전체 산업 / 기본 산업 / 융합·테마` 탭
- 한글명, 영문명, 코드, 별칭, 검색어, 대분류, 카테고리 통합 검색
- 대분류 드롭다운 필터
- 추천순·가나다순 정렬
- 최초 24개 노출 후 24개씩 더 보기
- 검색·필터 변경 시 페이지 수 자동 초기화
- 핵심·기본·융합 배지 구분

### FEATURED MAP

- 기본 산업은 `AI 데이터센터`
- 검색 가능한 산업 선택 팝오버
- 모바일에서는 하단 모달 방식
- 선택 시 페이지 이동 없이 코드, 산업명, 단계, 가격 결정력, 병목, CTA 전체 변경
- 8단계 이상은 첫·마지막 단계를 포함해 7개로 균형 있게 축약
- `?featured=solar` 같은 URL 상태 저장
- 새로고침, 뒤로가기, 앞으로가기 대응
- 잘못된 slug는 AI 데이터센터로 복구

### 산업 상세페이지·SEO

- 전체 247개 산업을 `/industries/[slug]`에서 정적 생성
- 기존 핵심 산업 30개의 slug 보존
- 산업별 title, description, canonical, Open Graph
- 자동 sitemap.xml과 robots.txt
- 존재하지 않는 slug는 404
- 이전 산업·다음 산업 이동
- 상위 산업 및 관련 산업 연결

## 데이터 구조

```text
data/
└─ industries/
   ├─ core.ts
   ├─ base/
   │  ├─ technology.ts
   │  ├─ communication.ts
   │  ├─ healthcare.ts
   │  ├─ financials.ts
   │  ├─ real-estate.ts
   │  ├─ consumer-discretionary.ts
   │  ├─ consumer-staples.ts
   │  ├─ industrials.ts
   │  ├─ materials.ts
   │  ├─ energy.ts
   │  └─ utilities.ts
   ├─ themes/
   │  ├─ ai-digital.ts
   │  ├─ semiconductors.ts
   │  ├─ energy-transition.ts
   │  ├─ mobility-infrastructure.ts
   │  ├─ next-healthcare.ts
   │  └─ consumer-platforms.ts
   ├─ aliases.ts
   ├─ factory.ts
   ├─ types.ts
   ├─ validate.ts
   └─ index.ts
```

홈페이지에는 `IndustryIndexItem`만 전달하고, 산업 상세페이지에서만 전체 `Industry` 데이터를 사용합니다.

## 데이터 검증

다음 항목을 자동 검사합니다.

- 중복 id, slug, code, 정규화 제목
- 존재하지 않는 parent·related 참조
- 존재하지 않는 alias 대상
- 5단계 미만 밸류체인
- 필수 설명·투자 관점·선행지표 누락
- CTA 상세페이지 slug 존재 여부
- 기존 핵심 산업 30개 slug 보존
- 필수 검색어 12개
- FEATURED MAP 대표 산업 10개
- 주요 alias 연결

```bash
npm run validate:data
```

전체 검사:

```bash
npm run check
```

`npm run check`는 데이터 검증 → TypeScript 검사 → Next.js 프로덕션 빌드를 순서대로 실행합니다.

## 로컬 실행

Node.js 20 이상 환경을 권장합니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

배포 전에는 다음을 실행합니다.

```bash
npm run validate:data
npm run typecheck
npm run build
```

## GitHub 업로드

저장소 최상단에 `package.json`이 있어야 합니다.

```text
j-value-industry-map/
├─ package.json
├─ app/
├─ components/
├─ data/
├─ lib/
└─ scripts/
```

Git 명령을 사용할 경우:

```bash
git init
git add .
git commit -m "Expand industry map library and featured selector"
git branch -M main
git remote add origin https://github.com/사용자명/j-value-industry-map.git
git push -u origin main
```

## Vercel 배포

1. Vercel에서 **Add New → Project**를 누릅니다.
2. GitHub 저장소를 Import합니다.
3. Framework Preset이 `Next.js`인지 확인합니다.
4. Build Command와 Output Directory는 기본값을 사용합니다.
5. 대표 도메인이 준비된 경우에만 아래 환경변수를 설정합니다.

```text
NEXT_PUBLIC_SITE_URL=https://실제-대표-도메인
```

아직 도메인이 없다면 환경변수를 만들지 않아도 됩니다. 빈 값이나 프로토콜이 없는 값이 들어와도 `lib/site-url.ts`가 유효한 Vercel 주소 또는 기본 주소로 복구합니다.

## 자주 수정할 파일

- 기존 핵심 산업 30개: `data/industries/core.ts`
- 기본 산업: `data/industries/base/*.ts`
- 융합·테마 산업: `data/industries/themes/*.ts`
- 의미상 중복 alias: `data/industries/aliases.ts`
- 데이터 타입: `data/industries/types.ts`
- 데이터 검증: `data/industries/validate.ts`
- FEATURED MAP: `components/FeaturedMap.tsx`
- 산업 검색·필터: `components/IndustryExplorer.tsx`
- 산업 카드: `components/IndustryCard.tsx`
- 상세페이지: `app/industries/[slug]/page.tsx`
- 전체 디자인: `app/globals.css`

## 기술 구성

- Next.js App Router
- React
- TypeScript
- 정적 산업 데이터
- 외부 UI 라이브러리 없음
- 외부 API·데이터베이스 없음
- GitHub + Vercel 배포 구조
