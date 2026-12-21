import { mountPortraits } from './portraits.js?v=people1';
import { people } from './people.js?v=people1';

const keys = Object.keys(people);
const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const gallery = Object.hasOwn(people, params.get('world')) ? params.get('world') : keys[0];
const cast = byId('cast'), build = byId('build'), shuffle = byId('shuffle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let language = params.get('lang') === 'en' || (!params.has('lang') && !navigator.language.startsWith('zh')) ? 'en' : 'zh';
let selected = gallery;
let remaining = keys.slice();
const number = n => String(n).padStart(2, '0');

function address(key) {
  const q = new URLSearchParams({ world: key, lang: language });
  if (['paper', 'soft'].includes(params.get('style'))) q.set('style', params.get('style'));
  if (['sun', 'cloud', 'rain', 'wind', 'snow'].includes(params.get('weather'))) {
    q.set('weather', params.get('weather'));
    const power = Number(params.get('strength'));
    if (power >= .16 && power < 1) q.set('strength', power);
  }
  return q;
}

// 换人只切换这张明信片。确认后才进 3D 页面，浏览器返回时仍能找到同一位。
function display(key, turn = false) {
  selected = key;
  remaining = remaining.filter(k => k !== key);
  const en = language === 'en';
  const [name, job, place, story] = people[key][language];
  document.documentElement.lang = en ? 'en' : 'zh-CN';
  document.title = en ? 'OpenWorld · Whose island today?' : '方寸 · 今天，去谁的岛？';
  byId('no').textContent = number(keys.indexOf(key) + 1);
  byId('picture').querySelector('use').setAttribute('href', '#scene-' + key);
  byId('place').textContent = place;
  byId('name').textContent = name;
  byId('role').textContent = job;
  byId('story').textContent = story;
  byId('home').href = '../?' + address(key);
  byId('home').title = en ? 'Back to the gallery' : '返回画廊';
  cast.setAttribute('aria-label', en ? 'Choose an islander' : '选择岛主');
  for (const button of cast.children) {
    const candidate = button.dataset.key;
    const [person, role] = people[candidate][language];
    button.setAttribute('aria-pressed', String(candidate === key));
    button.setAttribute('aria-label', person + ' · ' + role);
    button.querySelector('span').textContent = person;
    button.title = role;
  }
  const dest = address(key);
  dest.set('from', 'first');
  if (!motion.matches) dest.set('grow', '1');
  build.href = key + '.html?' + dest;
  build.querySelector('span').textContent = en ? 'Build this island' : '生成' + name + '的岛';
  if (turn && !motion.matches) {
    document.querySelector('figure').animate?.([{ opacity: .5, transform: 'rotate(2deg) translateY(5px)' }, {}], {duration: 230, easing: 'ease-out'});
  }
  // 本地文件的浏览器有时禁止修改查询串，随身版仍可选人和生成。
  const query = '?' + address(key);
  if (location.search !== query) {
    try { history.replaceState(null, '', query); } catch {}
  }
}

// 一轮看完再重新抽，下一位总和眼前的不同。随机只用于选人，不参与岛屿的生成。
function draw() {
  if (!remaining.length) remaining = keys.slice();
  const choices = remaining.filter(key => key !== selected);
  const word = crypto.getRandomValues(new Uint32Array(1))[0];
  display(choices[Math.floor(word * choices.length / 4294967296)], true);
}

mountPortraits();
byId('total').textContent = ' / ' + number(keys.length);
for (const key of keys) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.key = key;
  button.innerHTML = `<svg viewBox="103 28 214 214" aria-hidden="true"><use href="#scene-${key}"/></svg><span></span>`;
  button.onclick = () => { if (key !== selected) display(key, true); };
  cast.append(button);
}
cast.onkeydown = event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const delta = event.key === 'ArrowLeft' ? -1 : 1;
  const index = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length - 1 :
    (keys.indexOf(selected) + delta + keys.length) % keys.length;
  cast.children[index].focus();
  display(keys[index], true);
};
byId('lang').onclick = () => {
  language = language === 'zh' ? 'en' : 'zh';
  display(selected);
};
shuffle.onclick = draw;
motion.addEventListener('change', () => display(selected));
if (params.get('draw') === '1') draw();
else display(selected);
byId('deck').hidden = false;
byId('backup').remove();
