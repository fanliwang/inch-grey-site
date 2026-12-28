(() => {
  const addresses = {
    zh:'北京市顺义区复兴四街 3 号',
    en:'No. 3 Fuxing 4th Street, Shunyi District, Beijing'
  };
  let button = document.querySelector('.reference-language');
  const home = !!document.querySelector('#project-track');
  if (!button) {
    button = document.createElement('button'); button.type='button'; button.className='reference-language';
    button.textContent='中文'; document.body.append(button);
  }
  button.setAttribute('aria-label','Switch language');
  const heroLabels = {
    'For any inquiries': '项目咨询',
    'Address': '地址',
    'Social': '社交媒体'
  };
  // Big headings whose word-mask SplitText replaces the original text node,
  // so localize.js can't reach them; apply an explicit bilingual fallback.
  const headingFallback = [
    { sel: '.u-heading.w-variant-792802b6-ccdb-f982-5023-5fa970cf03d0', en: 'distinct starts deep', zh: '独特，源于深度探索' }
  ];
  function updateHeadings() {
    const zh = document.documentElement.lang.startsWith('zh');
    headingFallback.forEach(({ sel, en, zh: zhText }) => {
      const e = document.querySelector(sel);
      if (!e) return;
      const h = e.querySelector('h1,h2,h3,h4');
      if (!h) return;
      const strong = h.querySelector('strong') || h;
      strong.textContent = zh ? zhText : en;
      h.setAttribute('aria-label', zh ? zhText : en);
    });
  }
  // About intro paragraph: marked translate="no" and split into letter-masks,
  // so localize.js can't reach its text nodes; rebuild it line by line.
  const introParagraph = {
    sel: '.u-heading.w-variant-7c7eb163-b37d-338d-2369-5eae7e6d458a[translate="no"]',
    lines: [
      { en: 'Beneath the surface.', zh: '深入表象之下。' },
      { en: 'Beyond the trends, far from the obvious.', zh: '超越潮流，探索表象之下的可能。' },
      { en: 'Branding is a deep dive.', zh: '品牌设计始于深度探索。' },
      { en: 'Into the story that made you.', zh: '探寻品牌一路走来的故事。' },
      { en: 'Into the obsession that drives you.', zh: '理解推动品牌前行的信念。' },
      { en: 'The certainties you hold and the doubts you carry.', zh: '梳理坚定的判断，也审视尚未解答的疑问。' },
      { en: 'Into what makes you you.', zh: '找到品牌独特的本质。' },
      { en: 'At inch grey, this is what we reach for: your core.', zh: '在一寸灰，我们探寻品牌的核心价值。' },
      { en: 'It’s the most fertile ground for your brand to rise.', zh: '这是品牌生长的根基。' },
      { en: 'The fuel to make you undeniable on the market.', zh: '也是品牌在市场中脱颖而出的力量。' },
      { en: 'Unforgettable for your audience.', zh: '让用户留下深刻印象。' },
      { en: 'Irreducibly, unmistakably you.', zh: '成就清晰而独特的品牌表达。' }
    ]
  };
  function updateIntroParagraph() {
    const zh = document.documentElement.lang.startsWith('zh');
    const e = document.querySelector(introParagraph.sel);
    if (!e) return;
    const h = e.querySelector('h1,h2,h3,h4');
    if (!h) return;
    h.innerHTML = introParagraph.lines.map(l => zh ? l.zh : l.en).join('<br/>');
  }
  function updateContactLabels() {
    const zh = document.documentElement.lang.startsWith('zh');
    document.querySelectorAll('.contact_hero_item p').forEach(el => {
      const cur = el.textContent.trim();
      if (zh) {
        if (heroLabels[cur]) el.textContent = heroLabels[cur];
      } else {
        const en = Object.keys(heroLabels).find(k => heroLabels[k] === cur);
        if (en) el.textContent = en;
      }
    });
  }
  function updateBrand() {
    const zh = document.documentElement.lang.startsWith('zh');
    document.querySelectorAll('.footer_bottom_text > span:first-child').forEach(el => {
      el.textContent = zh ? '一寸灰 © ' : 'inch grey © ';
    });
  }
  const navBar = document.querySelector('.nav_component');
  function bgLuminance(color) {
    const m = String(color).match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const [r, g, b] = m[1].split(',').map(v => parseFloat(v));
    if (isNaN(r) || isNaN(g) || isNaN(b)) return 1;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  function updateNavTheme() {
    if (!navBar) return;
    const navH = navBar.getBoundingClientRect().height || 57;
    const y = Math.round(navH / 2);
    let theme = null, bg = null;
    document.querySelectorAll('[data-theme]').forEach(s => {
      const r = s.getBoundingClientRect();
      if (!(r.top <= y && y < r.bottom)) return;
      theme = s.dataset.theme;
      let n = s;
      while (n && n !== document.documentElement) {
        const c = getComputedStyle(n).backgroundColor;
        if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') { bg = c; break; }
        n = n.parentElement;
      }
    });
    let dark;
    if (theme === 'dark') dark = true;
    else if (theme === 'light') dark = false;
    else dark = bg ? bgLuminance(bg) < 0.55 : false;
    navBar.classList.toggle('is-dark', dark);
    navBar.classList.toggle('u-theme-dark', dark);
    navBar.classList.toggle('u-theme-light', !dark);
    const hero = document.querySelector('.projects_hero_wrap');
    const heroRect = hero?.getBoundingClientRect();
    const atTop = !!heroRect && heroRect.top <= 0 && heroRect.bottom > 0;
    navBar.classList.toggle('nav-hero-surface', atTop);
    if (atTop && hero) {
      const accent = getComputedStyle(hero).backgroundColor;
      if (accent && accent !== 'rgba(0, 0, 0, 0)' && accent !== 'transparent') {
        navBar.style.setProperty('--nav-hero-accent', accent);
      }
    } else {
      navBar.style.removeProperty('--nav-hero-accent');
    }
  }
  function updateAddress() {
    const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
    document.querySelectorAll('.footer-address a, .footer_link_text, .contact_hero_link').forEach(el => {
      if (!el.textContent.includes('北京市顺义区') && !el.textContent.includes('Fuxing')) return;
      el.textContent = addresses[lang];
      const link = el.closest('a');
      if (link) { link.href = 'https://maps.google.com/?q=' + encodeURIComponent(addresses[lang]); link.target='_blank'; link.rel='noreferrer'; }
    });
    document.querySelectorAll('.footer_group_title').forEach(el => {
      if (el.textContent.includes('北京市顺义区') || el.textContent.includes('Fuxing')) el.textContent = lang === 'zh' ? '地址' : 'Address';
    });
    button.textContent = lang === 'zh' ? 'EN' : '中文';
    button.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    updateContactLabels();
    updateHeadings();
    updateIntroParagraph();
    updateBrand();
    updateNavTheme();
  }
  if (home) {
    let lang='en';
    button.addEventListener('click', () => { lang = lang === 'en' ? 'zh' : 'en'; applyLanguage(lang); updateAddress(); });
  } else button.addEventListener('click', () => queueMicrotask(updateAddress));
  const list = document.querySelector('.footer_bottom_list');
  if (list && ![...list.querySelectorAll('a')].some(a => a.textContent.trim() === 'Red')) {
    const item = document.createElement('div'); item.className='footer_bottom_item'; item.setAttribute('role','listitem');
    const link=document.createElement('a'); link.className='footer_bottom_link_wrap w-inline-block';
    link.href='https://www.xiaohongshu.com/user/profile/5b739cc82eeeda0001a19354'; link.target='_blank'; link.rel='noreferrer';
    const label=document.createElement('div'); label.className='footer_bottom_link_text u-text-style-small u-weight-medium'; label.textContent='Red'; link.append(label); item.append(link); list.append(item);
  }
  let saved;
  try { saved = sessionStorage.getItem('inch-grey-language'); } catch {}
  if (saved === 'zh') button.click();
  button.addEventListener('click', () => { queueMicrotask(() => { try { sessionStorage.setItem('inch-grey-language',document.documentElement.lang.startsWith('zh')?'zh':'en'); } catch {} }); });
  document.querySelectorAll("[data-dynamic-year]").forEach(el => el.textContent = new Date().getFullYear());
  updateAddress();
  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme);
  updateNavTheme();
  setTimeout(updateNavTheme, 500);
  setTimeout(updateNavTheme, 1200);
})();
