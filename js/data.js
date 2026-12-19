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
//   summary : 저장소 README를 바탕으로 쓴 한 줄 요약. Projects 카드의 설명으로도 쓰인다.
//   flow    : 작업 흐름. 카드에 "가 → 나 → 다" 모양의 그림으로 그려진다.
//   result  : 최종 결과물 한 줄
//   image   : (선택) 결과물 이미지 경로. 없으면 이 줄과 imageAlt 줄을 빼면 된다.
//   imageAlt: (선택) 이미지를 글로 설명한 문장
//   url     : 공개 저장소 주소. 비공개 저장소는 빈 문자열('')로 둔다.
const JOURNEY_ITEMS = [
  {
    stage: 'tools',
    code: 'B1-0',
    period: '2026.07',
    title: 'AI 3종 비교와 5WHY 프롬프트',
    summary: '같은 5WHY 분석 프롬프트를 세 가지 AI에 넣어 기준별로 채점하고 하나를 골랐습니다.',
    tags: ['프롬프트', 'AI 비교', '5WHY'],
    flow: ['같은 프롬프트', 'AI 3종에 입력', '기준별 채점', '1종 선정'],
    result: 'AI 비교표와 5WHY 분석용 프롬프트',
    url: 'https://github.com/solarjina-geena/B1-0',
  },
  {
    stage: 'tools',
    code: 'B1-1',
    period: '2026.07',
    title: '회의록 요약 AI 비교',
    summary: '같은 회의록을 세 가지 AI에 요약시켜 정확성과 형식 준수를 비교했습니다.',
    tags: ['프롬프트', '요약', 'AI 비교'],
    flow: ['회의록 원문', 'AI 3종 요약', '정확성·형식 비교'],
    result: '요약 결과 비교와 요약용 프롬프트',
    url: '',
  },
  {
    stage: 'tools',
    code: 'B1-2',
    period: '2026.07',
    title: '생성형 AI로 광고 영상 만들기',
    summary: '브랜드 기획부터 스토리보드, 이미지·영상·음성 생성까지 AI 도구를 조합해 광고 영상을 만들었습니다.',
    tags: ['이미지 생성', '영상 생성', 'TTS', '스토리보드'],
    flow: ['브랜드 기획', '스토리보드', '이미지·영상·음성 생성', '편집'],
    result: '광고 영상 1편',
    url: '',
  },
  {
    stage: 'tools',
    code: 'B1-3',
    period: '2026.07',
    title: '업무 자동화: Make와 Zapier 비교',
    summary: '설문 제출부터 알림과 기록까지 이어지는 불량 관리 자동화를 Make와 Zapier로 각각 만들어 비교했습니다.',
    tags: ['Make', 'Zapier', 'Google Forms', '자동화'],
    flow: ['설문 제출', '심각도 분기', '메신저 알림', '시트 기록'],
    result: 'Make·Zapier 워크플로와 비교표',
    url: '',
  },
  {
    stage: 'python',
    code: 'A1-1',
    period: '2026.08',
    title: '프롬프트 관리 프로그램',
    summary: '자주 쓰는 프롬프트를 저장하고 분류·검색·즐겨찾기 하는 콘솔 프로그램을 만들었습니다.',
    tags: ['Python', '콘솔 프로그램'],
    flow: ['프롬프트 입력', '저장·분류', '검색·즐겨찾기'],
    result: '콘솔에서 동작하는 프롬프트 관리 프로그램',
    url: '',
  },
  {
    stage: 'python',
    code: 'A1-2',
    period: '2026.08',
    title: '국내 여행 추천 CLI',
    summary: '날짜와 계절에 맞춰 AI와 지도 API로 국내 여행지를 추천하는 터미널 프로그램을 만들었습니다.',
    tags: ['Python', 'Gemini API', 'Kakao Local API'],
    flow: ['여행 날짜 입력', 'AI 키워드 생성', '지도 API 장소 검색', '추천문 생성·저장'],
    result: '터미널 여행 추천 프로그램과 저장된 추천 파일',
    url: '',
  },
  {
    stage: 'python',
    code: 'A2-1',
    period: '2026.08',
    title: '브랜드 아이덴티티 생성기 (팀)',
    summary: '브리프 하나로 브랜드명, 슬로건, 스토리, 컬러 팔레트, 로고 시안을 만들어 주는 팀 프로젝트입니다.',
    tags: ['Python', 'OpenAI API', '팀 프로젝트'],
    flow: ['브랜드 브리프', '이름·슬로건', '스토리', '컬러 팔레트', '로고 시안'],
    result: '브랜드 문서, 컬러 팔레트 이미지, 로고 시안',
    image: 'images/journey/a2-1-palette.png',
    imageAlt: '프로그램이 만들어 낸 브랜드 컬러 팔레트: 살구 오렌지, 민트 그린, 크림 베이지, 라이트 코랄 네 가지 색',
    url: 'https://github.com/solarjina-geena/A2-1--',
  },
  {
    stage: 'python',
    code: 'A1-3',
    period: '2026.09',
    title: 'PosiDash: 위치도 품질 데이터 대시보드',
    summary: '검사 데이터로 위치도를 계산해 정상·경고·불량을 판정하고 이력을 관리하는 웹 대시보드입니다.',
    tags: ['HTML/CSS/JS', 'Python', 'Google Sheets'],
    flow: ['검사 데이터 입력', '위치도 계산', '정상·경고·불량 판정', '시각화·이력 저장'],
    result: '웹 대시보드 PosiDash',
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-1',
    period: '2026.10',
    title: '자동차 시장·제동기술 동향 분석',
    summary: '공개 통계로 자동차 생산·내수·수출 흐름을 분석하고 대시보드로 정리했습니다.',
    tags: ['Python', 'Streamlit', '공공데이터 API'],
    flow: ['공개 통계 수집', '이동평균·변동성 분석', '사실·원인·조치 해석', '대시보드'],
    result: '탐색형 분석 대시보드',
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-2',
    period: '2026.10',
    title: '제조 품질 AI Agent',
    summary: '생산·품질 데이터를 DB에 쌓고, 그 데이터에 근거해 답하는 AI 채팅과 대시보드를 배포했습니다.',
    tags: ['FastAPI', 'Firestore', 'Render', 'Vercel'],
    flow: ['생산·품질 데이터', 'DB 저장', '요약 생성', 'AI 채팅 답변'],
    result: '배포된 웹 대시보드와 AI 채팅',
    url: '',
  },
  {
    stage: 'agent',
    code: 'M1-3',
    period: '2026.11 – 12',
    title: '수기 작업일보 AI 판독 → DB → LOT 추적',
    summary: '종이 작업일보 사진을 AI로 읽어 DB에 쌓고 LOT 이력을 추적하는 Final Project입니다.',
    tags: ['Supabase', 'AI 판독', '대시보드', 'Final Project'],
    flow: ['작업일보 사진', 'AI 판독', '사람 확인', 'DB 적재', 'LOT 추적'],
    result: 'LOT 추적 대시보드와 AI 대화창',
    url: '',
  },
  {
    stage: 'basics',
    code: 'E1-1',
    period: '2026.11',
    title: '개발자 작업실 구축',
    summary: '터미널, Docker, Git을 직접 실행하고 다른 사람이 따라 할 수 있게 기록했습니다.',
    tags: ['터미널', 'Docker', 'Git'],
    flow: ['터미널 명령', '권한 설정', 'Docker 실행', 'Git 연동'],
    result: '따라 할 수 있는 실행 기록 문서',
    url: 'https://github.com/solarjina-geena/E1-1',
  },
  {
    stage: 'basics',
    code: 'E1-2',
    period: '2026.11',
    title: '무궁이·태범이 퀴즈 게임',
    summary: '백두산호랑이 남매를 주제로, 점수가 저장되는 터미널 퀴즈 게임을 만들었습니다.',
    tags: ['Python', '클래스', 'JSON'],
    flow: ['퀴즈 출제', '입력 검증', '점수 계산', '파일 저장'],
    result: '터미널 퀴즈 게임',
    image: 'images/journey/e1-2-play.png',
    imageAlt: '터미널에서 실행한 퀴즈 게임 화면: 다섯 문제를 풀고 5문제 중 3.5문제 정답이라는 결과가 표시됨',
    url: 'https://github.com/solarjina-geena/E1-2',
  },
  {
    stage: 'basics',
    code: 'E1-3',
    period: '2026.11',
    title: 'Mini NPU 시뮬레이터',
    summary: 'MAC 연산을 직접 구현해 십자가와 X 패턴을 판별하고 연산 시간을 측정했습니다.',
    tags: ['Python', '행렬 연산', '성능 측정'],
    flow: ['패턴 입력', 'MAC 연산', '십자가·X 판별', '시간 측정'],
    result: '판별 결과와 크기별 성능 표',
    url: 'https://github.com/solarjina-geena/E1-3',
  },
  {
    stage: 'basics',
    code: '1-1',
    period: '2026.12',
    title: '나를 소개하는 웹페이지',
    summary: '라이브러리 없이 HTML, CSS, JavaScript만으로 만든 이 페이지입니다.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    flow: ['HTML 구조', 'CSS 반응형', 'JavaScript 동작', 'GitHub Pages 배포'],
    result: '이 웹페이지',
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


/* ----------------------------------------------------------
   대표 프로젝트 (Projects 섹션 맨 위의 큰 카드)
   - 내용을 바꾸려면 아래 값만 고치면 됩니다.
   - liveUrl 을 채우면 "서비스 보기" 버튼이 생깁니다. (비워 두면 버튼 없음)
   - 회사 이름, 제품 모델명, 사람 이름은 적지 않습니다.
   ---------------------------------------------------------- */
const FEATURED_PROJECT = {
  label: '대표 프로젝트',
  status: '시범 운영 중',
  title: '수기 작업일보 AI 판독 · LOT 추적 대시보드',
  subtitle: 'Handwritten Work Log → AI OCR → LOT Traceability',
  description: '종이에 손으로 적던 작업일보를 사진으로 찍어 AI가 읽고, 사람이 확인한 값만 DB에 쌓아 사출부터 최종검사까지 LOT 이력을 한 화면에서 따라가는 서비스입니다.',
  role: 'AI 네이티브 과정 Final Project (팀 프로젝트) · 총괄, 도메인 설계, 대시보드, AI 대화창, 배포 담당',
  highlights: [
    '작업일보 사진·PDF를 AI가 읽어 수량·불량·자재 LOT을 표로 정리',
    'AI가 읽은 값은 사람이 확인하고 고친 뒤에만 저장',
    '사출 → 스티칭 → 권선 → 압입 → 최종검사를 LOT으로 연결',
    '"이 LOT 어디로 갔어?"를 대화창에 물으면 DB를 조회해 답변',
  ],
  tags: ['Claude API', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'HTML · JS', 'Render'],
  image: 'images/featured/lot-dashboard.svg',
  imageAlt: 'LOT 추적 대시보드 예시 도식 - 공정 흐름 그래프, AI 대화창, 일자별 생산·불량 막대',
  imageCaption: '구성을 설명하려고 그린 예시 도식입니다. 실제 화면과 데이터가 아닙니다.',
  liveUrl: '',
  liveNote: '실제 서비스는 회사 데이터를 다루기 때문에 로그인한 사용자만 볼 수 있습니다.',
  features: [
    { title: 'AI 판독', description: '손글씨 작업일보 사진·PDF에서 공정별 필수 항목을 읽어 구조화' },
    { title: '사람 확인', description: '판독값을 원본과 나란히 보고 고친 뒤 승인, 고친 칸은 따로 기록' },
    { title: '중복 방지', description: '같은 일보를 두 번 저장하지 못하게 막고 최근 저장 목록 표시' },
    { title: 'LOT 사슬', description: '투입 자재 LOT 날짜 규칙으로 공정 사이를 연결, 못 읽은 것은 미연결로 표시' },
    { title: '공정 흐름 그래프', description: '사출부터 최종검사까지 LOT이 지나간 길을 한 그림으로 표시' },
    { title: '품질 화면', description: '공정별 불량 유형, 리워크, 재검사, 초품 위치도 기록' },
    { title: 'AI 대화창', description: 'AI가 DB 조회 도구를 골라 답하고, 숫자는 조회 결과만 사용' },
    { title: '권한 관리', description: '로그인 후 조회, 입력·수정·삭제는 관리자만 가능' },
    { title: '이력 보존', description: '지우지 않고 무효 처리하며 누가 왜 바꿨는지 남김' },
    { title: '개인정보 보호', description: '작업자 이름은 가운데 글자를 가린 표시명만 저장' },
  ],
  architecture: [
    '종이 작업일보 (사진 · PDF)',
    'AI 판독 (Claude 멀티모달)',
    '사람 확인 · 고치기 · 승인',
    'Supabase PostgreSQL 적재 (50개 표)',
    'LOT 연결 규칙 적용 (후보 → 확정)',
    'FastAPI 서버 (조회 · 저장 API)',
    '대시보드 · 표 화면 · 관리 화면',
    'AI 대화창 (DB 조회 에이전트)',
  ],
  results: [
    { value: '51 / 76', label: '사출부터 최종검사까지 끝까지 이어진 LOT' },
    { value: '95.6%', label: '10월 AI 판독값 중 사람이 고치지 않은 칸 (3,183칸 중 141칸 수정)' },
    { value: '약 13초', label: '작업일보 한 쪽 판독 시간' },
  ],
  principles: ['추정하지 않는다', '그래프는 DB 결과만', '지우지 않고 무효 처리'],
};
