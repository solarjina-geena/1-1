# 나를 소개하는 웹페이지 — 지나뷔 (Geenavee)

외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**만으로 만든 반응형 학습 포트폴리오입니다.
코디세이(Codyssey) AI 네이티브 과정에서 진행한 미션 15개를 단계별로 정리해 보여 줍니다.
이 페이지 자체도 과정의 미션 과제이며, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것이 목표입니다.

- **배포 URL**: https://solarjina-geena.github.io/1-1/
- **저장소**: https://github.com/solarjina-geena/1-1

## 문서

| 문서 | 내용 |
| --- | --- |
| [docs/코드-설명서.md](docs/코드-설명서.md) | 코드를 처음 보는 사람을 위한 설명서 (파일별 설명, 용어, 고치는 방법) |
| [docs/과제가이드.md](docs/과제가이드.md) | 과제 요구 사항 원문 정리 (체크리스트) |

## 스크린샷

> 배포 후 직접 캡처해서 `images/screenshots/` 폴더에 아래 이름으로 저장하면 표시됩니다.

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| HTML | 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS | CSS 변수, Flexbox, Grid, 미디어 쿼리 (모바일 퍼스트) |
| JavaScript | ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당), DOM API, fetch + async/await, Intersection Observer, localStorage |
| 외부 API | GitHub REST API, Formspree (선택) |
| 배포 | GitHub Pages |

React, Vue, jQuery, Bootstrap, Tailwind 등 외부 라이브러리는 사용하지 않았습니다.

## 폴더 구조

```
1-1/
├── index.html          메인 페이지 (구조)
├── css/
│   └── style.css       스타일 (디자인, 반응형, 다크 모드)
├── js/
│   ├── data.js         학습 여정 데이터 (미션 목록)
│   └── main.js         동작 (이벤트, 상태, 렌더링, API)
├── images/
│   ├── profile.jpg     프로필 사진
│   └── screenshots/    README용 스크린샷
├── docs/
│   ├── 코드-설명서.md
│   └── 과제가이드.md
└── README.md
```

## 주요 기능

### 페이지 구성

Hero(인사말, CTA 버튼, 숫자 요약) → About(자기소개, 프로필 이미지) → Skills(기술 스택) → Journey(학습 여정) → Roadmap(앞으로 할 일) → Projects(GitHub API 카드) → Contact(문의 폼) → Footer(저작권, 소셜 링크)

### 학습 여정 (Journey)

AI 네이티브 과정의 미션을 4단계로 묶어 카드로 보여 줍니다. 단계 버튼을 누르면 해당 단계만 표시됩니다.

카드마다 무슨 작업이었는지 한눈에 보이도록 세 가지를 넣었습니다.

- **작업 흐름 그림**: "입력 → 처리 → 결과"를 화살표로 이은 그림 (예: 작업일보 사진 → AI 판독 → 사람 확인 → DB 적재 → LOT 추적)
- **한 줄 요약**: 각 저장소의 README를 바탕으로 쓴 설명
- **결과물**: 최종 산출물 한 줄. 공개할 수 있는 결과 이미지가 있는 미션은 사진도 함께 표시

| 단계 | 기간 | 미션 |
| --- | --- | --- |
| AI 도구 활용 | 2026.07 | AI 비교·프롬프트, 회의록 요약, 광고 영상 제작, 업무 자동화 |
| Python · API | 2026.08 – 09 | 프롬프트 관리 프로그램, 여행 추천 CLI, 브랜드 생성기(팀), 품질 데이터 대시보드 |
| 데이터 · AI 에이전트 | 2026.10 – 12 | 시장 동향 분석, 제조 품질 AI Agent, 수기 작업일보 AI 판독·LOT 추적 |
| 개발 기초 | 2026.11 – 12 | 개발 환경 구축, 퀴즈 게임, Mini NPU 시뮬레이터, 이 페이지 |

- 미션 내용은 `js/data.js`에 데이터로 분리해 두었고, Hero의 숫자(미션 수, 단계 수)도 이 데이터에서 계산합니다.
- 비공개 저장소의 미션은 요약만 싣고 링크는 달지 않았습니다. Projects 섹션에는 GitHub API가 돌려주는 공개 저장소만 나타납니다.

### 인터랙션과 기준값

| 기능 | 동작 | 기준값 |
| --- | --- | --- |
| 햄버거 메뉴 | 768px 미만에서 버튼 클릭 시 메뉴 열림/닫힘 (`classList.toggle('active')`) | — |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 | — |
| 네비게이션 스타일 변경 | 스크롤하면 헤더에 배경색과 그림자가 생김 | **60px** 이상 |
| 스크롤 탑 버튼 | 스크롤하면 버튼이 나타나고, 클릭 시 맨 위로 이동 | **300px** 이상 |
| 스크롤 애니메이션 | 요소가 화면에 들어오면 아래에서 위로 나타남 (Intersection Observer) | threshold **0.2** |
| 다크 모드 | 토글 버튼으로 전환, 로컬스토리지(`theme` 키)에 저장되어 새로고침 후에도 유지 | — |
| 폼 유효성 검사 | 빈 값·이메일 형식 검사, 입력칸 바로 아래에 에러 메시지 표시 | — |

기준값은 `js/main.js` 맨 위의 `NAV_SCROLL_THRESHOLD`, `SCROLL_TOP_THRESHOLD`, `REVEAL_THRESHOLD`에서 바꿀 수 있습니다.

### 반응형 브레이크포인트

| 화면 | 폭 | 레이아웃 |
| --- | --- | --- |
| 모바일 (기본) | 768px 미만 | 햄버거 메뉴, 세로 한 줄 배치 |
| 태블릿 | 768px 이상 | 가로 메뉴, About 2단 배치 |
| 데스크톱 | 1024px 이상 | 더 큰 글자, Skills 4열 |

### GitHub API 연동

`https://api.github.com/users/solarjina-geena/repos`를 `fetch` + `async/await`로 호출하고, 4가지 상태를 화면에 표현합니다. `HIDDEN_REPOS`에 적어 둔 저장소(연습용 등)만 목록에서 제외하고, 포크한 저장소는 함께 보여 줍니다. GitHub에 설명이 비어 있는 저장소는 학습 여정 데이터에서 같은 미션의 설명을 가져와 보여 줍니다.

| 상태 | 화면 |
| --- | --- |
| 로딩 | 스피너 + "로딩 중..." |
| 성공 | 저장소 카드 목록 + 언어별 필터 버튼 |
| 에러 | "프로젝트를 불러올 수 없습니다." + 원인 + [다시 시도] 버튼 |
| 빈 상태 | "표시할 프로젝트가 없습니다." |

인증 없이 호출하면 시간당 60회 제한이 있습니다. 제한에 걸리면(403 응답) 에러 상태 화면이 표시됩니다.

### 앞으로 할 일 (Roadmap)

Final Project였던 수기 작업일보 AI 판독·LOT 추적을 바탕으로 한 확장 계획입니다. 내용은 `js/data.js`의 `ROADMAP_ITEMS`에 있습니다.

| 순서 | 항목 | 상태 |
| --- | --- | --- |
| 1 | 작업일보 웹 입력 화면 | 진행 중 |
| 2 | 물류 · 생산계획 (발주·BOM·안전재고·CAPA 기반 생산 일정, 자재 소요량, 구매 필요 수량 대시보드) | 계획 |
| 3 | 생산설비 (수리 이력을 제품과 연계해 시계열로 축적, 원인 공정 추적, 수리 빈도 관리와 예방 알림) | 계획 |
| 4 | 불량 데이터 뱅크 · 품질 AI Agent (불량 이미지·LOT·원인·조치 축적, 비전 검사 기반, 8D 분석과 개선 대책 제안) | 계획 |

카드는 두 가지 방법으로 추가·수정할 수 있습니다.

| 방법 | 누구에게 보이나 | 하는 법 |
| --- | --- | --- |
| 파일에서 고치기 | 모든 방문자 | `js/data.js`의 `ROADMAP_ITEMS`를 고치고 저장소에 올린다 |
| 화면에서 고치기 | 고친 브라우저만 | Roadmap 아래 **편집 모드** → 카드 추가, 카드별 수정·삭제. 로컬스토리지(`roadmapItems`)에 저장된다 |

화면에서 고친 내용은 **내보내기** 버튼으로 `data.js`에 붙여 넣을 코드로 바꿀 수 있습니다. 아이디어가 생기면 화면에서 바로 고쳐 두고, 나중에 코드를 붙여 넣어 모두에게 보이게 하는 순서로 쓰면 됩니다. **처음 상태로 되돌리기**를 누르면 화면에서 고친 내용을 버리고 `data.js`의 내용으로 돌아갑니다.

## 상태 → 렌더링 흐름

모든 기능이 같은 패턴으로 움직입니다. `state` 객체의 값을 바꾸고, `render` 함수가 그 값을 보고 화면을 다시 그립니다.

| # | 사용자 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 클릭 | `state.theme` | `renderTheme()` — 전체 색상 전환 |
| 2 | 페이지 진입 / 다시 시도 클릭 | `state.projects.status` | `renderProjects()` — 로딩/성공/에러/빈 상태 |
| 3 | 필터 버튼 클릭 | `state.projects.filter` | `renderProjects()` — 카드 목록 변경 |
| 4 | 학습 단계 버튼 클릭 | `state.journey.stage` | `renderJourney()` — 미션 카드 목록 변경 |
| 5 | 로드맵 카드 추가 / 수정 / 삭제 | `state.roadmap.items` | `renderRoadmap()` — 카드 목록과 내보내기 코드 갱신 |
| 6 | 폼 입력 / 제출 | `state.form.errors`, `state.form.status` | `renderForm()` — 에러 메시지, 결과 문구 |

## 보너스 과제

- [x] **프로젝트 필터링** — 언어별 필터 버튼 (`array.filter()`)
- [x] **타이핑 효과** — Hero 섹션에서 문장이 한 글자씩 나타났다 지워짐
- [x] **시스템 다크 모드 감지** — 저장된 설정이 없으면 `prefers-color-scheme`을 따름
- [x] **폼 실제 전송** — Formspree 연동 코드 구현. `js/main.js`의 `FORMSPREE_FORM_ID`에 폼 ID를 넣으면 실제 이메일이 전송되고, 비워 두면 데모 모드로 동작

## 실행 방법

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/solarjina-geena/1-1.git
   ```
2. VS Code에서 폴더를 엽니다.
3. Live Server 확장을 설치하고, `index.html`에서 마우스 오른쪽 버튼 → **Open with Live Server**를 누릅니다.

## 코드 규칙

- `var` 대신 `const`, `let`만 사용
- HTML에 `onclick` 속성 없이 `addEventListener`로 이벤트 연결
- 인라인 스타일(`style="..."`) 사용 안 함
- 스크립트는 `defer` 속성으로 연결
- 최신 Chrome 브라우저 기준
