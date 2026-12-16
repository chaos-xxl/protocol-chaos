'use strict';

// Only these seven fictional worlds have entries in the gallery. The note
// coordinates are percentages of the front-facing 6:5 render.
const worlds = [
  {
    key: 'diver', land: '一座小岛', pin: [60.5, 64, ''],
    zh: ['海岛', '谭溪的海岛', '她在三亚教潜水，正攒钱买下码头边那艘租来的船。', '她想买下的船'],
    en: ['Island', 'Tan Xi’s island', 'She teaches diving in Sanya and is saving up to buy the boat she rents at the pier.', 'Her dream boat'],
  },
  {
    key: 'ranger', land: '一片森林', pin: [51, 17.7, 'upper left short'],
    zh: ['林谷', '阿栎的林谷', '巡护这条林线的第九年，他想把四季的声音做成一本给孩子们的小书。', '林间的瞭望台'],
    en: ['Forest', 'A Li’s forest', 'Nine years on one trail. He wants to put the sounds of the forest into a book for children.', 'The lookout'],
  },
  {
    key: 'skier', land: '一座雪山', pin: [41, 29, 'upper left'],
    zh: ['雪山', '隋峰的雪山', '他在北京写代码。雪季一到，周五下班就坐高铁去崇礼教单板。', '周末的雪道'],
    en: ['Mountain', 'Sui Feng’s mountain', 'He writes code in Beijing. On winter weekends he takes the train to Chongli to teach snowboarding.', 'Weekend runs'],
  },
  {
    key: 'cafe', land: '一座小港', pin: [29, 25, 'upper left'],
    zh: ['港口', '郑屿的小港', '为了每天早上多冲半小时浪，他把咖啡馆开门的时间推到了九点。', '九点才开门'],
    en: ['Harbour', 'Zheng Yu’s harbour', 'He moved opening time at his café to nine for an extra half hour of surfing.', 'Opens at nine'],
  },
  {
    key: 'gardener', land: '一方田园', pin: [57, 51, 'long'],
    zh: ['田园', '何玉兰的田园', '退休后，何老师的日子跟着花期走。天刚亮，她就进温室看看有没有打霜。', '她的小温室'],
    en: ['Garden', 'He Yulan’s garden', 'Since retiring from teaching, she starts each day by checking her greenhouse for frost.', 'The greenhouse'],
  },
  {
    key: 'runner', land: '一片湖光', pin: [39, 59, 'left low'],
    zh: ['环湖', '俞晓雯的湖畔', '她是药师，跑了七年马拉松。每周六早上六点，她带着四十多人绕西湖跑。', '六点的跑道'],
    en: ['Lake', 'Yu Xiaowen’s lake', 'A pharmacist and marathoner, she leads a run around West Lake at six every Saturday morning.', 'The 6 am loop'],
  },
  {
    key: 'illustrator', land: '一间画室', pin: [39, 22, 'upper left'],
    zh: ['画室', '莫芷晴的画室', '她在广州的出租屋里画插画。每周六，家里的两只猫都会出现在她的连载漫画里。', '在家画画'],
    en: ['Studio', 'Mo Zhiqing’s studio', 'She draws in her Guangzhou flat. Every Saturday her two cats make an appearance in her comic.', 'Home studio'],
  },
];

const byId = id => document.getElementById(id);
const gallery = byId('gallery');
const viewer = byId('viewer');
const stage = byId('stage');
const scene = byId('scene');
const preview = byId('preview');
const note = byId('note');
const turn = byId('turn');
const grow = byId('grow');
const reset = byId('reset');
const pause = byId('pause');
const openWorld = byId('open');
const sound = byId('sound');
const copy = byId('copy-prompt');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const frontTime = 7; // growth finishes at 6.6 s
let language = document.documentElement.lang === 'en' ? 'en' : 'zh';
let current = -1;
let renderer = null;
let frameId = 0, loadTimer, copyTimer;
let angle = 0, time = frontTime, last = 0, pointer = null, lastX = 0;
let visible = true, paused = motion.matches, growing = false;

// Some browsers expose WebGL2RenderingContext even when the GPU is disabled.
// Probe once and release immediately, before downloading a scene.
function supports3D() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}
const use3D = supports3D();

const tr = (zh, en) => language === 'en' ? en : zh;
function label(element, text) {
  element.title = text;
  element.setAttribute('aria-label', text);
}

function updateLink() {
  const url = new URL(location.href);
  url.searchParams.set('world', worlds[current].key);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
}

function playLabel() {
  pause.classList.toggle('paused', paused);
  label(pause, paused ? tr('播放动画', 'Play animation') : tr('暂停动画', 'Pause animation'));
}

function copyLabel() {
  copy.querySelector('span').textContent = tr('复制给助手', 'Copy prompt');
}

function translate() {
  const world = worlds[current];
  const [, name, story, annotation] = world[language];
  document.documentElement.lang = tr('zh-CN', 'en');
  document.title = tr('方寸 · 让你的故事长成' + world.land, 'OpenWorld · Your life in miniature');
  byId('landscape').textContent = world.land;
  byId('person').textContent = name;
  byId('story').textContent = story;
  note.querySelector('span').textContent = annotation;
  gallery.setAttribute('aria-label', tr('选择一个世界', 'Choose a world'));
  worlds.forEach((item, i) => {
    const button = gallery.children[i];
    button.querySelector('span').textContent = item[language][0];
    button.setAttribute('aria-label', item[language][1]);
  });
  label(turn, name + tr('，用左右方向键旋转，按 Home 回正', '. Use arrow keys to rotate and Home to reset.'));
  label(openWorld, tr('在新窗口打开独立场景', 'Open the full scene in a new tab'));
  label(byId('prev'), tr('上一个世界', 'Previous world'));
  label(byId('next-world'), tr('下一个世界', 'Next world'));
  label(sound, tr('环境声 · 风、海浪和鸟鸣', 'Ambient sound · wind, waves and birds'));
  playLabel();
  copyLabel();
  byId('status').textContent = renderer ? '' : viewer.classList.contains('fallback')
    ? tr('视频预览', 'Video preview') : tr('正在加载 3D 场景…', 'Loading 3D scene…');
}

function updateView() {
  const degrees = Math.round(angle) % 360;
  turn.setAttribute('aria-valuenow', degrees);
  turn.setAttribute('aria-valuetext', degrees + '°');
  reset.hidden = !renderer || degrees === 0;
  stage.classList.toggle('front', degrees === 0 && !growing);
}

// The embedded page renders once in still mode. One clock here owns motion,
// scrubbing and the growth replay, including when the tab is hidden.
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, .1) : 0;
  last = now;
  time += dt;
  renderer.step(time, angle, dt);
  if (growing && time >= frontTime) {
    growing = false;
    updateView();
    if (motion.matches) paused = true;
    syncPlayback();
    return;
  }
  frameId = requestAnimationFrame(tick);
}

function syncPlayback() {
  cancelAnimationFrame(frameId);
  frameId = 0;
  last = 0;
  playLabel();
  const play = !paused && visible && !document.hidden;
  if (renderer && play) frameId = requestAnimationFrame(tick);
  if (!preview.hasAttribute('src')) return;
  if (play) {
    preview.play().catch(error => {
      if (error.name !== 'NotAllowedError' || !viewer.classList.contains('fallback')) return;
      paused = true;
      playLabel();
    });
  } else preview.pause();
}

function rotate(degrees) {
  if (!renderer) return;
  angle = (degrees % 360 + 360) % 360;
  updateView();
  if (!frameId) renderer.view(angle);
}

function showVideo() {
  clearTimeout(loadTimer);
  renderer = null;
  scene.replaceChildren();
  viewer.className = 'viewer fallback';
  stage.setAttribute('aria-busy', 'false');
  turn.tabIndex = -1;
  grow.hidden = true;
  pause.hidden = false;
  openWorld.hidden = true;
  preview.src = 'media/' + worlds[current].key + '.mp4';
  translate();
  updateView();
  syncPlayback();
}

function loadScene(world) {
  clearTimeout(loadTimer);
  renderer = null;
  angle = 0;
  time = frontTime;
  pointer = null;
  growing = false;
  viewer.className = 'viewer';
  stage.setAttribute('aria-busy', 'true');
  turn.tabIndex = -1;
  grow.hidden = false;
  grow.disabled = true;
  pause.hidden = true;
  openWorld.hidden = false;
  openWorld.href = 'worlds/' + world.key + '.html?world=' + world.key;
  preview.poster = 'media/' + world.key + '.jpg';
  if (preview.hasAttribute('src')) {
    preview.removeAttribute('src');
    preview.load();
  }
  updateView();
  translate();
  syncPlayback();

  if (!use3D) return showVideo();
  const frame = document.createElement('iframe');
  frame.tabIndex = -1;
  frame.title = 'OpenWorld · ' + world.key;
  frame.src = openWorld.href + '&ui=0&lite=1&grow=1&still=1&t=' + frontTime;
  // The scene imports its props asynchronously, so load can precede __fcB.
  function ready() {
    if (!frame.isConnected) return;
    if (!frame.contentDocument) return showVideo();
    const api = frame.contentWindow.__fcB;
    if (!api?.ready) {
      setTimeout(ready, 60);
      return;
    }
    clearTimeout(loadTimer);
    renderer = api;
    frame.contentDocument.querySelector('canvas').addEventListener('webglcontextlost', () => {
      if (frame.isConnected) showVideo();
    }, {once: true});
    viewer.classList.add('live');
    stage.setAttribute('aria-busy', 'false');
    byId('status').textContent = '';
    turn.tabIndex = 0;
    grow.disabled = false;
    pause.hidden = false;
    syncPlayback();
  }
  frame.onload = () => {
    if (!frame.isConnected) return;
    clearTimeout(loadTimer);
    loadTimer = setTimeout(showVideo, 5000);
    ready();
  };
  loadTimer = setTimeout(showVideo, 18000);
  scene.replaceChildren(frame);
}

function select(index) {
  if (current === index && !viewer.classList.contains('fallback')) return rotate(0);
  const initial = current < 0;
  current = (index + worlds.length) % worlds.length;
  const world = worlds[current];
  const [x, y, side] = world.pin;
  note.style.setProperty('--x', x + '%');
  note.style.setProperty('--y', y + '%');
  note.className = 'annotation ' + side;
  byId('current').textContent = String(current + 1).padStart(2, '0');
  worlds.forEach((_, i) => gallery.children[i].setAttribute('aria-pressed', i === current));
  const selected = gallery.children[current];
  if (gallery.scrollWidth > gallery.clientWidth) {
    gallery.scrollTo({
      left: selected.offsetLeft - gallery.offsetLeft - (gallery.clientWidth - selected.offsetWidth) / 2,
      behavior: initial || motion.matches ? 'instant' : 'smooth',
    });
  }
  if (!initial) {
    updateLink();
    if (stage.getBoundingClientRect().top < -stage.clientHeight * .2) {
      stage.scrollIntoView({block: 'center', behavior: motion.matches ? 'instant' : 'smooth'});
    }
  }
  loadScene(world);
}

worlds.forEach((world, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  const img = new Image();
  img.alt = '';
  img.decoding = 'async';
  img.fetchPriority = 'low';
  img.src = 'media/' + world.key + '.jpg';
  button.append(img, document.createElement('span'));
  button.onclick = () => select(index);
  gallery.append(button);
});
byId('prev').onclick = () => select(current - 1);
byId('next-world').onclick = () => select(current + 1);
byId('lang').onclick = () => {
  language = tr('en', 'zh');
  translate();
  updateLink();
};

turn.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0 || !renderer) return;
  pointer = event.pointerId;
  lastX = event.clientX;
  turn.setPointerCapture(pointer);
};
turn.onpointermove = event => {
  if (event.pointerId !== pointer) return;
  rotate(angle - (event.clientX - lastX) * 240 / turn.clientWidth);
  lastX = event.clientX;
};
turn.onlostpointercapture = () => { pointer = null; };
turn.onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') rotate(angle - 15);
  else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') rotate(angle + 15);
  else if (event.key === 'Home') rotate(0);
  else if (event.key === 'End') rotate(359);
  else return;
  event.preventDefault();
};
turn.ondblclick = reset.onclick = () => rotate(0);
grow.onclick = () => {
  if (!renderer) return;
  growing = true;
  paused = false;
  time = .45;
  updateView();
  syncPlayback();
};
pause.onclick = () => {
  paused = !paused;
  syncPlayback();
};
motion.addEventListener('change', () => {
  paused = motion.matches;
  syncPlayback();
});
document.addEventListener('visibilitychange', syncPlayback);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPlayback();
}).observe(stage);

copy.onclick = async () => {
  clearTimeout(copyTimer);
  const prompt = byId('prompt').querySelector('[data-' + language + ']');
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    copy.querySelector('span').textContent = tr('已复制', 'Copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.querySelector('span').textContent = tr('已选中，请手动复制', 'Selected · copy manually');
  }
  copyTimer = setTimeout(copyLabel, 3000);
};

const requested = new URLSearchParams(location.search).get('world');
select(Math.max(0, worlds.findIndex(world => world.key === requested)));

const ambient = window.OpenWorldAmbient?.create();
if (ambient) {
  sound.hidden = false;
  ambient.onChange(on => sound.setAttribute('aria-pressed', on));
  sound.onclick = () => ambient.toggle();
  window.__ambient = ambient;
}

fetch('https://api.github.com/repos/chaos-xxl/protocol-chaos')
  .then(response => response.ok ? response.json() : null)
  .then(data => {
    const n = data?.stargazers_count;
    if (!(n >= 50)) return;
    const stars = byId('stars');
    stars.textContent = n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
    stars.hidden = false;
  }).catch(() => {});
