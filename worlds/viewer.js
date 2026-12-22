// Deny arbitrary paths. Only the eight fictional records bundled with this site can be selected.
// openworld.js is built from fangcun/user/b/main.js on the main branch.
const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const loading = document.getElementById('loading');
const home = loading.querySelector('a');
const embedded = params.get('ui') === '0';
const fromPeople = !embedded && ['people', 'first'].includes(params.get('from'));
const project = document.getElementById('project');
// The homepage already has its own GitHub button above the embedded scene.
if (embedded && window.self !== window.top) project.remove();
const names = {
  diver: ['谭溪', 'Tan Xi'],
  ranger: ['阿栎', 'A Li'],
  skier: ['隋峰', 'Sui Feng'],
  cafe: ['郑屿', 'Zheng Yu'],
  gardener: ['何玉兰', 'He Yulan'],
  runner: ['俞晓雯', 'Yu Xiaowen'],
  illustrator: ['莫芷晴', 'Mo Zhiqing'],
  newmom: ['罗佳宁', 'Luo Jianing'],
};
let key = document.documentElement.dataset.world;
document.documentElement.lang = en ? 'en' : 'zh-CN';
if (embedded) loading.style.visibility = 'hidden';
if (fromPeople) {
  loading.setAttribute('role', 'status');
  home.href = '../?world=' + key + '&lang=' + (en ? 'en' : 'zh') + '#people';
  home.textContent = en ? 'Entering the island…' : '正在上岛…';
}

// Carry the guest’s choices back to the gallery. Never copy unrelated query data.
let weather = params.get('weather'), power = params.get('strength');
function back(ink, soft = false) {
  const q = new URLSearchParams({ world: key, lang: en ? 'en' : 'zh', v: 'islanders1' });
  if (ink) q.set('style', 'paper');
  else if (fromPeople && soft) q.set('style', 'soft');
  if (['sun', 'cloud', 'rain', 'wind', 'snow'].includes(weather)) {
    q.set('weather', weather);
    if (+power >= .16 && +power < 1) q.set('strength', power);
  }
  home.href = '../?' + q + (fromPeople ? '#people' : '');
}
async function json(file) {
  const res = await fetch(file);
  if (!res.ok) throw Error('Sample unavailable');
  return res.json();
}
try {
  const [worlds, words] = await Promise.all([
    json('examples.json?v=070'), en && !embedded ? json('en.json?v=070') : null,
  ]);
  const id = params.get('world');
  if (id && Object.hasOwn(worlds, id)) key = id;
  const data = worlds[key];
  if (!data || data.example !== key) throw Error('Unknown sample');
  back(params.get('style') === 'paper', params.get('style') === 'soft');
  if (fromPeople) {
    const name = names[key][en ? 1 : 0];
    document.title = en ? name + '’s island' : name + '的岛';
    home.textContent = en ? 'Entering ' + document.title + '…' : '正在走进' + document.title + '…';
  }
  if (embedded) {
    delete data.stories;
    delete data.past;
  } else if (words) {
    // Only translate the fictional notes, including clues and memories beneath the island.
    function translate(node) {
      for (const [k, text] of Object.entries(node)) {
        if (text && typeof text === 'object') translate(text);
        else if (typeof text === 'string' && Object.hasOwn(words, text)) node[k] = words[text];
      }
    }
    translate(data.stories);
    translate(data.past);
  }
  const sample = document.getElementById('fangcun-data');
  sample.dataset.example = key;
  sample.textContent = JSON.stringify(data);
  await import('./openworld.js?v=first1');
  const brand = document.querySelector('.fc-brand');
  if (brand) {
    if (fromPeople) {
      const avatar = new Image();
      avatar.className = 'host';
      avatar.alt = '';
      avatar.src = '../media/portrait-' + key + '.webp';
      brand.querySelector('.fc-samples')?.remove();
      brand.querySelector('.fc-logo').replaceWith(avatar);
      brand.querySelector('strong').textContent = document.title;
      home.textContent = en ? 'Islanders' : '全部岛主';
      home.title = en ? 'Back to all islanders' : '回到首页看全部岛主';
    } else {
      home.title = en ? 'Back to the gallery' : '返回八个世界';
      home.replaceChildren(brand.querySelector('.fc-logo'), brand.querySelector('strong'));
    }
    home.setAttribute('aria-label', home.title);
    brand.prepend(home);
    document.querySelector('.fc-top').append(project);
    const refresh = () => back(document.body.classList.contains('fc-paper'), document.body.classList.contains('fc-soft'));
    document.querySelector('.fc-modes')?.addEventListener('click', refresh);
    function remember() {
      weather = document.body.dataset.weather;
      power = Number(document.querySelector('.fc-strength input')?.value) / 100;
      refresh();
    }
    document.querySelector('.fc-sky')?.addEventListener('click', event => {
      if (event.target.closest('[data-mode], .fc-quick')) remember();
    });
    document.querySelector('.fc-strength input')?.addEventListener('input', remember);
    document.addEventListener('keydown', event => {
      if (/^[1-5]$/.test(event.key) && !event.ctrlKey && !event.metaKey &&
          !event.altKey && !event.target.closest?.('input,select,textarea')) remember();
    });
  }
  loading.remove();
} catch {
  window.sampleUnavailable = true;
  const image = new Image();
  image.alt = '';
  image.src = '../media/' + key + '.jpg?v=070';
  home.textContent = fromPeople ? (en ? '← All islanders' : '← 全部岛主') :
    (en ? 'Watch the video preview →' : '返回画廊看视频预览 →');
  if (fromPeople) {
    back(params.get('style') === 'paper', params.get('style') === 'soft');
    const note = document.createElement('span');
    note.textContent = en ? '3D unavailable · Still preview' : '暂时无法打开 3D，先看预览图';
    loading.prepend(note);
  }
  document.querySelector('canvas')?.remove();
  loading.prepend(image);
}
