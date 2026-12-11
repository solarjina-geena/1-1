/* ==========================================================
   학습 여정 데이터 (Journey 섹션)

   코디세이 AI 네이티브 과정에서 진행한 미션 목록이다.
   내용을 고치거나 미션을 추가하려면 이 파일만 수정하면 된다.
   화면을 그리는 코드는 main.js 의 "학습 여정" 부분에 있다.
   ========================================================== */

// 단계(탭) 목록
const JOURNEY_STAGES = [
  { id: 'tools', label: 'AI 도구 활용', period: '2026.07' },
  { id: 'python', label: 'Python · API', period: '2026.08 – 09' },
  { id: 'agent', label: '데이터 · AI 에이전트', period: '2026.10 – 12' },
  { id: 'basics', label: '개발 기초', period: '2026.11 – 12' },
];

// 미션 목록
//   stage   : 위 단계의 id
//   code    : 미션 번호
//   url     : 공개 저장소 주소. 비공개 저장소는 빈 문자열('')로 둔다.
const JOURNEY_ITEMS = [
  {
    stage: 'tools',
    code: 'B1-0',
    period: '2026.07',
    title: 'AI 3종 비교와 5WHY 프롬프트',
    summary: '공정감사 지적사항을 5WHY로 분석하기 위한 프롬프트를 세 가지 AI에 똑같이 넣어 비교했습니다. 채점 기준을 먼저 세우고 직접 점수를 매겨 하나를 골랐습니다.',
    tags: ['프롬프트', 'AI 비교', '5WHY'],
    url: 'https://github.com/solarjina-geena/B1-0',
  },
  {
    stage: 'tools',
    code: 'B1-1',
    period: '2026.07',
    title: '회의록 요약 AI 비교',
    summary: '같은 회의록을 세 가지 AI에 요약시키고, 정확성과 형식 준수 여부를 기준으로 결과를 비교했습니다.',
    tags: ['프롬프트', '요약', 'AI 비교'],
    url: '',
  },
  {
    stage: 'tools',
    code: 'B1-2',
    period: '2026.07',
    title: '생성형 AI로 광고 영상 만들기',
    summary: '브랜드를 기획하고 씬별 스토리보드를 쓴 뒤, 이미지·영상·오디오 생성 도구를 조합해 광고 영상을 제작했습니다.',
    tags: ['이미지 생성', '영상 생성', 'TTS', '스토리보드'],
    url: '',
  },
  {
    stage: 'tools',
    code: 'B1-3',
    period: '2026.07',
    title: '업무 자동화: Make와 Zapier 비교',
    summary: '설문 제출 → 심각도 분기 → 메신저 알림 → 시트 기록으로 이어지는 흐름을 두 도구로 각각 구현해 비교하고, 불량 관리 자동화 흐름을 설계했습니다.',
    tags: ['Make', 'Zapier', 'Google Forms', '자동화'],
    url: '',
  },
  {
    stage: 'python',
    code: 'A1-1',
    period: '2026.08',
    title: '프롬프트 관리 프로그램',
    summary: '자주 쓰는 프롬프트를 저장하고 카테고리 조회, 검색, 즐겨찾기를 할 수 있는 콘솔 프로그램입니다. 리스트·딕셔너리·함수로 구조를 잡았습니다.',
    tags: ['Python', '콘솔 프로그램'],
    url: '',
  },
  {
    stage: 'python',
    code: 'A1-2',
    period: '2026.08',
    title: '국내 여행 추천 CLI',
    summary: '여행 날짜와 계절을 반영해 AI가 검색 키워드를 만들고, 지도 API로 실제 장소를 찾은 뒤 추천 문장을 생성해 파일로 저장합니다.',
    tags: ['Python', 'Gemini API', 'Kakao Local API'],
    url: '',
  },
  {
    stage: 'python',
    code: 'A2-1',
    period: '2026.08',
    title: '브랜드 아이덴티티 생성기 (팀)',
    summary: '브랜드 브리프 하나를 넣으면 브랜드명, 슬로건, 스토리, 컬러 팔레트, 로고 시안을 순서대로 만들어 주는 팀 프로젝트입니다.',
    tags: ['Python', 'OpenAI API', '팀 프로젝트'],
    url: 'https://github.com/solarjina-geena/A2-1--',
  },
  {
    stage: 'python',
    code: 'A1-3',
    period: '2026.09',
    title: 'PosiDash: 위치도 품질 데이터 대시보드',
    summary: '검사 데이터를 넣으면 위치도를 계산해 정상·경고·불량을 판정하고, 편차 방향을 그림으로 보여 주며, 이력을 시트에 저장하고 조회합니다.',
    tags: ['HTML/CSS/JS', 'Python', 'Google Sheets'],
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-1',
    period: '2026.10',
    title: '자동차 시장·제동기술 동향 분석',
    summary: '공개 통계를 수집해 생산·내수·수출 시계열을 이동평균과 변동성으로 분석하고, 사실·원인·조치로 나눠 해석한 탐색형 대시보드를 만들었습니다.',
    tags: ['Python', 'Streamlit', '공공데이터 API'],
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-2',
    period: '2026.10',
    title: '제조 품질 AI Agent',
    summary: '생산·품질 시계열 데이터를 DB에 저장하고, 요약된 데이터에 근거해 답하는 AI 채팅과 대시보드를 만들어 배포했습니다. 공개 환경에는 비식별 데모 데이터를 사용했습니다.',
    tags: ['FastAPI', 'Firestore', 'Render', 'Vercel'],
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-3',
    period: '2026.11 – 12',
    title: '수기 작업일보 AI 판독 → DB → LOT 추적',
    summary: '종이 작업일보 사진을 AI가 읽어 구조화하고, 사람이 확인한 뒤 DB에 쌓아 공정 흐름과 LOT 이력을 추적하는 대시보드입니다. 과정의 Final Project입니다.',
    tags: ['Supabase', 'AI 판독', '대시보드', 'Final Project'],
    url: '',
  },
  {
    stage: 'basics',
    code: 'E1-1',
    period: '2026.11',
    title: '개발자 작업실 구축',
    summary: '터미널, 파일 권한, Docker 이미지·컨테이너·포트·볼륨, Git과 GitHub를 직접 실행하고, 다른 사람이 따라 할 수 있도록 명령과 결과를 기록했습니다.',
    tags: ['터미널', 'Docker', 'Git'],
    url: 'https://github.com/solarjina-geena/E1-1',
  },
  {
    stage: 'basics',
    code: 'E1-2',
    period: '2026.11',
    title: '무궁이·태범이 퀴즈 게임',
    summary: '백두산호랑이 남매를 주제로 한 터미널 퀴즈 게임입니다. 클래스로 구조를 나누고, 퀴즈와 최고 점수를 파일에 저장해 다시 실행해도 유지됩니다.',
    tags: ['Python', '클래스', 'JSON'],
    url: 'https://github.com/solarjina-geena/E1-2',
  },
  {
    stage: 'basics',
    code: 'E1-3',
    period: '2026.11',
    title: 'Mini NPU 시뮬레이터',
    summary: '곱하고 더하는 MAC 연산을 반복문으로 직접 구현해 십자가와 X 패턴을 판별하고, 크기별 연산 시간을 측정했습니다.',
    tags: ['Python', '행렬 연산', '성능 측정'],
    url: 'https://github.com/solarjina-geena/E1-3',
  },
  {
    stage: 'basics',
    code: '1-1',
    period: '2026.12',
    title: '나를 소개하는 웹페이지',
    summary: '지금 보고 있는 이 페이지입니다. 라이브러리 없이 HTML, CSS, JavaScript만으로 만들고 GitHub Pages로 배포했습니다.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/solarjina-geena/1-1',
  },
];

/* ==========================================================
   앞으로 할 일 데이터 (Roadmap 섹션)

   M1-3(수기 작업일보 AI 판독 → DB → LOT 추적)을 바탕으로 한 확장 계획이다.
   status 는 '계획', '진행 중', '완료' 중 하나로 적는다.

   카드를 추가하려면 아래 양식을 복사해 목록 맨 끝( ]; 바로 앞)에 붙이고 내용을 채운다.
   카드 순서는 적힌 순서 그대로이고, STEP 번호는 자동으로 매겨진다.

     {
       status: '계획',
       title: '제목',
       summary: '설명',
       tags: ['태그1', '태그2'],
     },

   페이지의 '편집 모드'에서 카드를 추가·수정·삭제한 뒤 '내보내기'로 받은 코드로
   아래 const ROADMAP_ITEMS = [ ... ]; 전체를 바꿔 붙여도 된다.
   ========================================================== */
const ROADMAP_ITEMS = [
  {
    status: '진행 중',
    title: '작업일보 웹 입력 화면',
    summary: '종이에 쓰고 나중에 옮겨 적는 대신, 현장에서 웹 브라우저로 작업일보를 바로 입력하고 관리 화면에서 확인할 수 있게 연결하고 있습니다.',
    tags: ['웹 입력', '관리 화면', 'Google Apps Script'],
  },
  {
    status: '계획',
    title: '물류 · 생산계획',
    summary: '작업일보에서 나오는 생산량·검사량·출하량을 바탕으로, 고객사의 발주 계획과 발주서가 들어오면 BOM과 안전재고, 설비·검사 CAPA를 고려한 생산 일정과 자재 소요량, 구매 필요 수량을 보여 주는 대시보드를 만들려 합니다. 일정이 바뀌면 바로 반영되는 생산계획 시스템이 목표입니다.',
    tags: ['발주·BOM', '안전재고', '설비·검사 CAPA', '자재 소요량', '실시간 일정'],
  },
  {
    status: '계획',
    title: '생산설비',
    summary: '제품의 어느 부분을 고치거나 조정하려고 설비의 어디를 어떻게 수리했는지를 시간순으로 쌓아 데이터로 만들려 합니다. 제품의 이상 징후와 설비 수리 이력을 대조해 원인 공정을 찾고, 자주 수리되는 부위의 빈도를 관리해 취약점을 미리 알려 주는 예방 알림, 나아가 품질 개선과 생산성 향상에 쓰는 것이 목표입니다.',
    tags: ['수리 이력', '제품 연계', '원인 공정 추적', '수리 빈도', '예방 알림'],
  },
  {
    status: '계획',
    title: '불량 데이터 뱅크 · 품질 AI Agent',
    summary: '최종검사와 공정검사에서 나온 불량 이미지, LOT, 원인, 대처까지의 과정을 요약해 기록하고 데이터로 쌓으려 합니다. 불량 유형별 이미지를 모아 학습시켜 자동 비전 검사에서 유형을 검출할 수 있는 기반을 만들고, 고객부터 원소재까지의 불량 유형·심각도·원인·조치와 8D 분석 결과를 함께 모아, AI Agent가 분석과 개선 대책 초안을 제안하는 품질관리 시스템이 목표입니다.',
    tags: ['불량 이미지', 'LOT·원인·조치', '비전 검사 기반', '8D 분석', 'AI Agent'],
  },
];
