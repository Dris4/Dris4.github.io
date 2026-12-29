// GitHub 저장소 링크
const GITHUB_URL = 'https://github.com/Dris4/Dris4.github.io';

const TECH_STACK_ICONS = {
  java: { src: './img/Java.svg', alt: 'Java' },
  javascript: { src: './img/JavaScript.png', alt: 'JavaScript' },
  spring: { src: './img/Spring.svg', alt: 'Spring' },
  react: { src: './img/react.svg', alt: 'React' }
};

function getCurrentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function updateWidgetThemeIcons(theme) {
  const githubIcon = document.querySelector('#github-widget .github-icon');
  if (githubIcon) {
    githubIcon.src = theme === 'dark' ? './img/github-white.svg' : './img/github.svg';
  }

  const profileIcon = document.querySelector('.profile-icon');
  if (profileIcon) {
    profileIcon.src = theme === 'dark' ? './img/for_Dris-white.svg' : './img/for_Dris.svg';
  }

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const isDark = theme === 'dark';
    if (themeIcon) {
      themeIcon.src = isDark ? './img/dark-theme.svg' : './img/light-theme.svg';
      themeIcon.alt = isDark ? '다크 테마' : '라이트 테마';
    }
    const label = isDark ? '라이트 테마로 전환' : '다크 테마로 전환';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  if (typeof window.setBackgroundTheme === 'function') {
    window.setBackgroundTheme(theme);
  }
  updateWidgetThemeIcons(theme);
}

function fitTextToContainer(wrap, span) {
  const maxW = wrap.clientWidth * 0.94;
  const maxH = wrap.clientHeight * 0.90;
  if (maxW <= 0 || maxH <= 0) return;

  let low = 8;
  let high = Math.max(8, Math.floor(maxH));
  let best = low;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    span.style.fontSize = `${mid}px`;
    if (span.scrollWidth <= maxW && span.scrollHeight <= maxH) {
      best = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  span.style.fontSize = `${best}px`;
}

function createFitTextWidget(container, text) {
  const wrap = document.createElement('div');
  wrap.className = 'widget-fit-wrap';

  const span = document.createElement('span');
  span.className = 'widget-fit-text';
  span.textContent = text;

  wrap.appendChild(span);
  container.appendChild(wrap);

  let rafId = 0;
  const scheduleFit = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      fitTextToContainer(wrap, span);
    });
  };

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(scheduleFit);
    observer.observe(wrap);
  }

  scheduleFit();
  if (document.fonts?.ready) {
    document.fonts.ready.then(scheduleFit);
  }
}

// 커스텀 위젯 DOM 렌더링
GridStack.renderCB = (el, w) => {
  if (!el || !w) return;

  if (w.id === 'welcome') {
    createFitTextWidget(el, w.content || 'welcome');
    return;
  }

  if (w.id === 'github') {
    const link = document.createElement('a');
    link.className = 'widget-action widget-github';
    link.id = 'github-widget';
    if (GITHUB_URL) {
      link.href = GITHUB_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.setAttribute('aria-label', 'GitHub');
    link.title = 'GitHub';

    const img = document.createElement('img');
    img.src = getCurrentTheme() === 'dark' ? './img/github-white.svg' : './img/github.svg';
    img.alt = 'GitHub';
    img.className = 'widget-icon github-icon';
    img.draggable = false;

    link.appendChild(img);
    el.appendChild(link);
    return;
  }

  if (w.id === 'theme-toggle') {
    const btn = document.createElement('div');
    btn.className = 'widget-action widget-theme-toggle';
    btn.id = 'theme-toggle';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');

    const img = document.createElement('img');
    img.className = 'widget-icon theme-icon';
    img.draggable = false;

    btn.appendChild(img);
    el.appendChild(btn);
    return;
  }

  if (w.id === 'profile') {
    const wrap = document.createElement('div');
    wrap.className = 'widget-profile';
    wrap.title = 'Dris';

    const img = document.createElement('img');
    img.src = getCurrentTheme() === 'dark' ? './img/for_Dris-white.svg' : './img/for_Dris.svg';
    img.alt = 'Dris 프로필';
    img.className = 'widget-profile-icon profile-icon';
    img.draggable = false;

    wrap.appendChild(img);
    el.appendChild(wrap);
    return;
  }

  const techIcon = TECH_STACK_ICONS[w.id];
  if (techIcon) {
    const wrap = document.createElement('div');
    wrap.className = 'widget-tech';
    wrap.title = techIcon.alt;

    const img = document.createElement('img');
    img.src = techIcon.src;
    img.alt = techIcon.alt;
    img.className = 'widget-tech-icon';
    img.draggable = false;

    wrap.appendChild(img);
    el.appendChild(wrap);
    return;
  }

  if (w.content) {
    el.textContent = w.content;
  }
};

// GridStack 초기화 (16칸, 1x1 정사각형, 자동 정렬 비활성화, 정수 칸 스냅)
const grid = GridStack.init({
  column: 16,
  minRow: 8,
  cellHeight: 'auto',
  margin: 4,
  mode: 'float',
  animate: true
});

// 초기 위젯 목록
const initialWidgets = [
  { id: 'welcome', x: 4, y: 0, w: 8, h: 2, content: 'Welcome' },
  { id: 'dris', x: 4, y: 4, w: 1, h: 1, content: 'Dris' },
  { id: 'github', x: 14, y: 0, w: 1, h: 1, noResize: true },
  { id: 'theme-toggle', x: 15, y: 0, w: 1, h: 1, noResize: true },
  { id: 'java', x: 6, y: 3, w: 1, h: 1, noResize: true },
  { id: 'javascript', x: 7, y: 3, w: 1, h: 1, noResize: true },
  { id: 'spring', x: 8, y: 3, w: 1, h: 1, noResize: true },
  { id: 'react', x: 9, y: 3, w: 1, h: 1, noResize: true },
  { id: 'profile', x: 0, y: 0, w: 3, h: 3 }
];

grid.load(initialWidgets);
updateWidgetThemeIcons(getCurrentTheme());

// 드래그 직후 클릭 이벤트가 오작동하지 않도록 구분
let isDraggingWidget = false;
grid.on('dragstart', () => {
  isDraggingWidget = true;
});
grid.on('dragstop', () => {
  setTimeout(() => {
    isDraggingWidget = false;
  }, 0);
});

// GitHub 위젯 클릭 처리 (링크 미설정 시 이동 방지)
const githubWidget = document.getElementById('github-widget');
if (githubWidget) {
  githubWidget.addEventListener('click', (e) => {
    if (isDraggingWidget || !GITHUB_URL) {
      e.preventDefault();
    }
  });
}

// 테마 전환 위젯 클릭 및 키보드(Enter/Space) 처리
const themeToggleWidget = document.getElementById('theme-toggle');
if (themeToggleWidget) {
  const toggleTheme = () => {
    if (isDraggingWidget) return;
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  };

  themeToggleWidget.addEventListener('click', toggleTheme);
  themeToggleWidget.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTheme();
    }
  });
}
