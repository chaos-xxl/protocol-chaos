// Deny arbitrary paths. Only the eight fictional records bundled with this site can be selected.
// openworld.js is the unmodified dist/fangcun.js from protocol-chaos-fangcun@0.6.0.
const params = new URLSearchParams(location.search);
const en = params.get('lang') === 'en';
const loading = document.getElementById('loading');
const home = loading.querySelector('a');
const embedded = params.get('ui') === '0';
let key = document.documentElement.dataset.world;
document.documentElement.lang = en ? 'en' : 'zh-CN';
if (embedded) loading.style.visibility = 'hidden';

function back(ink) {
  home.href = '../?world=' + key + '&lang=' + (en ? 'en' : 'zh') + (ink ? '&style=paper' : '');
}
async function json(file) {
  const res = await fetch(file);
  if (!res.ok) throw Error('Sample unavailable');
  return res.json();
}
try {
  const [worlds, words] = await Promise.all([
    json('examples.json?v=060'), en && !embedded ? json('en.json?v=060') : null,
  ]);
  const id = params.get('world');
  if (id && Object.hasOwn(worlds, id)) key = id;
  const data = worlds[key];
  if (!data || data.example !== key) throw Error('Unknown sample');
  back(params.get('style') === 'paper');
  if (embedded) delete data.stories;
  if (words) {
    for (const entry of Object.values(data.stories)) {
      if (entry.label) entry.label = words[entry.label] || entry.label;
      for (const row of entry.records) {
        row.title = words[row.title] || row.title;
        if (row.summary) row.summary = words[row.summary] || row.summary;
      }
    }
  }
  const sample = document.getElementById('fangcun-data');
  sample.dataset.example = key;
  sample.textContent = JSON.stringify(data);
  await import('./openworld.js?v=060');
  const brand = document.querySelector('.fc-brand');
  if (brand) {
    home.title = en ? 'Back to the gallery' : '返回八个世界';
    home.setAttribute('aria-label', home.title);
    home.replaceChildren(brand.querySelector('.fc-logo'), brand.querySelector('strong'));
    brand.prepend(home);
    document.querySelector('.fc-modes')?.addEventListener('click', () => back(document.body.classList.contains('fc-paper')));
  }
  loading.remove();
} catch {
  window.sampleUnavailable = true;
  const image = new Image();
  image.alt = '';
  image.src = '../media/' + key + '.jpg?v=060';
  home.textContent = en ? 'Watch the video preview →' : '返回画廊看视频预览 →';
  document.querySelector('canvas')?.remove();
  loading.prepend(image);
}
