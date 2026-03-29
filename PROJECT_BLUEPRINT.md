# Vlog + Resume + Portfolio Web Service Blueprint

## 1. 프로젝트 목표
- 브이로그 콘텐츠와 개발자 이력/포트폴리오를 하나의 웹 서비스에서 통합 제공
- 방문자가 "사람"과 "실력"을 동시에 이해할 수 있는 구조 설계
- 세련되고 신뢰감 있는 디자인, 빠른 콘텐츠 업데이트 지원

## 2. 핵심 사용자
- 채용 담당자: 이력서/프로젝트/기술 역량을 빠르게 확인
- 동료 개발자/클라이언트: 작업 스타일, 기술 깊이, 결과물 확인
- 일반 구독자: 브이로그 중심으로 개인 브랜딩 스토리 소비

## 3. 핵심 기능 (MVP)
1. 홈 랜딩
- 개인 소개 + 핵심 메시지 + 최신 콘텐츠 하이라이트

2. 브이로그 섹션
- 영상 목록/태그/검색
- 영상 상세(요약, 타임라인, 관련 링크)

3. 이력서 섹션
- 경력, 기술스택, 프로젝트, 교육, 수상
- PDF 내보내기/프린트 친화 레이아웃

4. 포트폴리오 섹션
- 프로젝트 카드 + 상세 페이지
- 역할, 문제정의, 해결과정, 성과 지표 중심 서술

5. Markdown 기반 콘텐츠 작성
- `.md` 파일로 글/프로젝트/노트 작성
- 코드 블록, 표, 체크리스트, 콜아웃 스타일 지원

6. Notion 호환
- Notion 페이지를 가져와 서비스에 렌더링
- Markdown <-> Notion 블록 변환 전략 적용

## 4. 정보 구조 (IA)
- `/` 홈
- `/vlog` 브이로그 목록
- `/vlog/:slug` 브이로그 상세
- `/resume` 이력서
- `/portfolio` 포트폴리오 목록
- `/portfolio/:slug` 프로젝트 상세
- `/notes` 마크다운 기반 글 목록
- `/notes/:slug` 글 상세

## 5. 콘텐츠 모델 제안
### 5.1 Vlog Post
- `title`
- `slug`
- `publishedAt`
- `tags[]`
- `videoUrl` (YouTube/Vimeo)
- `summary`
- `contentMd`

### 5.2 Portfolio Project
- `title`
- `slug`
- `role`
- `period`
- `techStack[]`
- `problem`
- `approach`
- `result`
- `links` (demo/github/case-study)
- `contentMd`

### 5.3 Resume Data
- `profile`
- `experience[]`
- `skills[]`
- `education[]`
- `awards[]`
- `certifications[]`

## 6. 디자인 방향 (세련된 스타일)
- 톤: 모던, 미니멀, 강한 타이포그래피 중심
- 컬러: 뉴트럴 베이스 + 1개 포인트 컬러
- 레이아웃: 넉넉한 여백, 카드/그리드 조합, 콘텐츠 우선 구조
- 인터랙션: 과하지 않은 페이드/슬라이드/스크롤 리빌
- 반응형: 모바일 우선, 데스크톱에서 정보 밀도 강화

## 7. Markdown/Notion 호환 전략
1. 작성 소스 선택
- 로컬 Markdown 우선 + 필요 시 Notion 동기화

2. 파서/렌더러
- Markdown: remark/rehype 계열 파이프라인
- 코드 하이라이트: Shiki 또는 Prism

3. Notion 연동
- Notion API로 페이지/DB 조회
- 블록 타입(heading, paragraph, list, code, image, callout) 매핑
- 서비스 내부 표준 스키마로 정규화 후 렌더

4. 동기화 방식
- 수동 Sync 버튼 + 주기적 백그라운드 동기화(CRON)
- 충돌 시 우선순위 정책: `Notion 우선` 또는 `Local 우선` 설정 가능

## 8. 기술 스택 제안
- Frontend: Next.js + TypeScript
- UI: Tailwind CSS + 커스텀 디자인 토큰
- Content: Markdown 파일 + Notion API
- Backend/API: Next.js Route Handlers 또는 별도 FastAPI
- DB(선택): PostgreSQL (메타데이터/분석용)
- Deploy: Vercel(프론트) + Supabase/Render(백엔드/DB)

## 9. MVP 개발 순서
1. 디자인 시스템 토큰/레이아웃 뼈대 구축
2. Markdown 기반 콘텐츠 라우팅 구현
3. 이력서/포트폴리오 페이지 우선 완성
4. 브이로그 목록/상세 + 영상 임베드
5. Notion 연동 1차(읽기 전용 동기화)
6. SEO/성능/분석 도구 적용

## 10. 성공 지표 (초기)
- 평균 체류 시간
- 포트폴리오 상세 조회율
- 이력서 다운로드/조회 수
- 브이로그 재생 클릭률
- 문의 전환율(이메일/폼)

## 11. 다음 액션
- 이 문서를 기반으로 `기능 명세서(PRD)`와 `UI 와이어프레임` 작성
- 이후 실제 프로젝트 초기 세팅(Next.js + MD 렌더링 + Notion API 연결) 진행
