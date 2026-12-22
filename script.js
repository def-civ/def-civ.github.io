/* ==========================================================================
   def-civ — Portfolio Interactions
   Theme, Bilingual (UA/EN), Mobile Menu, Grid Overlay, Reveal, Tilt Glow
   ========================================================================== */

(function () {
  'use strict';

  // --- 1. TRANSLATIONS (UA / EN) ---
  const translations = {
    ua: {
      'nav.home': 'Головна',
      'nav.about': 'Про мене',
      'nav.projects': 'Портфоліо',
      'nav.contact': 'Контакти',
      'ctrl.grid': 'Сітка',
      'ctrl.theme': 'Тема',
      'status': 'ВІДКРИТИЙ ДО ПРОПОЗИЦІЙ',
      'hero.title1': 'Верстка, дизайн та',
      'hero.title2': 'цифрові рішення',
      'hero.sub': 'Web Layout & Digital Specialist. Поєдную чистий адаптивний код, візуальну культуру та інженерне мислення — від макета й контенту до готового сайту в мережі.',
      'hero.cta1': 'Переглянути проєкти',
      'hero.cta2': 'Зв’язатися',
      'stat.1.v': '4+',
      'stat.1.l': 'Сфери експертизи',
      'stat.2.v': 'HTML / CSS',
      'stat.2.l': 'Ядро верстки',
      'stat.3.v': 'UA / EN',
      'stat.3.l': 'Мови інтерфейсу',
      'stat.4.v': '100%',
      'stat.4.l': 'Адаптивність',
      'bento.title': 'Ключові компетенції',
      'bento.index': '01 / CORE MATRIX',
      'card1.tag': 'Layout & Frontend',
      'card1.title': 'Семантична адаптивна верстка',
      'card1.desc': 'Чистий HTML5, сучасний CSS (Grid, Flexbox, Custom Properties), плавні анімації, кросбраузерність та оптимізація швидкості. Цей сайт — живий приклад.',
      'card1.s1': 'HTML5',
      'card1.s2': 'CSS Grid / Flex',
      'card1.s3': 'Responsive',
      'card1.s4': 'JavaScript',
      'card1.s5': 'SEO Basics',
      'card2.tag': 'Visual & Photo',
      'card2.title': 'Фотографія, поліграфія, брендинг',
      'card2.desc': 'Рекламна та репортажна зйомка, дизайн каталогів і поліграфії аж до бігбордів, візуальна ідентифікація бізнесу.',
      'card2.s1': 'Photography',
      'card2.s2': 'Catalogs',
      'card2.s3': 'Billboards',
      'card2.s4': 'Branding',
      'card3.tag': 'Management & Growth',
      'card3.title': 'Керівництво та цифровий розвиток',
      'card3.desc': 'Досвід керівника регіону в телекомунікаціях, запуск і наповнення сайтів, соцмережі, просування в пошукових системах.',
      'card3.s1': 'Team Lead',
      'card3.s2': 'SEO',
      'card3.s3': 'SMM',
      'card3.s4': 'Content',
      'card4.tag': 'Engineering & UAV R&D',
      'card4.title': 'Інженерія, БпЛА та R&D',
      'card4.desc': 'Служба в ЗСУ, сертифікації пілота й техніка БпЛА, пілотування, розробка та виробництво. Стресостійкість, автономність і системне вирішення складних технічних задач.',
      'card4.s1': 'UAV Pilot',
      'card4.s2': 'R&D',
      'card4.s3': 'Manufacturing',
      'card4.s4': 'Problem Solving',
      'demo.title': 'Демонстрація верстки: 12-колонкова сітка',
      'demo.desc': 'Натисни кнопку «Сітка» у хедері, щоб побачити розмітку контейнера, колонок і поточний брейкпоінт.',
      'demo.btn': 'Увімкнути сітку',
      'footer.rights': 'Сайт-візитка та демо верстки',
      'footer.made': 'Зроблено з нуля на GitHub Pages'
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'ctrl.grid': 'Grid',
      'ctrl.theme': 'Theme',
      'status': 'OPEN TO WORK',
      'hero.title1': 'Layout, design &',
      'hero.title2': 'digital solutions',
      'hero.sub': 'Web Layout & Digital Specialist. Combining clean responsive code, visual culture and engineering mindset — from layout and content to a live website.',
      'hero.cta1': 'View projects',
      'hero.cta2': 'Get in touch',
      'stat.1.v': '4+',
      'stat.1.l': 'Expertise areas',
      'stat.2.v': 'HTML / CSS',
      'stat.2.l': 'Layout core',
      'stat.3.v': 'UA / EN',
      'stat.3.l': 'Interface languages',
      'stat.4.v': '100%',
      'stat.4.l': 'Responsive',
      'bento.title': 'Core competencies',
      'bento.index': '01 / CORE MATRIX',
      'card1.tag': 'Layout & Frontend',
      'card1.title': 'Semantic responsive layout',
      'card1.desc': 'Clean HTML5, modern CSS (Grid, Flexbox, Custom Properties), smooth animations, cross-browser support and speed optimization. This site is a live example.',
      'card1.s1': 'HTML5',
      'card1.s2': 'CSS Grid / Flex',
      'card1.s3': 'Responsive',
      'card1.s4': 'JavaScript',
      'card1.s5': 'SEO Basics',
      'card2.tag': 'Visual & Photo',
      'card2.title': 'Photography, print, branding',
      'card2.desc': 'Advertising and reportage photography, catalog and print design up to billboards, visual business identity.',
      'card2.s1': 'Photography',
      'card2.s2': 'Catalogs',
      'card2.s3': 'Billboards',
      'card2.s4': 'Branding',
      'card3.tag': 'Management & Growth',
      'card3.title': 'Leadership & digital growth',
      'card3.desc': 'Regional telecom manager experience, website launch and content, social media, search engine promotion.',
      'card3.s1': 'Team Lead',
      'card3.s2': 'SEO',
      'card3.s3': 'SMM',
      'card3.s4': 'Content',
      'card4.tag': 'Engineering & UAV R&D',
      'card4.title': 'Engineering, UAV & R&D',
      'card4.desc': 'Service in Armed Forces of Ukraine, UAV pilot and technician certifications, piloting, development and manufacturing. Resilience, autonomy and systematic problem solving.',
      'card4.s1': 'UAV Pilot',
      'card4.s2': 'R&D',
      'card4.s3': 'Manufacturing',
      'card4.s4': 'Problem Solving',
      'demo.title': 'Layout demo: 12-column grid',
      'demo.desc': 'Click the “Grid” button in the header to inspect the container, columns and current breakpoint.',
      'demo.btn': 'Toggle grid',
      'footer.rights': 'Portfolio & layout demo',
      'footer.made': 'Built from scratch on GitHub Pages'
    }
  };

  const STORAGE_THEME = 'defciv-theme';
  const STORAGE_LANG = 'defciv-lang';

  // --- 2. THEME ---
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const theme = saved || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeButton(theme);
  }

  function updateThemeButton(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    btn.textContent = theme === 'dark' ? '☀' : '☾';
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_THEME, next);
    updateThemeButton(next);
  }

  // --- 3. LANGUAGE ---
  function applyLanguage(lang) {
    const dict = translations[lang] || translations.ua;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    localStorage.setItem(STORAGE_LANG, lang);
  }

  function toggleLanguage() {
    const current = (localStorage.getItem(STORAGE_LANG) || 'ua').toLowerCase();
    const next = current === 'ua' ? 'en' : 'ua';
    applyLanguage(next);
  }

  // --- 4. MOBILE MENU ---
  function initMenu() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav-links');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 5. GRID OVERLAY + BREAKPOINT BADGE ---
  function initGridOverlay() {
    // Build overlay DOM
    const overlay = document.createElement('div');
    overlay.className = 'grid-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const colsWrap = document.createElement('div');
    colsWrap.className = 'grid-overlay-cols';
    for (let i = 0; i < 12; i++) {
      const col = document.createElement('div');
      col.className = 'grid-overlay-col';
      colsWrap.appendChild(col);
    }
    overlay.appendChild(colsWrap);

    const badge = document.createElement('div');
    badge.className = 'grid-badge';
    badge.id = 'grid-badge';

    document.body.appendChild(overlay);
    document.body.appendChild(badge);

    function updateBadge() {
      const w = window.innerWidth;
      let bp = 'Desktop (>1024px) · 12 cols';
      if (w <= 768) bp = 'Mobile (≤768px) · 4 cols';
      else if (w <= 1024) bp = 'Tablet (≤1024px) · 6 cols';
      badge.textContent = `VIEWPORT: ${w}px · ${bp}`;
    }

    const gridBtn = document.getElementById('grid-toggle');
    const demoBtn = document.getElementById('demo-grid-btn');

    function toggleGrid() {
      const active = document.body.classList.toggle('grid-active');
      document.querySelectorAll('#grid-toggle, #demo-grid-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(active));
      });
      if (active) updateBadge();
    }

    if (gridBtn) gridBtn.addEventListener('click', toggleGrid);
    if (demoBtn) demoBtn.addEventListener('click', toggleGrid);

    window.addEventListener('resize', () => {
      if (document.body.classList.contains('grid-active')) updateBadge();
    });
  }

  // --- 6. REVEAL ON SCROLL ---
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((el) => io.observe(el));
  }

  // --- 7. CARD MOUSE GLOW ---
  function initCardGlow() {
    document.querySelectorAll('.bento-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x}%`);
        card.style.setProperty('--my', `${y}%`);
      });
    });
  }

  // --- INIT ---
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    const savedLang = (localStorage.getItem(STORAGE_LANG) || 'ua').toLowerCase();
    applyLanguage(savedLang);
    initMenu();
    initGridOverlay();
    initReveal();
    initCardGlow();

    const themeBtn = document.getElementById('theme-toggle');
    const langBtn = document.getElementById('lang-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (langBtn) langBtn.addEventListener('click', toggleLanguage);
  });
})();
