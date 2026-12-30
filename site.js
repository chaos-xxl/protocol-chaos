'use strict';

// The front-view callout opens the study behind the glowing window.
// The other red dots track visible objects as the camera turns.
const worlds = [
  {
    key: 'diver', land: '一座小岛', pin: [69, 71],
    zh: ['海岛', '谭溪的海岛', '她在三亚教潜水，正攒钱买下码头边那艘租来的船。', '给自己的潜水'],
    en: ['Island', 'Tan Xi’s island', 'She teaches diving in Sanya and is saving up to buy the boat she rents at the pier.', 'A dive just for me'],
  },
  {
    key: 'ranger', land: '一片森林', pin: [63.7, 73.6],
    zh: ['林谷', '阿栎的林谷', '巡护这条林线的第九年，他想把四季的声音做成一本给孩子们的小书。', '声音地图'],
    en: ['Forest', 'A Li’s forest', 'Nine years on one trail. He wants to put the sounds of the forest into a book for children.', 'A map of sounds'],
  },
  {
    key: 'skier', land: '一座雪山', pin: [63.7, 73.6],
    zh: ['雪山', '隋峰的雪山', '他在北京写代码。雪季一到，周五下班就坐高铁去崇礼教单板。', '一把吉他'],
    en: ['Mountain', 'Sui Feng’s mountain', 'He writes code in Beijing. On winter weekends he takes the train to Chongli to teach snowboarding.', 'A guitar'],
  },
  {
    key: 'cafe', land: '一座小港', pin: [68.1, 70.9],
    zh: ['港口', '郑屿的小港', '为了每天早上多冲半小时浪，他把咖啡馆开门的时间推到了九点。', '一只帆布袋'],
    en: ['Harbour', 'Zheng Yu’s harbour', 'He moved opening time at his café to nine for an extra half hour of surfing.', 'A canvas tote'],
  },
  {
    key: 'gardener', land: '一方田园', pin: [63.7, 74.5],
    zh: ['田园', '何玉兰的田园', '退休后，何老师的日子跟着花期走。天刚亮，她就进温室看看有没有打霜。', '旧作文本'],
    en: ['Garden', 'He Yulan’s garden', 'Since retiring from teaching, she starts each day by checking her greenhouse for frost.', 'Old exercise books'],
  },
  {
    key: 'runner', land: '一片湖光', pin: [71.6, 71.2],
    zh: ['环湖', '俞晓雯的湖畔', '她是药师，跑了七年马拉松。每周六早上六点，她和跑友在雷峰塔下集合。', '跑步工作室'],
    en: ['Lake', 'Yu Xiaowen’s lake', 'A pharmacist and marathoner, she meets her running club at Leifeng Pagoda at six every Saturday morning.', 'A running studio'],
  },
  {
    key: 'illustrator', land: '一间画室', pin: [63.5, 76.4],
    zh: ['画室', '莫芷晴的画室', '她在广州的出租屋里画插画。每周六，家里的两只猫都会出现在她的连载漫画里。', '自己的画'],
    en: ['Studio', 'Mo Zhiqing’s studio', 'She draws in her Guangzhou flat. Every Saturday her two cats make an appearance in her comic.', 'My own drawings'],
  },
  {
    key: 'newmom', land: '一个小家', pin: [72.8, 69.8],
    zh: ['小家', '罗佳宁的小家', '女儿汤圆快满一岁了。罗佳宁想在她生日那周，一家人赶早去看大熊猫。', '周末的面包'],
    en: ['Home', 'Luo Jianing’s home', 'For her daughter’s first birthday, Jianing wants to take the whole family to see the pandas bright and early.', 'Weekend bread'],
  },
];

const stops = {
  diver: [
    ['boat', '她想买下的潜水船', 'The boat she wants to buy'],
    ['cottage', '后海村的小屋', 'Home in Houhai'],
    ['dive_gear', '潜店的气瓶', 'Tanks at the dive shop'],
    ['landmark.2', '巴厘岛的凌晨四点', 'Bali at four in the morning'],
    ['camera', '夜潜时的相机', 'A camera for night dives'],
  ],
  ranger: [
    ['landmark', '雾铃望台的北窗', 'The lookout’s north window'],
    ['cottage', '邮站后的小院', 'Behind the post office'],
    ['tent', '旧营地的一夜', 'A night at the old campsite'],
    ['vegetable_bed', '留种的两畦豆子', 'Two rows of beans'],
    ['mushrooms', '一棵倒木的相册', 'An album of one fallen tree'],
  ],
  skier: [
    ['ski_lift', '周末去崇礼', 'Weekends in Chongli'],
    ['landmark.2', '雪季和朋友合租的家', 'A flat for the winter'],
    ['cottage', '家里的装修', 'Renovating back home'],
    ['landmark', '哈尔滨的老房子', 'The old flat in Harbin'],
    ['camera', '拍下每一次转弯', 'Filming each turn'],
  ],
  cafe: [
    ['shop', '为什么九点才开门？', 'Why open at nine?'],
    ['surfboard', '下一块冲浪板', 'His next surfboard'],
    ['cottage', '和麦芽住在店楼上', 'Life with Malt above the café'],
    ['landmark.2', '去上海开第二家店？', 'A second café in Shanghai?'],
    ['landmark', '巴厘岛的日落', 'Sunset in Bali'],
  ],
  gardener: [
    ['greenhouse', '温室里的多肉', 'The greenhouse succulents'],
    ['cat', '来刨菜地的猫', 'The cat in the garden'],
    ['rose', '二十根月季枝条', 'Twenty rose cuttings'],
    ['landmark.2', '来年春天去看樱花', 'Cherry blossoms next spring'],
    ['vegetable_bed', '每天一把青菜', 'A handful of greens'],
  ],
  runner: [
    ['track', '周二的间歇跑', 'Tuesday intervals'],
    ['medals', '三小时二十四分', 'A 3:24 finish'],
    ['landmark', '六点在雷峰塔下集合', 'Meet at the pagoda at six'],
    ['shop', '急诊药房的夜班', 'Night shifts at the pharmacy'],
    ['landmark.2', '明年去东京跑马', 'Tokyo next March'],
  ],
  illustrator: [
    ['flat', '把客厅变成画室', 'A living room turned studio'],
    ['studio', '每周六连载十二页', 'Twelve pages on Saturdays'],
    ['landmark', '阳台外的广州塔', 'Canton Tower from the balcony'],
    ['landmark.2', '想去东京逛同人展', 'A comics fair in Tokyo'],
    ['studio.3', '第一次自己出摊', 'Her first booth'],
  ],
  newmom: [
    ['landmark', '周岁那周看熊猫', 'Pandas for her birthday'],
    ['house', '汤圆九个月了', 'Nine months with Tangyuan'],
    ['stroller', '一只手能收起的推车', 'A lighter pushchair'],
    ['landmark.2', '新家对面的公园', 'The park by their new home'],
    ['toys', '客厅成了游乐场', 'A living room full of toys'],
  ],
};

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
const pins = byId('pins'), looks = byId('looks');
const ink = byId('ink'), clay = byId('clay');
const below = byId('below'), weatherBar = byId('weather-bar'), quick = byId('quick');
const weather = byId('weather'), skyButtons = [...weather.children];
const skyNames = { sun: ['晴天', 'Sun'], cloud: ['多云', 'Cloud'], rain: ['下雨', 'Rain'], wind: ['起风', 'Wind'], snow: ['飘雪', 'Snow'] };
const params = new URLSearchParams(location.search);
let paper = params.get('style') === 'paper';
// Soft clay is a full-world option. Keep it when moving between portraits.
let soft = params.get('style') === 'soft';
let selectedSky = Object.hasOwn(skyNames, params.get('weather')) ? params.get('weather') : null;
let strength = Math.max(.16, Math.min(1, Number(params.get('strength')) || 1));
let drawnAngle = null;
const sound = byId('sound');
const copy = byId('copy-prompt'), starter = byId('copy-starter');
starter.hidden = false;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const frontTime = 5; // Assembly followed by three seconds of life.
let language = document.documentElement.lang === 'en' ? 'en' : 'zh';
let current = -1;
let renderer = null;
let frameId = 0, loadTimer, copyTimer;
let angle = 0, time = frontTime, last = 0, pointer = null, lastX = 0;
let startX = 0, startY = 0, dragging = false;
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
// A visitor returning to the portraits can pick another island without first
// loading the WebGL demo above it. Reuse the existing visibility observer.
let deferDemo = location.hash === '#people';
let use3D;

const tr = (zh, en) => language === 'en' ? en : zh;
function label(element, text) {
  element.title = text;
  element.setAttribute('aria-label', text);
}

function setSkyParams(q) {
  if (selectedSky) q.set('weather', selectedSky);
  else q.delete('weather');
  if (selectedSky && strength < 1) q.set('strength', strength);
  else q.delete('strength');
}

function updateLink({replaceAddress = true} = {}) {
  const url = new URL(location.href);
  url.searchParams.set('world', worlds[current].key);
  url.searchParams.set('lang', language);
  if (paper) url.searchParams.set('style', 'paper');
  else if (soft) url.searchParams.set('style', 'soft');
  else url.searchParams.delete('style');
  setSkyParams(url.searchParams);
  if (replaceAddress) history.replaceState(null, '', url);
  // Only pass known public display settings to the independent gallery.
  for (const link of document.querySelectorAll('[data-new-gallery]')) {
    const target = new URL(link.href);
    for (const key of ['world', 'lang', 'style', 'weather', 'strength']) {
      if (url.searchParams.has(key)) target.searchParams.set(key, url.searchParams.get(key));
      else target.searchParams.delete(key);
    }
    link.href = target.href;
  }
}

function address(visit, islander) {
  const key = islander ?? worlds[current].key;
  const q = new URLSearchParams({world: key, lang: language, v: 'islanders1'});
  if (paper) q.set('style', 'paper');
  else if (islander && soft) q.set('style', 'soft');
  setSkyParams(q);
  if (islander) q.set('from', 'people');
  else if (visit) q.set('visit', visit);
  else if (angle) q.set('az', Math.round(angle) % 360);
  return 'worlds/' + key + '.html?' + q;
}

function syncDestinations() {
  for (const link of document.querySelectorAll('#people a[data-world]')) {
    link.href = address(null, link.dataset.world);
  }
  openWorld.href = address();
  below.href = address('below');
  note.href = address('study');
  for (const a of pins.children) a.href = address(a.dataset.key);
}

// The landing page controls the existing scene. No reload or new canvas for a shower.
function showWeather() {
  const sky = renderer?.weather;
  // Leave the controls' space in place while changing scenes on a narrow screen.
  const video = viewer.classList.contains('fallback');
  weatherBar.hidden = below.hidden = video;
  weatherBar.style.visibility = below.style.visibility = sky ? '' : 'hidden';
  if (!sky && !video) return;
  document.documentElement.dataset.sky = sky?.target || 'sun';
  document.documentElement.style.setProperty('--strength', (sky?.strength ?? 1) * 100 + '%');
  if (!sky) return;
  weather.setAttribute('aria-label', tr('换天气', 'Change weather'));
  for (const b of skyButtons) {
    const k = b.dataset.weather;
    b.setAttribute('aria-pressed', k === sky.target);
    b.setAttribute('aria-label', tr(...skyNames[k]));
    b.querySelector('span').textContent = tr(...skyNames[k]);
  }
  quick.querySelector('span').textContent = sky.target === 'sun'
    ? tr('下场雨', 'Make it rain') : tr('吹阵风', 'Send a gust');
  label(below, tr('顺着眼前的事，去岛下找往事', 'Follow a story underground'));
}
function choose(mode) {
  if (!renderer || growing) return;
  const sky = renderer.weather;
  const freeze = paused || motion.matches;
  if (mode === 'gust') sky.gust(freeze);
  else {
    selectedSky = mode;
    strength = mode === sky.target ? sky.strength : 1;
    sky.choose(mode, strength, freeze);
    showWeather();
    updateLink();
    syncDestinations();
  }
  if (!frameId || freeze) {
    renderer.step(time, angle, 0);
    atmosphere();
  }
}
for (const b of skyButtons) b.onclick = () => choose(b.dataset.weather);
quick.onclick = () => choose(renderer?.weather.target === 'sun' ? 'rain' : 'gust');
function atmosphere() {
  const sky = renderer.weather;
  if (ambient?.on) ambient.weather(sky.value[0], sky.value[1]);
  if (blowing !== sky.blowing) {
    blowing = sky.blowing;
    quick.classList.toggle('gust', blowing);
  }
}
let blowing = false;

function showStyle() {
  clay.setAttribute('aria-pressed', !paper);
  ink.setAttribute('aria-pressed', paper);
  document.documentElement.classList.toggle('paper', paper && !viewer.classList.contains('fallback'));
  syncDestinations();
}
function switchStyle(on) {
  if (!renderer || (on === paper && !soft)) return;
  renderer.setPaper(on);
  paper = on;
  soft = false;
  showStyle();
  updateLink();
}
ink.onclick = () => switchStyle(true);
clay.onclick = () => switchStyle(false);

function createPins() {
  pins.replaceChildren();
  for (const [key, zh, en] of stops[worlds[current].key]) {
    const a = document.createElement('a');
    a.href = address(key);
    a.dataset.key = key;
    const hint = document.createElement('span');
    hint.textContent = tr(zh, en);
    a.append(hint);
    pins.append(a);
  }
  positionPins();
}

// Ask the scene for visible surfaces after the camera moves. While it is
// still, water and birds keep moving without any DOM or picking work.
function positionPins() {
  pins.hidden = !renderer || growing;
  if (pins.hidden) return;
  drawnAngle = angle;
  const w = stage.clientWidth, h = stage.clientHeight;
  const visible = [];
  for (const a of pins.children) {
    const p = renderer.pin(a.dataset.key);
    a.hidden = !p || visible.length >= (w < 470 ? 3 : 4)
      || visible.some(q => Math.hypot((q.x - p.x) * w, (q.y - p.y) * h) < 50);
    if (a.hidden) continue;
    visible.push(p);
    a.style.left = 100 * p.x + '%';
    a.style.top = 100 * p.y + '%';
    a.style.setProperty('--shift', Math.max(0, 102 - p.x*w) - Math.max(0, 102 - (1-p.x)*w) + 'px');
  }
}
new ResizeObserver(positionPins).observe(stage);

function playLabel() {
  const key = worlds[current].key;
  const sea = key === 'diver' || key === 'cafe';
  const forest = key === 'ranger';
  const alive = renderer?.touch && !paused && !growing && !motion.matches;
  const zh = byId('drag-hint').querySelector('[data-zh]'), en = byId('drag-hint').querySelector('[data-en]');
  zh.textContent = alive ? (sea ? '点海面' : '点树梢') + ' · 拖动旋转' : '左右拖动旋转';
  en.textContent = alive ? (sea ? 'Tap sea' : 'Tap trees') + ' · Drag' : 'Drag to rotate';
  pause.classList.toggle('paused', paused);
  label(pause, paused ? tr('播放动画', 'Play animation') : tr('暂停动画', 'Pause animation'));
}

function copyLabel() {
  copy.querySelector('span').textContent = tr('复制给助手', 'Copy prompt');
  starter.querySelector('span').textContent = tr('复制命令', 'Copy command');
}

byId('record-toggle').onclick = event => {
  const text = byId('story');
  text.hidden = !text.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!text.hidden));
};

function translate() {
  const world = worlds[current];
  const [scene, name, story] = world[language];
  document.documentElement.lang = tr('zh-CN', 'en');
  document.title = tr('方寸 · 把记忆变成 3D 小世界', 'OpenWorld · Explore your AI memories in 3D');
  byId('person').textContent = scene;
  byId('story').textContent = name + ' · ' + story;
  byId('story').hidden = true;
  byId('record-toggle').setAttribute('aria-expanded', 'false');
  note.querySelector('b').textContent = tr('查看示例记录', 'View a sample note');
  label(note, tr('查看示例记录', 'View a sample note'));
  gallery.setAttribute('aria-label', tr('选择一个世界', 'Choose a world'));
  worlds.forEach((item, i) => {
    const button = gallery.children[i];
    button.querySelector('span').textContent = item[language][0];
    button.setAttribute('aria-label', item[language][0]);
  });
  label(turn, scene + tr('，用左右方向键旋转，按 Home 回正', '. Use arrow keys to rotate and Home to reset.'));
  label(openWorld, tr('走近看看，点选物件读故事', 'Explore the full scene and read its stories'));
  looks.setAttribute('aria-label', tr('切换画风', 'Art style'));
  ink.title = tr('手绘 · 墨线与纸纹来自 Little City', 'Ink · Lines and paper grain from Little City');
  showStyle();
  showWeather();
  if (renderer) createPins();
  label(byId('prev'), tr('上一个世界', 'Previous world'));
  label(byId('next-world'), tr('下一个世界', 'Next world'));
  label(sound, tr('环境声 · 风雨、海浪和鸟鸣', 'Ambient sound · wind, rain, waves and birds'));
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
  weatherBar.inert = growing;
}

// The embedded page renders once in still mode. One clock here owns motion,
// scrubbing and the growth replay, including when the tab is hidden.
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, .1) : 0;
  last = now;
  time += dt;
  renderer.step(time, angle, dt);
  atmosphere();
  if (!growing && drawnAngle !== angle) positionPins();
  if (growing && time >= renderer.assembledAt + .46) {
    growing = false;
    updateView();
    positionPins();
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
  openWorld.href = address();
  if (!frameId) {
    renderer.view(angle);
    positionPins();
  }
}

function showVideo() {
  clearTimeout(loadTimer);
  renderer = null;
  growing = false;
  looks.hidden = pins.hidden = true;
  scene.replaceChildren();
  if (ambient?.on) ambient.weather(0, 0);
  viewer.className = 'viewer fallback';
  document.documentElement.classList.add('video-only');
  stage.setAttribute('aria-busy', 'false');
  turn.tabIndex = -1;
  grow.hidden = true;
  pause.hidden = false;
  openWorld.hidden = true;
  preview.src = 'media/' + worlds[current].key + '.mp4?v=070';
  translate();
  updateView();
  syncPlayback();
}

function loadScene(world) {
  clearTimeout(loadTimer);
  renderer = null;
  if (ambient?.on) ambient.weather(0, 0);
  angle = 0;
  time = frontTime;
  pointer = null;
  growing = false;
  viewer.className = 'viewer';
  document.documentElement.classList.remove('video-only');
  stage.setAttribute('aria-busy', 'true');
  turn.tabIndex = -1;
  grow.hidden = false;
  grow.disabled = true;
  pause.hidden = true;
  looks.hidden = openWorld.hidden = pins.hidden = true;
  pins.replaceChildren();
  preview.poster = 'media/' + world.key + '.jpg?v=070';
  if (preview.hasAttribute('src')) {
    preview.removeAttribute('src');
    preview.load();
  }
  updateView();
  translate();
  syncPlayback();

  if (deferDemo) return;
  use3D ??= supports3D();
  if (!use3D) return showVideo();
  const frame = document.createElement('iframe');
  frame.tabIndex = -1;
  frame.title = 'OpenWorld · ' + world.key;
  frame.src = address() + '&ui=0&lite=1&grow=1&still=1&t=' + frontTime;
  // The scene imports its props asynchronously, so load can precede __fcB.
  function ready() {
    if (!frame.isConnected) return;
    if (!frame.contentDocument) return showVideo();
    if (frame.contentWindow.sampleUnavailable) return showVideo();
    const api = frame.contentWindow.__fcB;
    if (!api?.ready) {
      setTimeout(ready, 60);
      return;
    }
    clearTimeout(loadTimer);
    if (!api.pin || !api.setPaper || !api.weather) return showVideo();
    renderer = api;
    frame.contentDocument.querySelector('canvas').addEventListener('webglcontextlost', () => {
      if (frame.isConnected) showVideo();
    }, {once: true});
    viewer.classList.add('live');
    stage.setAttribute('aria-busy', 'false');
    byId('status').textContent = '';
    turn.tabIndex = 0;
    grow.disabled = false;
    looks.hidden = openWorld.hidden = pause.hidden = false;
    createPins();
    showWeather();
    atmosphere();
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
  if (!deferDemo && current === index && !viewer.classList.contains('fallback')) return rotate(0);
  const initial = current < 0;
  current = (index + worlds.length) % worlds.length;
  const world = worlds[current];
  const [x, y] = world.pin;
  note.style.setProperty('--x', x + '%');
  note.style.setProperty('--y', y + '%');
  byId('current').textContent = String(current + 1).padStart(2, '0');
  worlds.forEach((_, i) => gallery.children[i].setAttribute('aria-pressed', i === current));
  const selected = gallery.children[current];
  if (gallery.scrollWidth > gallery.clientWidth) {
    gallery.scrollTo({
      left: selected.offsetLeft - gallery.offsetLeft - (gallery.clientWidth - selected.offsetWidth) / 2,
      behavior: initial || motion.matches ? 'instant' : 'smooth',
    });
  }
  // Visitors landing on #people can follow the new site before the demo loads.
  updateLink({replaceAddress: !initial});
  if (!initial) {
    deferDemo = false;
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
  if (world.key === 'skier') img.className = 'snowfield';
  img.src = 'media/' + world.key + '-thumb.jpg?v=070';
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

// A tap uses the same ray as the full scene. Any drag, scroll or pinch cancels it.
turn.onpointerdown = event => {
  if (!event.isPrimary) { dragging = true; return; }
  if (event.button !== 0 || !renderer) return;
  pointer = event.pointerId;
  lastX = startX = event.clientX;
  startY = event.clientY;
  dragging = false;
  turn.setPointerCapture(pointer);
};
turn.onpointermove = event => {
  if (event.pointerId !== pointer) return;
  if (!dragging && Math.hypot(event.clientX - startX, event.clientY - startY) < 5) return;
  dragging = true;
  rotate(angle - (event.clientX - lastX) * 240 / turn.clientWidth);
  lastX = event.clientX;
};
turn.onpointerup = event => {
  if (event.pointerId !== pointer) return;
  pointer = null;
  if (dragging || paused || growing || motion.matches || !renderer?.touch ||
      Math.hypot(event.clientX - startX, event.clientY - startY) >= 5) return;
  const rect = turn.getBoundingClientRect();
  renderer.touch((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
};
turn.onlostpointercapture = turn.onpointercancel = event => {
  if (event.pointerId === pointer) pointer = null;
};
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
  time = 0;
  const sky = renderer.weather;
  sky.choose(sky.target, sky.strength, true);
  positionPins();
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
  if (visible && deferDemo) {
    deferDemo = false;
    loadScene(worlds[current]);
  }
  syncPlayback();
}).observe(stage);

copy.onclick = () => copyText(copy, byId('prompt').querySelector('[data-' + language + ']'));
starter.onclick = () => copyText(starter, byId('starter-line'));
async function copyText(button, prompt) {
  clearTimeout(copyTimer);
  copyLabel();
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    button.querySelector('span').textContent = tr('已复制', 'Copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.querySelector('span').textContent = tr('已选中，请手动复制', 'Selected · copy manually');
  }
  copyTimer = setTimeout(copyLabel, 3000);
}

const ambient = window.OpenWorldAmbient?.create();
select(Math.max(0, worlds.findIndex(world => world.key === params.get('world'))));
// Resolve the anchor before the browser reports the initial, unscrolled hero as visible.
if (deferDemo) byId('people').scrollIntoView({ behavior: 'instant' });
if (ambient) {
  sound.hidden = false;
  ambient.onChange(on => sound.setAttribute('aria-pressed', on));
  sound.onclick = () => {
    ambient.toggle();
    if (renderer) atmosphere();
  };
  window.__ambient = ambient;
}

fetch('https://api.github.com/repos/chaos-xxl/openworld')
  .then(response => response.ok ? response.json() : null)
  .then(data => {
    const n = data?.stargazers_count;
    if (!(n >= 50)) return;
    const stars = byId('stars');
    stars.textContent = n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
    stars.hidden = false;
  }).catch(() => {});
