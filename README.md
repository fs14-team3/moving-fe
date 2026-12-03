# 무빙 프론트엔드

무빙 프론트엔드는 고객이 여러 기사님의 이사 견적을 비교해 확정하고, 기사님이 받은 요청에 견적을 보내는 Next.js 웹 앱입니다.

[서비스](https://helpisa.com) · [개발 환경](https://dev.helpisa.com) · [프로젝트와 시스템 구성](https://github.com/fs14-team3) · [백엔드](https://github.com/fs14-team3/moving-be/tree/develop)

## 주요 화면

|                                                   고객 · 견적 요청                                                   |                                                                          고객 · 기사님 리뷰 요약                                                                           |
| :------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| ![가정이사를 고르고 이사 예정일 달력을 연 견적 요청 화면. 손 없는 날에 점이 표시된다.](docs/images/move-request.png) |                      ![기사님 상세의 AI 리뷰 요약, 항목별 좋았어요·아쉬웠어요 수, 리뷰 키워드 필터와 별점 분포](docs/images/mover-review-summary.png)                      |
|                                                **기사님 · 받은 요청**                                                |                                                                            **고객 · 견적 비교**                                                                            |
|     ![이사 유형, 출발지와 도착지, 날짜를 보고 견적을 보낼 수 있는 기사님 요청함](docs/images/mover-requests.png)     | ![세 기사님의 금액, 경력, 평점과 시간 약속·짐 취급 후기를 나란히 놓고, 가격이 가장 낮고 짐 취급 후기가 좋은 기사님을 추천하는 비교 결과](docs/images/quote-comparison.png) |
|                                               **고객과 기사님 · 채팅**                                               |                                                                           **기사님 · 이사 일정**                                                                           |
|            ![확정된 견적의 고객과 기사님이 도착 시간과 포함 항목을 주고받는 채팅방](docs/images/chat.png)            |                                    ![기사님 마이페이지의 이사 일정 달력과 선택한 날짜의 확정 이사 목록](docs/images/mover-schedule.png)                                    |

## 기술 스택

| 영역          | 기술                                                                 |
| ------------- | -------------------------------------------------------------------- |
| 화면          | Next.js 16 (App Router), React 19, TypeScript 5                      |
| 스타일        | Tailwind CSS 4                                                       |
| 서버 데이터   | TanStack Query 5, Axios                                              |
| 실시간        | Socket.IO Client 4                                                   |
| API 타입      | openapi-typescript                                                   |
| UI 라이브러리 | @daypicker/react, korean-lunar-calendar, react-daum-postcode, sonner |
| 외부 서비스   | 카카오 JavaScript SDK, Sentry                                        |
| 테스트와 검사 | Vitest, Testing Library, ESLint, Prettier, knip                      |
| 커밋          | Husky, lint-staged, commitlint, gitleaks                             |
| 배포          | AWS Amplify                                                          |

## 폴더 구조

```text
src/
├── app/                  페이지와 레이아웃
│   ├── my-quotes/        고객 · 내 견적 관리와 견적 비교
│   ├── mover/            기사님 · 받은 요청, 보낸 견적, 마이페이지와 일정
│   ├── chats/            두 역할이 함께 쓰는 채팅
│   └── ...               견적 요청, 기사님 찾기, 찜, 리뷰, 로그인과 회원가입
├── features/<기능>/      API 호출, TanStack Query 훅, 타입
├── components/
│   ├── common/           버튼, 입력, 모달, 드롭다운 같은 공통 UI
│   ├── layout/           헤더, 알림, 프로필 메뉴
│   └── <기능>/           기능별 화면 요소
├── hooks/                여러 기능이 함께 쓰는 훅
├── constants/            지역, 서비스 유형, 정렬 기준 같은 고정 값
├── lib/                  Axios 클라이언트, 쿼리 키, OpenAPI로 생성한 타입
├── providers/            TanStack Query Provider
└── instrumentation*.ts   서버와 브라우저의 Sentry 초기화
```

## 로컬에서 살펴보기

Node.js 24와 npm 11을 사용합니다. [백엔드 실행 안내](https://github.com/fs14-team3/moving-be/blob/develop/README.md)대로 API를 먼저 실행합니다.

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

`http://localhost:3000`을 엽니다. 로컬 시드를 넣었다면 고객 로그인(`/login`)에서 `jiwoo@example.test`로 접속해 **내 견적 관리 → 견적 비교하기**를 엽니다. 별도 브라우저 프로필에서 기사님 로그인(`/mover/login`)으로 `mover1@example.test`에 접속하면 받은 요청을 볼 수 있습니다. 두 계정의 로컬 비밀번호는 [시드 스크립트](https://github.com/fs14-team3/moving-be/blob/develop/prisma/seed.ts)에 있습니다.

### 환경 변수

| 변수                       | 용도                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL`      | 로컬 기본값은 `http://localhost:4000/api`입니다. HTTP 호출과 채팅 서버 연결에 사용합니다.               |
| `IMAGE_BASE_URL`           | 백엔드와 같은 이미지 배포 주소. 빌드할 때 이 호스트의 `/profile-images/**`가 `next/image`에 등록됩니다. |
| `NEXT_PUBLIC_KAKAO_JS_KEY` | 카카오톡 공유용 JavaScript 키                                                                           |
| `NEXT_PUBLIC_SENTRY_DSN`   | Sentry 오류 수집 주소                                                                                   |
| `SENTRY_AUTH_TOKEN`        | 빌드에서 소스맵을 업로드할 때 쓰는 비밀값                                                               |

`NEXT_PUBLIC_*` 값은 브라우저에 공개됩니다. 전체 예시는 [.env.example](.env.example)에 있습니다.

### 검증과 배포

`npm test`로 Vitest 테스트를, `npm run build`로 프로덕션 빌드를 실행합니다. 타입 검사는 `npm run typecheck`, 정적 검사는 `npm run lint`, `npm run knip`, `npm run format:check`를 사용합니다.

백엔드 `develop`에 명세 변경이 머지되면 Actions에서 **API types → Run workflow**를 실행합니다. 워크플로가 타입 변경 PR을 열거나 갱신합니다. 로컬에서는 `npm run api:types`로 같은 명세를 읽습니다. Amplify는 `develop`을 개발 환경에, `main`을 운영 환경에 배포합니다. [타입 생성 워크플로](.github/workflows/api-types.yml) · [공통 협업 규칙](https://github.com/fs14-team3/.github/blob/main/CONTRIBUTING.md)
