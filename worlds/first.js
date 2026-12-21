// 独立海湾没有样例记录。只在提供输入框之前读取一次本站的画法，另存私人网页时直接复用。
const query = new URLSearchParams(location.search);
const en = query.get('lang') === 'en' || (!query.has('lang') && !navigator.language.startsWith('zh'));
const opening = document.getElementById('opening'), home = document.getElementById('fc-home');
const status = opening.querySelector('span');
const language = en ? 'en' : 'zh';
document.getElementById('fangcun-data').dataset.language = language;
document.documentElement.lang = en ? 'en' : 'zh-CN';
if (en) {
  document.title = 'OpenWorld · Make my island';
  status.textContent = 'Building your bay…';
  home.textContent = 'Back to the gallery';
}
home.href = '../?world=cafe&lang=' + language;
home.title = home.textContent;
home.setAttribute('aria-label', home.title);
try {
  const response = await fetch('./openworld.js?v=first1');
  if (!response.ok) throw Error();
  const engine = document.createElement('script');
  engine.id = 'fc-engine';
  engine.type = 'text/plain';
  engine.textContent = await response.text();
  document.body.append(engine);
  const lock = document.createElement('meta');
  lock.httpEquiv = 'Content-Security-Policy';
  // 存图要把内存里的 PNG 读成文件，除此以外不允许连接。
  lock.content = 'connect-src data:';
  document.head.append(lock);
  const src = URL.createObjectURL(new Blob([engine.textContent], { type: 'text/javascript' }));
  try { await import(src); } finally { URL.revokeObjectURL(src); }
  opening.remove();
} catch {
  status.textContent = en ? 'The bay could not load. Try reloading in a browser with WebGL 2.' :
    '海湾没能打开。请刷新重试，或换用支持 WebGL 2 的浏览器。';
  opening.append(home);
  opening.style.zIndex = 20;
  opening.style.background = '#efe9e1';
}
