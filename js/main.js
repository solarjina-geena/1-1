/* ==========================================================
   나를 소개하는 웹페이지 - main.js

   이 파일 전체가 같은 흐름으로 움직인다.
     1) 사용자 이벤트가 일어난다        (클릭, 입력, 스크롤 ...)
     2) state(상태) 값을 바꾼다
     3) render 함수가 상태를 보고 화면(DOM)을 다시 그린다
   ========================================================== */

/* ---------- 0. 설정값 (바꾸고 싶으면 여기만 고치면 된다) ---------- */
const GITHUB_USERNAME = 'solarjina-geena';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

// Formspree 폼 ID. https://formspree.io 에서 폼을 만들면 나오는 주소
// https://formspree.io/f/abcdwxyz 의 마지막 부분(abcdwxyz)을 넣는다.
// 비워 두면 실제 전송 없이 성공 메시지만 보여 준다. (데모 모드)
const FORMSPREE_FORM_ID = '';

const NAV_SCROLL_THRESHOLD = 60;    // 이만큼(px) 스크롤하면 네비게이션 배경이 바뀐다
const SCROLL_TOP_THRESHOLD = 300;    // 이만큼(px) 스크롤하면 맨 위로 버튼이 나타난다
const REVEAL_THRESHOLD = 0.2;        // 요소가 20% 보이면 스크롤 애니메이션 시작
const THEME_STORAGE_KEY = 'theme';   // 로컬스토리지에 저장할 때 쓰는 이름
const ALL_FILTER = '전체';
const NO_LANGUAGE = '기타';

const TYPING_PHRASES = [
  'AI와 대화하며 만들고, 직접 확인합니다.',
  '현장의 문제를 코드로 풀어 봅니다.',
  '프롬프트 → Python → 대시보드 → AI 에이전트',
];

/* ---------- 1. 상태 (화면에 무엇을 그릴지 결정하는 값) ---------- */
const state = {
  theme: 'light',                 // 'light' 또는 'dark'
  journey: {
    stage: ALL_FILTER,            // 현재 선택된 학습 단계 ('전체' 또는 단계 id)
  },
  projects: {
    status: 'loading',            // 'loading' | 'success' | 'error' | 'empty'
    repos: [],                    // GitHub에서 받아온 저장소 목록
    filter: ALL_FILTER,           // 현재 선택된 언어 필터
    errorMessage: '',
  },
  form: {
    errors: { name: '', email: '', message: '' },
    status: 'idle',               // 'idle' | 'sending' | 'success' | 'error'
    resultMessage: '',            // 폼 아래에 보여 줄 결과 문구
  },
};

/* ---------- 2. DOM 요소 선택 ---------- */
const root = document.documentElement;              // <html> 태그
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');   // #으로 시작하는 모든 링크
const hamburger = document.querySelector('#hamburger');
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const typingText = document.querySelector('#typing-text');
const journeyFilters = document.querySelector('#journey-filters');
const journeyList = document.querySelector('#journey-list');
const roadmapList = document.querySelector('#roadmap-list');
const statMissions = document.querySelector('#stat-missions');
const statStages = document.querySelector('#stat-stages');
const projectFilters = document.querySelector('#project-filters');
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const contactForm = document.querySelector('#contact-form');
const formInputs = document.querySelectorAll('.form__input');
const formSubmit = document.querySelector('#form-submit');
const formResult = document.querySelector('#form-result');
const scrollTopButton = document.querySelector('#scroll-top');
const revealElements = document.querySelectorAll('.reveal');

// JavaScript가 동작 중이라는 표시. CSS의 스크롤 애니메이션이 이 클래스를 보고 켜진다.
root.classList.add('js');

/* ==========================================================
   3. 다크 모드
   흐름: 토글 버튼 클릭 → state.theme 변경 → renderTheme()
   ========================================================== */

// 로컬스토리지는 브라우저 설정에 따라 막혀 있을 수 있어서 try/catch로 감싼다
const loadSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 저장에 실패해도 화면 전환은 그대로 동작한다
  }
};

const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const renderTheme = () => {
  const isDark = state.theme === 'dark';
  root.setAttribute('data-theme', state.theme);
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const initTheme = () => {
  // 저장된 값이 있으면 그 값을, 없으면 시스템 설정을 따른다
  const savedTheme = loadSavedTheme();
  state.theme = savedTheme || (systemDarkQuery.matches ? 'dark' : 'light');
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveTheme(state.theme);
  renderTheme();
});

// 사용자가 직접 고른 적이 없을 때만 시스템 설정 변화를 따라간다
systemDarkQuery.addEventListener('change', (event) => {
  if (loadSavedTheme()) return;
  state.theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

/* ==========================================================
   4. 햄버거 메뉴 & 부드러운 스크롤
   ========================================================== */
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  // toggle은 클래스가 없으면 붙이고(true), 있으면 뗀다(false)
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();          // 링크의 기본 동작(순간 이동)을 막고
    target.scrollIntoView();         // 직접 스크롤한다 (부드러움은 CSS scroll-behavior가 담당)
    closeMenu();                     // 모바일에서는 메뉴도 닫는다
  });
});

/* ==========================================================
   5. 스크롤 이벤트: 네비게이션 배경 + 맨 위로 버튼
   ========================================================== */
const handleScroll = () => {
  const { scrollY } = window;        // 구조분해 할당: window.scrollY 를 꺼낸다

  if (scrollY >= NAV_SCROLL_THRESHOLD) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (scrollY >= SCROLL_TOP_THRESHOLD) {
    scrollTopButton.classList.add('visible');
  } else {
    scrollTopButton.classList.remove('visible');
  }
};

window.addEventListener('scroll', handleScroll, { passive: true });

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

/* ==========================================================
   6. 스크롤 애니메이션 (Intersection Observer)
   ========================================================== */
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target);      // 한 번 나타난 뒤에는 더 지켜보지 않는다
  });
}, { threshold: REVEAL_THRESHOLD });

revealElements.forEach((element) => revealObserver.observe(element));

/* ==========================================================
   7. 타이핑 효과 (Hero)
   ========================================================== */
const startTyping = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    [typingText.textContent] = TYPING_PHRASES;   // 배열 구조분해: 첫 번째 문장만 보여준다
    return;
  }

  let phraseIndex = 0;     // 몇 번째 문장인지
  let charIndex = 0;       // 몇 글자까지 보여줄지
  let isDeleting = false;  // 지우는 중인지

  const tick = () => {
    const phrase = TYPING_PHRASES[phraseIndex];
    charIndex += isDeleting ? -1 : 1;
    typingText.textContent = phrase.slice(0, charIndex);

    let delay = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === phrase.length) {
      isDeleting = true;
      delay = 1600;                                   // 다 쓴 뒤 잠깐 멈춤
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  };

  tick();
};

/* ==========================================================
   8. Projects: GitHub API 연동
   흐름: API 호출 → state.projects 변경 → renderProjects()
   ========================================================== */

// API에서 온 글자를 그대로 innerHTML에 넣으면 위험하므로 특수문자를 바꿔 준다
const escapeHTML = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const formatDate = (isoString) => new Date(isoString).toLocaleDateString('ko-KR');

// 저장소 1개 → 카드 HTML 1개
const createCardHTML = ({ name, description, html_url: url, language, stargazers_count: stars, forks_count: forks, updated_at: updatedAt }) => `
  <article class="card">
    <h3 class="card__title">${escapeHTML(name)}</h3>
    <p class="card__desc">${escapeHTML(description || '설명이 없습니다.')}</p>
    <div class="card__meta">
      <span class="card__lang">${escapeHTML(language || NO_LANGUAGE)}</span>
      <span>★ ${stars}</span>
      <span>Fork ${forks}</span>
      <span>${formatDate(updatedAt)}</span>
    </div>
    <a class="card__link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
  </article>
`;

const renderFilters = () => {
  const { status, repos, filter } = state.projects;

  if (status !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }

  // Set으로 중복을 없애 언어 목록을 만든다
  const languages = [...new Set(repos.map(({ language }) => language || NO_LANGUAGE))];

  projectFilters.innerHTML = [ALL_FILTER, ...languages]
    .map((language) => `
      <button type="button" class="filter-btn ${language === filter ? 'active' : ''}" data-language="${escapeHTML(language)}">
        ${escapeHTML(language)}
      </button>
    `)
    .join('');
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = state.projects;

  renderFilters();

  if (status === 'loading') {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status__box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>
    `;
    return;
  }

  if (status === 'error') {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status__box">
        <p class="status__message">프로젝트를 불러올 수 없습니다.</p>
        <p class="status__detail">${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn--primary" data-action="retry">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status__box">
        <p class="status__message">표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  // 성공 상태: 필터에 맞는 저장소만 골라(filter) 카드로 바꾼다(map)
  const visibleRepos = filter === ALL_FILTER
    ? repos
    : repos.filter(({ language }) => (language || NO_LANGUAGE) === filter);

  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = visibleRepos.map(createCardHTML).join('');
};

// 상태를 바꾸고 곧바로 다시 그리는 함수
const setProjectsState = (changes) => {
  state.projects = { ...state.projects, ...changes };
  renderProjects();
};

const fetchRepos = async () => {
  setProjectsState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      // 403 / 429: 인증 없는 요청은 시간당 60회까지만 가능 (레이트 리밋)
      const { status } = response;
      const message = status === 403 || status === 429
        ? 'GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.'
        : `서버 응답 오류 (${status})`;
      throw new Error(message);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);    // 남의 저장소를 복사(fork)한 것은 제외

    setProjectsState({
      status: repos.length > 0 ? 'success' : 'empty',
      repos,
      filter: ALL_FILTER,
    });
  } catch (error) {
    // 네트워크가 끊긴 경우에도 여기로 들어온다
    const message = error instanceof TypeError
      ? '네트워크 연결을 확인해 주세요.'
      : error.message;
    setProjectsState({ status: 'error', repos: [], errorMessage: message });
  }
};

// 필터 버튼은 나중에 만들어지므로 부모 요소에서 클릭을 대신 받는다 (이벤트 위임)
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectsState({ filter: button.dataset.language });
});

// "다시 시도" 버튼도 같은 방식
projectsStatus.addEventListener('click', (event) => {
  if (!event.target.closest('[data-action="retry"]')) return;
  fetchRepos();
});

/* ==========================================================
   8-2. 학습 여정 (Journey)
   흐름: 단계 버튼 클릭 → state.journey.stage 변경 → renderJourney()
   데이터는 js/data.js 의 JOURNEY_STAGES, JOURNEY_ITEMS 에 있다.
   ========================================================== */

// 미션 1개 → 카드 HTML 1개
const createJourneyCardHTML = ({ code, period, title, summary, tags, url }) => `
  <article class="card">
    <div class="card__head">
      <span class="card__code">${escapeHTML(code)}</span>
      <span>${escapeHTML(period)}</span>
      ${url ? '' : '<span class="card__private">비공개 저장소</span>'}
    </div>
    <h4 class="card__title">${escapeHTML(title)}</h4>
    <p class="card__desc">${escapeHTML(summary)}</p>
    <ul class="card__tags">
      ${tags.map((tag) => `<li class="card__tag">${escapeHTML(tag)}</li>`).join('')}
    </ul>
    ${url ? `<a class="card__link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>` : ''}
  </article>
`;

const renderJourney = () => {
  const { stage: selected } = state.journey;

  // 1) 단계 버튼
  const buttons = [{ id: ALL_FILTER, label: ALL_FILTER }, ...JOURNEY_STAGES];
  journeyFilters.innerHTML = buttons
    .map(({ id, label }) => `
      <button type="button" class="filter-btn ${id === selected ? 'active' : ''}" data-stage="${escapeHTML(id)}">
        ${escapeHTML(label)}
      </button>
    `)
    .join('');

  // 2) 선택한 단계만 남기고(filter), 단계별로 카드를 묶어 그린다(map)
  const visibleStages = selected === ALL_FILTER
    ? JOURNEY_STAGES
    : JOURNEY_STAGES.filter(({ id }) => id === selected);

  journeyList.innerHTML = visibleStages
    .map(({ id, label, period }) => {
      const items = JOURNEY_ITEMS.filter(({ stage }) => stage === id);
      return `
        <section class="journey-stage">
          <h3 class="journey-stage__title">
            ${escapeHTML(label)}
            <span class="journey-stage__period">${escapeHTML(period)} · 미션 ${items.length}개</span>
          </h3>
          <div class="journey-grid">
            ${items.map(createJourneyCardHTML).join('')}
          </div>
        </section>
      `;
    })
    .join('');
};

// Hero의 숫자도 데이터에서 계산해 넣는다 (미션을 추가하면 자동으로 바뀐다)
const renderStats = () => {
  statMissions.textContent = JOURNEY_ITEMS.length;
  statStages.textContent = JOURNEY_STAGES.length;
};

journeyFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  state.journey.stage = button.dataset.stage;
  renderJourney();
});

/* ==========================================================
   8-3. 앞으로 할 일 (Roadmap)
   데이터는 js/data.js 의 ROADMAP_ITEMS 에 있다.
   ========================================================== */
const renderRoadmap = () => {
  roadmapList.innerHTML = ROADMAP_ITEMS
    .map(({ status, title, summary, tags }) => `
      <li class="roadmap__item card">
        <div class="card__head">
          <span class="roadmap__step"></span>
          <span class="roadmap__status ${status === '진행 중' ? 'roadmap__status--active' : ''}">${escapeHTML(status)}</span>
        </div>
        <h3 class="card__title">${escapeHTML(title)}</h3>
        <p class="card__desc">${escapeHTML(summary)}</p>
        <ul class="card__tags">
          ${tags.map((tag) => `<li class="card__tag">${escapeHTML(tag)}</li>`).join('')}
        </ul>
      </li>
    `)
    .join('');
};

/* ==========================================================
   9. Contact 폼 유효성 검사
   흐름: 입력(input) / 제출(submit) → state.form 변경 → renderForm()
   보너스: Formspree로 실제 이메일 전송
   ========================================================== */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드 이름별 검사 규칙. 문제가 없으면 빈 문자열을 돌려준다.
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

const validateField = ({ name, value }) => validators[name](value.trim());

const renderForm = () => {
  const { errors, status, resultMessage } = state.form;

  formInputs.forEach((input) => {
    const message = errors[input.name];
    const errorElement = document.querySelector(`#${input.name}-error`);

    errorElement.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));

    if (message) {
      input.classList.add('invalid');
    } else {
      input.classList.remove('invalid');
    }
  });

  formResult.textContent = resultMessage;
  formResult.classList.toggle('form__result--error', status === 'error');

  // 보내는 동안에는 버튼을 잠가 두 번 전송되는 것을 막는다
  formSubmit.disabled = status === 'sending';
  formSubmit.textContent = status === 'sending' ? '보내는 중...' : '보내기';
};

// 상태를 바꾸고 곧바로 다시 그리는 함수
const setFormState = (changes) => {
  state.form = { ...state.form, ...changes };
  renderForm();
};

// 입력할 때마다 그 칸만 다시 검사한다
formInputs.forEach((input) => {
  input.addEventListener('input', () => {
    const errors = { ...state.form.errors, [input.name]: validateField(input) };
    // 보내는 중이 아닐 때만 이전 결과 문구를 지운다
    const changes = state.form.status === 'sending'
      ? { errors }
      : { errors, status: 'idle', resultMessage: '' };
    setFormState(changes);
  });
});

// Formspree로 실제 이메일을 보낸다. 성공하면 true, 실패하면 에러를 던진다.
const sendToFormspree = async (formData) => {
  const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`전송 실패 (${response.status})`);
  }
};

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();            // 페이지가 새로고침되는 기본 동작을 막는다

  if (state.form.status === 'sending') return;

  // 1) 모든 칸을 검사한다
  const errors = {};
  formInputs.forEach((input) => {
    errors[input.name] = validateField(input);
  });

  const hasError = Object.values(errors).some((message) => message !== '');

  if (hasError) {
    setFormState({ errors, status: 'idle', resultMessage: '' });
    // 첫 번째로 틀린 칸으로 커서를 옮긴다
    const firstInvalid = [...formInputs].find((input) => errors[input.name]);
    firstInvalid.focus();
    return;
  }

  // 2) Formspree ID가 없으면 데모 모드: 전송 없이 성공 메시지만 보여 준다
  if (!FORMSPREE_FORM_ID) {
    contactForm.reset();
    setFormState({ errors, status: 'success', resultMessage: '메시지가 전송되었습니다. 감사합니다! (데모: 실제 전송은 되지 않습니다)' });
    return;
  }

  // 3) 실제 전송: 보내는 중 → 성공 / 실패
  const formData = new FormData(contactForm);
  setFormState({ errors, status: 'sending', resultMessage: '' });

  try {
    await sendToFormspree(formData);
    contactForm.reset();
    setFormState({ status: 'success', resultMessage: '메시지가 전송되었습니다. 감사합니다!' });
  } catch (error) {
    setFormState({ status: 'error', resultMessage: '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.' });
  }
});

/* ==========================================================
   10. 시작
   ========================================================== */
initTheme();
handleScroll();
startTyping();
renderStats();
renderJourney();
renderRoadmap();
fetchRepos();
