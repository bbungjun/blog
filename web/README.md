# Blogfolio Web

Next.js 기반의 블로그 + 이력서 + 포트폴리오 통합 서비스 초기 템플릿입니다.

## Quick Start

```bash
npm install
npm run dev
```

- 개발 서버: `http://localhost:3000`
- Notion 동기화 API: `POST /api/notion/sync`

## 환경 변수

`.env.example`를 복사해 `.env.local` 생성:

```bash
cp .env.example .env.local
```

필수 값:
- `NOTION_API_KEY`
- `NOTION_DATABASE_ID`
- `ADMIN_SYNC_SECRET`

## 콘텐츠 구조

- `content/notes/*.md`
- `content/blog/*.md`
- `content/portfolio/*.md`
- `content/resume/profile.md`

## Notion 동기화 호출 예시

```bash
curl -X POST http://localhost:3000/api/notion/sync \
  -H "x-admin-secret: change-me"
```
