// Deny arbitrary paths. Only the eight fictional records bundled with this site can be selected.
// openworld.js is built from fangcun/user/b/main.js on the main branch.
const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const loading = document.getElementById('loading');
const home = loading.querySelector('a');
const embedded = params.get('ui') === '0';
const fromFirst = !embedded && params.get('from') === 'first';
let key = document.documentElement.dataset.world;
document.documentElement.lang = en ? 'en' : 'zh-CN';
if (embedded) loading.style.visibility = 'hidden';
if (fromFirst) {
  loading.setAttribute('role', 'status');
  home.href = 'first.html?world=' + key + '&lang=' + (en ? 'en' : 'zh');
  home.textContent = en ? 'Building the island…' : '正在搭起小岛…';
}

// Carry the guest’s choices back to the gallery. Never copy unrelated query data.
let weather = params.get('weather'), power = params.get('strength');
function back(ink, soft = false) {
  const q = new URLSearchParams({ world: key, lang: en ? 'en' : 'zh', v: 'people1' });
  if (ink) q.set('style', 'paper');
  else if (fromFirst && soft) q.set('style', 'soft');
  if (['sun', 'cloud', 'rain', 'wind', 'snow'].includes(weather)) {
    q.set('weather', weather);
    if (+power >= .16 && +power < 1) q.set('strength', power);
  }
  home.href = (fromFirst ? 'first.html?' : '../?') + q;
}
async function json(file) {
  const res = await fetch(file);
  if (!res.ok) throw Error('Sample unavailable');
  return res.json();
}
try {
  const [worlds, words, cards] = await Promise.all([
    json('examples.json?v=070'), en && !embedded ? json('en.json?v=070') : null,
    fromFirst ? import('./people.js?v=people1') : null,
  ]);
  const id = params.get('world');
  if (id && Object.hasOwn(worlds, id)) key = id;
  const data = worlds[key];
  if (!data || data.example !== key) throw Error('Unknown sample');
  back(params.get('style') === 'paper', params.get('style') === 'soft');
  if (fromFirst) {
    const name = cards.people[key][en ? 'en' : 'zh'][0];
    document.title = en ? name + '’s island' : name + '的岛';
    home.textContent = en ? 'Building ' + document.title + '…' : '正在生成' + document.title + '…';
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
    if (fromFirst) {
      // 生成后保留人物身份。回到明信片时，仍是刚才的岛主，画风和天气也跟着走。
      brand.querySelector('.fc-samples')?.remove();
      brand.querySelector('.fc-logo').remove();
      brand.querySelector('strong').textContent = document.title;
      home.textContent = en ? 'Switch' : '换人';
      home.title = en ? 'Switch islander' : '换人，回到岛主明信片';
    } else {
      home.title = en ? 'Back to the gallery' : '返回八个世界';
      home.replaceChildren(brand.querySelector('.fc-logo'), brand.querySelector('strong'));
    }
    home.setAttribute('aria-label', home.title);
    brand.prepend(home);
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
  home.textContent = fromFirst ? (en ? '← Switch islander' : '← 换位岛主') :
    (en ? 'Watch the video preview →' : '返回画廊看视频预览 →');
  if (fromFirst) {
    back(params.get('style') === 'paper', params.get('style') === 'soft');
    const note = document.createElement('span');
    note.textContent = en ? '3D unavailable · Still preview' : '暂时无法打开 3D，先看预览图';
    loading.prepend(note);
  }
  document.querySelector('canvas')?.remove();
  loading.prepend(image);
}
