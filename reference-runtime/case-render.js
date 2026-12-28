(() => {
  const signatureImages = [653,654,655,656,657,658,659,660,661,667].map(n => [`./作品 邮箱签名/Frame 2147230${n}.png`, 'portrait']);
  const signature = {name:'Email Signature', nameZh:'邮箱签名', slug:'email-signature', tagline:'A brand signature for every email', taglineZh:'让每一封邮件成为品牌名片', category:'Brand Design', categoryZh:'品牌设计', image:signatureImages[0][0], accent:'#0a0a0a'};
  const all = [...(window.extraProjects || []), signature];
  const slug = new URLSearchParams(location.search).get('project') || 'email-signature';
  document.body.dataset.projectSlug = slug;
  const project = all.find(p => p.slug === slug);
  if (!project) { location.replace('./index.html'); return; }
  const images = slug === 'email-signature' ? signatureImages : (window.extraGalleryAssets || {})[slug] || [];
  const set = (selector, text) => { const el = document.querySelector(selector); if (el) el.textContent = text; };
  const element = (tag, cls, text) => { const el = document.createElement(tag); el.className = cls; if (text) el.textContent = text; return el; };

  /* ---------- Jimu detail content (jimu-ai only) ---------- */
  const JIMU_BLOCK = {
    zh: {
      items: [
        { title: '挑战', body: '积木AI课面向儿童启蒙学习场景，需要把抽象的知识内容转化为孩子愿意主动参与的互动体验。产品既要降低家长的选择与使用门槛，也要在课程节奏、反馈机制和视觉表达上建立清晰、可信的品牌感受。' },
        { title: '策略', body: '以儿童的认知节奏和家长的决策需求为双重视角，梳理课程学习、练习反馈与成长记录的核心路径。通过统一信息层级、简化关键操作，并将鼓励式反馈融入学习流程，让产品体验更自然、更有陪伴感。' },
        { title: '品牌识别', body: '围绕积木、探索与成长建立统一的视觉语言，以鲜明的品牌色、模块化图形和友好的界面组件形成一致识别。品牌图标、界面与课程视觉保持同一套设计规范，让孩子容易理解，也让家长感受到专业与可靠。' },
        { title: '服务', body: '从品牌视觉延伸到完整数字产品体验，覆盖核心界面、交互流程、图标系统与视觉规范。设计过程中持续关注儿童使用的直观性和家长操作的效率，确保品牌表达、课程内容与产品服务形成连贯体验。' }
      ],
      kpis: [
        { num: '省心选择', unit: '', label: '课程路径与反馈机制清晰，家长能快速看懂价值、放心选择' },
        { num: '主动参与', unit: '', label: '鼓励式互动贯穿学习流程，孩子愿意主动学、持续进步' }
      ]
    },
    en: {
      items: [
        { title: 'Challenge', body: 'Jimu AI Class serves early-learning experiences for children, where abstract knowledge needs to become an interactive experience they want to take part in. The product must lower the barrier for parents while building a clear, trustworthy brand experience through learning pace, feedback and visual expression.' },
        { title: 'Strategy', body: 'The strategy considers both children’s learning rhythm and parents’ decision-making needs, mapping the core journey across lessons, practice feedback and progress tracking. Clear information hierarchy, simplified actions and encouraging feedback create a more natural, supportive product experience.' },
        { title: 'Identity', body: 'A unified visual language is built around building blocks, exploration and growth. A distinctive brand colour, modular graphics and friendly interface components create a consistent identity, while the icon system, interface and course visuals share one design language that is intuitive for children and reassuring for parents.' },
        { title: 'Services', body: 'The work extends from brand identity into the complete digital product experience, covering core screens, interaction flows, the icon system and visual guidelines. Children’s intuitive use and parents’ operational efficiency remain central, connecting brand expression, course content and product service into one coherent experience.' }
      ],
      kpis: [
        { num: 'Easy choice', unit: '', label: 'Clear learning paths and feedback help parents understand the value and choose with confidence' },
        { num: 'Keen engagement', unit: '', label: 'Encouraging interaction keeps children motivated to participate and keep progressing' }
      ]
    }
  };

  /* ---------- Jimu-scoped layout styles (mirrors reference brief two-column grid) ---------- */
  const jimuStyle = document.createElement('style');
  jimuStyle.id = 'jimu-detail-style';
  jimuStyle.textContent = `
body[data-project-slug="jimu-ai"] .projects_outro_wrap{ display:none !important; }

/* brief 两栏：左栏手风琴 + KPI，右栏首图 */
body[data-project-slug="jimu-ai"] .projects_brief_wrap{ z-index:1; padding-top:var(--_spacing---section-space--main); padding-bottom:0; }
body[data-project-slug="jimu-ai"] .projects_media_wrap{ padding-top:var(--_spacing---section-space--main); }
body[data-project-slug="jimu-ai"] .projects_brief_layout{
  display:grid; grid-template-columns:repeat(12,minmax(0,1fr));
  gap:var(--_spacing---space--4); position:relative; width:100%;
}
body[data-project-slug="jimu-ai"] .projects_accordion_wrap{
  display:flex !important; flex-flow:column; grid-column:1/span 4;
  justify-content:space-between; align-self:start; width:100%; height:100%; position:relative;
}
body[data-project-slug="jimu-ai"] .projects_accordion_track{ width:100%; min-height:0; padding-bottom:var(--_spacing---space--6); flex:auto; }
body[data-project-slug="jimu-ai"] .accordion_wrap{ position:sticky; top:var(--_spacing---space--8); }
body[data-project-slug="jimu-ai"] .projects_brief_visual_wrap{
  grid-column:5/span 8; width:100%; display:flex; flex-flow:column; align-self:start;
  grid-column-gap:var(--_spacing---space--2); grid-row-gap:var(--_spacing---space--2);
}
body[data-project-slug="jimu-ai"] .projects_brief_visual_list{
  width:100%; display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:var(--_spacing---space--3);
}
body[data-project-slug="jimu-ai"] .projects_brief_visual_list .projects_media_item{ grid-column:1/-1 !important; width:100% !important; display:block; }

/* 图库：竖版两张并排，对齐参考站两栏排布 */
body[data-project-slug="jimu-ai"] .projects_media_layout{
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr));
  gap:var(--_spacing---space--3) !important; align-items:start;
}
body[data-project-slug="jimu-ai"] .projects_media_layout .projects_media_item{ grid-column:auto !important; width:100% !important; }

/* 手风琴：标题 500，中文正文 300，英文正文 400；20px 圆环 + 12px 加号，展开旋转 45° */
body[data-project-slug="jimu-ai"] .accordion_toggle_text{ font-weight:500; }
body[data-project-slug="jimu-ai"] .accordion_content_text{ font-weight:400; }
html[lang="zh-CN"] body[data-project-slug="jimu-ai"] .accordion_content_text{ font-weight:300; }
body[data-project-slug="jimu-ai"] .accordion_toggle_icon{ width:20px; height:20px; padding:.25rem; }
body[data-project-slug="jimu-ai"] .accordion_toggle_icon svg{ width:12px; height:12px; display:block; }
body[data-project-slug="jimu-ai"] .accordion_component.is-active .accordion_toggle_icon{ transform:rotate(45deg); }

/* KPI 指标块 */
body[data-project-slug="jimu-ai"] .projects_kpis_wrap{ flex-flow:column; display:flex; margin-top:var(--_spacing---space--4); width:100%; }
body[data-project-slug="jimu-ai"] .projects_kpis_item{ padding-top:var(--_spacing---space--4); padding-bottom:var(--_spacing---space--4); border-bottom:1px solid var(--_theme---border); flex-flow:column; display:flex; }
body[data-project-slug="jimu-ai"] .projects_kpis_item p.u-text-style-h6{ font-weight:500; margin:0 0 6px; }
body[data-project-slug="jimu-ai"] .projects_kpis_item .accordion_content_text{ font-weight:300; }
html[lang="en"] body[data-project-slug="jimu-ai"] .projects_kpis_item .accordion_content_text{ font-weight:400; }

@media(max-width:991px){
  body[data-project-slug="jimu-ai"] .projects_brief_layout{ display:flex; flex-flow:column; }
  body[data-project-slug="jimu-ai"] .projects_accordion_wrap,
  body[data-project-slug="jimu-ai"] .projects_brief_visual_wrap{ grid-column-end:auto; width:100%; height:auto; }
  body[data-project-slug="jimu-ai"] .accordion_wrap{ position:relative; top:auto; }
  body[data-project-slug="jimu-ai"] .projects_media_layout{ grid-template-columns:1fr; }
}
`;
  document.head.append(jimuStyle);

  const RATIO_CLASSES = ['is-ratio-auto','is-ratio-square','is-ratio-portrait','is-ratio-landscape','is-ratio-wide','is-ratio-fill'];
  const ratioClassFor = (nw, nh) => {
    if (!nw || !nh) return 'is-ratio-auto';
    const r = nw / nh;
    return r > 1.05 ? 'is-ratio-landscape' : r < 0.95 ? 'is-ratio-portrait' : 'is-ratio-square';
  };
  const syncRatio = (img, visual) => {
    const cls = ratioClassFor(img.naturalWidth, img.naturalHeight);
    visual.classList.remove(...RATIO_CLASSES);
    visual.classList.add(cls);
    const item = visual.closest('.projects_media_item');
    if (item) item.dataset.ratio = cls.replace('is-ratio-', '');
  };
  const makeMedia = (entry, i) => {
    const [src, ratio] = entry;
    const item = element('div','projects_media_item w-dyn-item');
    item.dataset.name = `${project.name} ${i+1}`; item.dataset.ratio = ratio;
    item.dataset.span = ratio === 'portrait' ? 'half' : 'full';
    if (slug === 'gate-red-packet') {
      item.classList.add(i === 2 || i === 3 ? 'is-half' : 'is-full');
    }
    if (slug === 'gate-home') {
      item.classList.add(i === 1 || i === 2 ? 'is-half' : 'is-full');
    }
    const visual = element('div','projects_media_visual');
    if (/\.mp4(?:$|\?)/i.test(src)) {
      const video = element('video','projects_media_img');
      video.src = src; video.muted = true; video.loop = true; video.playsInline = true;
      video.autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      video.controls = !video.autoplay; video.preload = 'metadata';
      visual.append(video);
    } else {
      const img = element('img','projects_media_img'); const bust = src.includes('?') ? '&v=27' : '?v=27'; img.src = /\.mp4/i.test(src) ? src : src + bust; img.alt = `${project.name} ${i+1}`; img.loading = (slug === 'jimu-ai' || slug === 'xingtu-system' || i < 2) ? 'eager' : 'lazy';
      img.addEventListener('load', () => syncRatio(img, visual));
      if (img.complete) syncRatio(img, visual);
      visual.append(img);
    }
    item.append(visual); return item;
  };

  document.title = `${project.name} | inch grey`;
  set('.projects_hero_title', project.name); set('.projects_hero_baseline', project.tagline);
  set('.projects_intro_tag', project.category); set('.projects_intro_title', project.tagline);
  // Banner cover image is intentionally not rendered (头图隐藏).

  const details = [
    ['Overview', project.tagline], ['Project type', project.category],
    ['Design', project.name + ' · ' + project.category], ['Gallery', `${images.length} project images`]
  ];
  const list = document.querySelector('.accordion_list');

  let jimuRef = null;
  if (slug === 'jimu-ai') {
    /* 左栏：四项手风琴 + 底部 KPI；右栏：首两张图 */
    const accList = list;
    const titles = [], bodies = [], kpiNodes = [];
    const mkJimuItem = () => {
      const item = element('div','accordion_item');
      const card = element('div','accordion_component');
      const heading = element('h3','accordion_toggle_heading');
      const button = element('button','accordion_toggle_button'); button.type = 'button';
      const title = element('span','accordion_toggle_text','');
      const icon = element('span','accordion_toggle_icon');
      icon.innerHTML = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0 8H16"/><path d="M8 0V16"/></svg>';
      button.append(title, icon);
      heading.append(button);
      const content = element('div','accordion_content_wrap');
      const padding = element('div','accordion_content_padding');
      const rich = element('div','accordion_content_text w-richtext');
      const inner = element('p','', '');
      rich.append(inner); padding.append(rich); content.append(padding); card.append(heading, content); item.append(card);
      accList.append(item);
      titles.push(title); bodies.push(inner);
    };
    for (let i = 0; i < 4; i++) mkJimuItem();

    const kpisWrap = element('div','projects_kpis_wrap');
    JIMU_BLOCK.zh.kpis.forEach(() => {
      const kpiItem = element('div','projects_kpis_item');
      const num = element('p','u-text-style-h6','');
      const label = element('p','accordion_content_text','');
      kpiItem.append(num, label); kpisWrap.append(kpiItem);
      kpiNodes.push({ num, label });
    });
    const accordionWrap = document.querySelector('.projects_accordion_wrap');
    accordionWrap.append(kpisWrap);

    const briefVisual = document.querySelector('.projects_brief_visual_wrap');
    const briefList = element('div','projects_brief_visual_list w-dyn-items');
    images.slice(0,2).forEach((entry,i) => briefList.append(makeMedia(entry,i)));
    briefVisual.append(briefList);

    const gallery = document.querySelector('.projects_media_layout');
    gallery.append(...images.slice(2).map((entry,i)=>makeMedia(entry,i+2)));

    jimuRef = { titles, bodies, kpiNodes };
  } else {
    /* 非积木页：沿用既有单列图库，meta 手风琴填充进被全局隐藏的列表 */
    details.forEach(([title, body]) => {
      const item = element('div','accordion_item');
      const card = element('div','accordion_component');
      const heading = element('h3','accordion_toggle_heading');
      const button = element('button','accordion_toggle_button'); button.type = 'button';
      button.setAttribute('aria-expanded', 'false');
      const icon = element('span','accordion_toggle_icon');
      icon.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0 8H16"/><path d="M8 0V16"/></svg>';
      button.append(element('span','accordion_toggle_text',title), icon);
      heading.append(button);
      const content = element('div','accordion_content_wrap');
      const padding = element('div','accordion_content_padding');
      const rich = element('div','accordion_content_text w-richtext'); rich.append(element('p','',body));
      padding.append(rich); content.append(padding); card.append(heading,content); item.append(card); list.append(item);
    });
    const brief = document.querySelector('.projects_brief_visual_wrap');
    const gallery = document.querySelector('.projects_media_layout');
    if (slug === 'email-signature') {
      const briefList = element('div','projects_brief_visual_list w-dyn-items');
      images.slice(0,2).forEach((entry,i) => briefList.append(makeMedia(entry,i)));
      gallery.prepend(...briefList.children);
      gallery.append(...images.slice(2).map((entry,i)=>makeMedia(entry,i+2)));
      brief.closest('.projects_brief_wrap')?.remove();
      const mediaSection = gallery.closest('section');
      if (mediaSection) mediaSection.dataset.theme = 'light';
    } else {
      gallery.append(...images.map((entry,i)=>makeMedia(entry,i)));
      brief.closest('.projects_brief_wrap')?.remove();
    }
  }

  const applyJimu = (root, zh) => {
    if (!root) return;
    const d = JIMU_BLOCK[zh ? 'zh' : 'en'];
    d.items.forEach((entry, i) => {
      if (root.titles[i]) root.titles[i].textContent = entry.title;
      if (root.bodies[i]) root.bodies[i].textContent = entry.body;
    });
    (d.kpis || []).forEach((k, i) => {
      const n = root.kpiNodes[i];
      if (!n) return;
      n.num.textContent = k.num + k.unit;
      n.label.textContent = k.label;
    });
  };
  applyJimu(jimuRef, document.documentElement.lang === 'zh-CN');

  const next = all[(all.indexOf(project)+1)%all.length];
  const nextLink = document.querySelector('.projects_next_link_wrap');
  nextLink.href = `./case-study.html?project=${encodeURIComponent(next.slug)}`;
  set('.projects_next_title',next.name); set('.projects_next_link_text',next.tagline);
  const relLum = c => { const m = /^#([0-9a-f]{6})$/i.exec(c); if (!m) return 1; const n = parseInt(m[1],16); const channels=[(n>>16)&255,(n>>8)&255,n&255].map(v=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);}); return 0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2]; };
  const contrastRatio = (a, b) => { const La = relLum(a), Lb = relLum(b); return (Math.max(La,Lb)+0.05)/(Math.min(La,Lb)+0.05); };
  // Choose text color by WCAG contrast: pick the pairing with the higher ratio.
  const pickDarkText = accent => contrastRatio('#000000', accent) > contrastRatio('#ffffff', accent);
  const accent = project.accent || '#ffffff';
  const nextAccent = next.accent || '#f5f5f3';
  const pageWrap = document.querySelector('.projects_page_wrap') || document.documentElement;
  pageWrap.style.setProperty('--projects--accent', accent);
  pageWrap.style.setProperty('--projects--next-accent', nextAccent);
  const nextWrap = document.querySelector('.projects_next_wrap');
  if (nextWrap) { const dark = !pickDarkText(nextAccent); nextWrap.classList.toggle('is-dark', dark); nextWrap.classList.toggle('is-light', !dark); nextWrap.dataset.theme = dark ? 'dark' : 'light'; }
  // Hero uses the project accent as background; flip text + nav theme to keep contrast.
  const hero = document.querySelector('.projects_hero_wrap');
  const heroDark = !pickDarkText(accent);
  if (hero) {
    hero.dataset.theme = heroDark ? 'dark' : 'light';
    hero.style.setProperty('--_theme---text', heroDark ? '#ffffff' : '#0a0a0a');
    hero.style.setProperty('--_theme---background', accent);
  }
  document.querySelector('.reference-language')?.addEventListener('click', () => {
    const zh = document.documentElement.lang === 'zh-CN';
    document.title = `${zh ? project.nameZh : project.name} | ${zh ? '一寸灰' : 'inch grey'}`;
    set('.projects_hero_title', zh ? project.nameZh : project.name);
    set('.projects_hero_baseline', zh ? project.taglineZh : project.tagline);
    set('.projects_intro_tag', zh ? project.categoryZh : project.category);
    set('.projects_intro_title', zh ? project.taglineZh : project.tagline);
    set('.projects_next_title', zh ? next.nameZh : next.name);
    set('.projects_next_link_text', zh ? next.taglineZh : next.tagline);
    if (slug === 'jimu-ai') {
      applyJimu(jimuRef, zh);
    } else {
      list.querySelectorAll('.accordion_item').forEach((item,i) => {
        item.querySelector('.accordion_toggle_text').textContent = (zh ? ['项目概述','项目类型','设计','作品图库'] : details.map(d => d[0]))[i];
        item.querySelector('.accordion_content_text p').textContent = (zh ? [project.taglineZh,project.categoryZh,`${project.nameZh} · ${project.categoryZh}`,`${images.length} 张作品图`] : details.map(d => d[1]))[i];
      });
    }
  });
})();
