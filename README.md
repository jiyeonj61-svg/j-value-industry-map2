# J개미 가치투자연구소 — 산업 밸류체인 지도

기업을 분석하기 전에 산업의 제품·돈·협상력·병목이 이동하는 구조를 살펴보는 선택형 산업지도입니다.


## 화면 미리보기

### 메인 화면

![메인 화면](docs/preview-desktop.png)

### 모바일 화면

<img src="docs/preview-mobile.png" alt="모바일 화면" width="390" />

### 산업 상세 화면

![AI 데이터센터 상세 화면](docs/preview-detail.png)

## 이번 1차 버전에 포함된 기능

- 핵심 산업 30개와 6개 카테고리
- 검색창 없이 카테고리 버튼과 산업 카드로 선택
- 산업별 독립 상세 URL: `/industries/[slug]`
- 산업별 핵심 밸류체인
- 가격 결정력 후보, 병목 후보, 수익성 함정
- 업황 선행지표
- 관련 산업 및 이전·다음 산업 이동
- DCF 계산기 연결
- 모바일·태블릿 반응형 UI
- 동적 메타데이터, sitemap.xml, robots.txt, JSON-LD
- GitHub → Vercel 자동배포 구조

## 30개 산업

### AI·디지털 인프라

1. AI 데이터센터
2. 클라우드 컴퓨팅
3. 생성형 AI·AI 에이전트
4. 사이버보안
5. 데이터 플랫폼·분석

### 반도체·첨단 제조

6. AI 반도체
7. HBM·고성능 메모리
8. 반도체 장비
9. 첨단 패키징
10. 산업용 로봇·자동화

### 에너지·전력

11. 전력망·변압기
12. 원전·SMR
13. LNG
14. 배터리·에너지저장장치
15. 핵심광물·희토류

### 헬스케어·바이오

16. 비만치료제
17. 의료기기·로봇수술
18. AI 진단·디지털 헬스
19. 바이오의약품 CDMO
20. 고령화 돌봄·의료서비스

### 산업재·인프라

21. 폐기물 처리
22. 산업용 가스
23. 조선·해운
24. 물류·창고 자동화
25. 우주·위성통신

### 소비·플랫폼

26. 결제 플랫폼
27. 온라인 광고
28. 외식·예약 플랫폼
29. 골프산업
30. 수집품·경매산업

## 로컬 실행

Node.js 20 이상을 권장합니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

배포 전 검사:

```bash
npm run typecheck
npm run build
```

## GitHub에 올리는 방법

1. GitHub에서 새 저장소를 만듭니다. 예: `j-value-industry-map`
2. 압축을 풀고 이 폴더 안의 파일 전체를 저장소에 업로드합니다.
3. `package.json`이 저장소 최상단에 있어야 합니다.
4. Commit changes를 누릅니다.

Git 명령어를 사용할 경우:

```bash
git init
git add .
git commit -m "산업 밸류체인 지도 1차 버전"
git branch -M main
git remote add origin https://github.com/사용자명/j-value-industry-map.git
git push -u origin main
```

## Vercel 배포

1. Vercel에서 **Add New → Project**를 누릅니다.
2. 위 GitHub 저장소를 Import합니다.
3. Framework Preset이 `Next.js`인지 확인합니다.
4. Build Command와 Output Directory는 자동설정을 그대로 둡니다.
5. 대표 도메인이 이미 준비된 경우에만 환경변수를 추가합니다.

```text
Name: NEXT_PUBLIC_SITE_URL
Value: https://실제-대표-도메인
```

예정 도메인을 사용할 경우:

```text
https://industry.jvaluedcf.com
```

환경변수의 값은 비워 두지 마세요. 아직 도메인이 없다면 변수를 만들지 않아도 되며, 프로젝트가 Vercel 배포 주소를 자동으로 사용합니다. 실수로 빈 값이나 프로토콜 없는 주소를 넣더라도 빌드가 중단되지 않도록 URL 검증 로직이 포함되어 있습니다.

6. Deploy를 누릅니다.
7. 이후 GitHub의 `main` 브랜치에 코드를 올릴 때마다 Vercel이 자동으로 재배포합니다.

## 가장 자주 수정할 파일

### 산업 데이터

`lib/industries.ts`

산업명, 설명, 밸류체인, 가격 결정력, 병목, 수익성 함정, 선행지표를 이 파일에서 관리합니다.

### 메인 화면

`app/page.tsx`

### 산업 상세 화면

`app/industries/[slug]/page.tsx`

### 전체 디자인

`app/globals.css`

### DCF 계산기 주소

현재 `https://www.jvaluedcf.com/`으로 연결되어 있습니다.

- `components/Header.tsx`
- `app/page.tsx`
- `app/methodology/page.tsx`

## 권장 다음 개발 순서

1. AI 데이터센터의 각 단계별 대표 상장기업·티커 연결
2. 노드 클릭 시 고객·공급자·수익모델·대체재 패널 표시
3. 제품 흐름 / 돈의 흐름 / 가격 결정력 / 병목 보기 전환
4. 기업 카드에서 DCF 계산기로 티커 전달
5. 산업별 출처·기준일·변경이력 추가
6. 관리자용 산업 데이터 편집 화면 또는 Supabase 연동

## 기술 구성

- Next.js App Router
- React
- TypeScript
- 외부 UI 라이브러리 없음
- 별도 데이터베이스 없음

산업 데이터는 현재 코드에 포함된 정적 데이터이므로 무료 Vercel 배포에 적합합니다.
