// Deny arbitrary paths. Only the eight fictional records bundled with this site can be selected.
// openworld.js is the unmodified dist/fangcun.js from protocol-chaos-fangcun@0.7.0.
const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const loading = document.getElementById('loading');
const home = loading.querySelector('a');
const embedded = params.get('ui') === '0';
let key = document.documentElement.dataset.world;
document.documentElement.lang = en ? 'en' : 'zh-CN';
if (embedded) loading.style.visibility = 'hidden';

// Carry the guest’s choices back to the gallery. Never copy unrelated query data.
let weather = params.get('weather'), power = params.get('strength');
function back(ink) {
  const q = new URLSearchParams({ world: key, lang: en ? 'en' : 'zh', v: '070' });
  if (ink) q.set('style', 'paper');
  if (['sun', 'cloud', 'rain', 'wind', 'snow'].includes(weather)) {
    q.set('weather', weather);
    if (+power >= .16 && +power < 1) q.set('strength', power);
  }
  home.href = '../?' + q;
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
  back(params.get('style') === 'paper');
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
  await import('./openworld.js?v=070');
  const brand = document.querySelector('.fc-brand');
  if (brand) {
    home.title = en ? 'Back to the gallery' : '返回八个世界';
    home.setAttribute('aria-label', home.title);
    home.replaceChildren(brand.querySelector('.fc-logo'), brand.querySelector('strong'));
    brand.prepend(home);
    const refresh = () => back(document.body.classList.contains('fc-paper'));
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
  home.textContent = en ? 'Watch the video preview →' : '返回画廊看视频预览 →';
  document.querySelector('canvas')?.remove();
  loading.prepend(image);
}
