(() => {
  const button = document.querySelector('.reference-language');
  if (!button) return;
  const dictionary = window.designTranslations || {};
  const normalize = value => value.replace(/\s+/g,' ').trim();
  const lookup = new Map(Object.entries(dictionary).map(([en,zh]) => [normalize(en),zh]));
  const entries = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, parent = node.parentElement;
    if (!parent || parent.closest('script,style,svg,noscript,[translate="no"],.reference-language')) continue;
    const key = normalize(node.textContent), translated = lookup.get(key);
    if (translated) entries.push({node, original:node.textContent, translated});
  }
  const originalTitle = document.title;
  const pageTitles = {
    'approach.html':'设计方法', 'about.html':'关于我们', 'contact.html':'联系'
  };
  let chinese = false;
  button.addEventListener('click', () => {
    chinese = !chinese;
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    const page = location.pathname.split('/').pop();
    if (pageTitles[page]) document.title = chinese ? `${pageTitles[page]} | 一寸灰` : originalTitle;
    entries.forEach(({node,original,translated}) => {
      if (!node.isConnected) return;
      const leading = original.match(/^\s*/)[0], trailing = original.match(/\s*$/)[0];
      node.textContent = chinese ? leading + translated + trailing : original;
    });
    button.textContent = chinese ? 'EN' : '中文';
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  });
})();
