// A fictional replay of examples/reschedule.mjs. This page makes no assistant or storage calls.
const root = document.documentElement;
const byId = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const t = (en, zh) => root.lang === 'zh-CN' ? zh : en;
const format = n => n.toLocaleString('en-US');

const original = [
  ['Let’s take a beach photo of my parents on Saturday. Bring Dad’s old camera.',
    '周六去海边给爸妈拍张合影，记得带上爸爸的老相机。'],
  ['Rain on Saturday. Move it to Sunday.', '周六要下雨，改到周日。'],
];

let scene = 0;
let activePin = null;
const source = byId('source');
const pins = all('[data-source]');
const steps = all('[data-step]');
const page = byId('page-day');

function showSource(pin) {
  activePin = pin;
  for (const button of pins) button.setAttribute('aria-expanded', String(button === pin));
  source.hidden = !pin;
  if (!pin) return;
  source.dataset.focus = pin.dataset.source;
  const camera = pin.dataset.source === 'camera';
  const index = camera || scene === 0 ? 0 : 1;
  const [translation, words] = original[index];

  source.querySelector('.original').textContent = words;
  source.querySelector('.translation').textContent = translation;
  source.querySelector('.source-label').textContent = index
    ? t('02 / Claude Code', '02 / 你对 Claude Code 说')
    : t('01 / Codex', '01 / 你对 Codex 说');
  source.querySelector('.source-note').textContent = camera
    ? t('The camera is stored separately from the date.', '带相机这条要求和拍摄日期分开保存。')
    : index
      ? t('Only the plan changed, from Saturday to Sunday.', '只改了计划里的日期，周六变成周日。')
      : t('The first message sets the date to Saturday.', '最初约的是周六。');
}

function showScene(next) {
  const changed = Boolean(scene) !== Boolean(next);
  scene = next;
  byId('run-shortcut').hidden = scene === 2;
  byId('replay').hidden = scene !== 2;
  for (const button of steps) button.setAttribute('aria-pressed', String(+button.dataset.step === scene));
  for (const part of all('[data-scene]')) part.hidden = +part.dataset.scene !== scene;
  for (const action of all('[data-action]')) action.hidden = +action.dataset.action !== scene;
  page.querySelector('[data-en]').textContent = scene ? 'SUN' : 'SAT';
  page.querySelector('[data-zh]').textContent = scene ? '周日' : '周六';
  if (changed) {
    const stack = byId('stack');
    stack.classList.remove('flip');
    requestAnimationFrame(() => requestAnimationFrame(() => stack.classList.add('flip')));
  }
  showSource(null);
}

// The overview and the example share one illustration. A direct #demo link
// opens the fictional handoff, while the root introduces the project first.
const demo = byId('walkthrough');
const intro = byId('overview');
function setDemo(open, focus = true) {
  intro.hidden = open;
  demo.hidden = !open;
  byId('demo').classList.toggle('playing', open);
  showScene(0);
  if (focus) {
    (open ? byId('demo-title') : byId('start')).focus({ preventScroll: true });
    byId('demo').scrollIntoView({ block: 'start' });
  }
}
function startDemo(event) {
  event.preventDefault();
  setDemo(true);
}
byId('start').addEventListener('click', startDemo);
byId('skip-demo').addEventListener('click', startDemo);
byId('exit-demo').addEventListener('click', () => {
  setDemo(false);
  if (location.hash === '#demo' && ['http:', 'https:'].includes(location.protocol)) {
    history.replaceState(null, '', location.pathname + location.search);
    languageLink();
  }
});
for (const brand of all('.brand')) brand.addEventListener('click', () => setDemo(false, false));
for (const button of steps) button.addEventListener('click', () => showScene(+button.dataset.step));
byId('advance').addEventListener('click', () => {
  if (scene < 2) return showScene(scene + 1);
  const compare = byId('compare');
  compare.open = true;
  compare.querySelector('summary').focus({ preventScroll: true });
  compare.scrollIntoView({ block: 'center' });
});
byId('replay').addEventListener('click', () => {
  showScene(0);
  byId('advance').focus({ preventScroll: true });
});
for (const pin of pins) pin.addEventListener('click', () => showSource(activePin === pin ? null : pin));
function closeSource() {
  const pin = activePin;
  showSource(null);
  pin?.focus({ preventScroll: true });
}
byId('close-source').addEventListener('click', closeSource);
const menuButton = byId('toggle-menu');
const nav = menuButton.closest('nav');
function toggleMenu(open) {
  nav.classList.toggle('expanded', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => {
  const open = !nav.classList.contains('expanded');
  toggleMenu(open);
  if (open) byId('menu').querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (activePin) closeSource();
  if (nav.classList.contains('expanded')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('#toggle-menu')) toggleMenu(false);
  if (activePin && !event.target.closest('#source, [data-source], #language')) showSource(null);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target)) toggleMenu(false);
});

let mode = 'run';
const copyButton = byId('copy');
const copyLabel = copyButton.querySelector('span');
let resetLabel;
function resetCopy() {
  clearTimeout(resetLabel);
  copyLabel.textContent = t('Copy', '复制命令');
}
function chooseMode(value) {
  mode = value;
  resetCopy();
  for (const pane of all('[data-pane]')) pane.hidden = pane.dataset.pane !== mode;
  for (const button of all('[data-mode]')) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
}
for (const button of all('[data-mode]')) button.addEventListener('click', () => chooseMode(button.dataset.mode));
copyButton.addEventListener('click', async () => {
  const commands = document.querySelector('pre:not([hidden]) code');
  const copiedMode = mode;
  try {
    await navigator.clipboard.writeText(commands.textContent);
    if (mode !== copiedMode) return;
    copyLabel.textContent = t('Copied', '已复制');
  } catch {
    if (mode !== copiedMode) return;
    const range = document.createRange();
    range.selectNodeContents(commands);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyLabel.textContent = t('Copy the selection', '已选中，请手动复制');
  }
  clearTimeout(resetLabel);
  resetLabel = setTimeout(resetCopy, 3200);
});

// Per-list code point counts come from examples/prime-budget.mjs (the eight public stores).
const budget = byId('budget');
const titles = byId('titles');
const samples = byId('samples');
const rows = all('[data-sample]');
const presets = all('[data-budget]');
function measure() {
  const limit = budget.valueAsNumber;
  let fits = 0;
  let largest = 0;
  samples.style.setProperty('--threshold', limit / Number(budget.max) * 100 + '%');
  samples.classList.toggle('titles-only', titles.checked);
  for (const row of rows) {
    const value = Number(titles.checked ? row.dataset.title : row.dataset.total);
    largest = Math.max(largest, value);
    const over = value - limit;
    if (over <= 0) fits++;
    row.classList.toggle('over', over > 0);
    row.querySelector('.amount').textContent = format(value);
    row.querySelector('.delta').textContent = over > 0
      ? t('+' + format(over), '差 ' + format(over)) : t('Fits', '装得下');
  }
  for (const button of presets) button.setAttribute('aria-pressed', String(+button.dataset.budget === limit));
  byId('longest').textContent = t(
    'The longest list takes ' + format(largest) + ' code points.',
    '最长的一份需要 ' + format(largest) + ' 个码点。'
  );
  byId('limit').textContent = format(limit);
  byId('fits').textContent = fits;
  budget.setAttribute('aria-valuetext', t(format(limit) + ' code points', format(limit) + ' 个码点'));
}
budget.addEventListener('input', measure);
titles.addEventListener('change', measure);
for (const button of presets) button.addEventListener('click', () => {
  budget.value = button.dataset.budget;
  measure();
});

const language = byId('language');
function query(lang) {
  const params = new URLSearchParams();
  const world = new URLSearchParams(location.search).get('world');
  if (['diver', 'cafe'].includes(world)) params.set('world', world);
  params.set('lang', lang);
  return '?' + params + location.hash;
}
function languageLink() {
  language.href = query(t('zh', 'en'));
}
language.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  root.lang = t('zh-CN', 'en');
  document.title = t('Protocol Chaos · Open memory for AI assistants', 'Protocol Chaos · 给 AI 助手的开放记忆协议');
  // Local previews may run in an iframe or as a file without a writable URL.
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    history.replaceState(null, '', query(t('en', 'zh')));
  }
  languageLink();
  showSource(activePin);
  resetCopy();
  measure();
});
window.addEventListener('hashchange', () => {
  if (location.hash === '#demo') setDemo(true, false);
  if (location.hash === '#top') setDemo(false, false);
  languageLink();
});
languageLink();
setDemo(location.hash === '#demo', false);
chooseMode('run');
measure();
root.classList.remove('nojs');
