// 天气只在当前页面里生效。它不改动小岛、事情或配对文件。
import { icon } from './icons.js';
import { weathers } from './forecast.js';

export function skyUI({ sky, still, tr, el, button, redraw }) {
  const { state } = sky;
  const names = tr(['晴天', '多云', '下雨', '起风', '飘雪'], ['Sun', 'Cloud', 'Rain', 'Wind', 'Snow']);
  const labels = tr(['', '云量', '雨量', '风力', '雪量'], ['', 'Cloud cover', 'Rainfall', 'Wind speed', 'Snowfall']);
  const title = tr('换天气', 'Change weather');
  const less = matchMedia('(prefers-reduced-motion: reduce)');
  const row = el('div', 'fc-sky fc-float');
  const panel = el('div', 'fc-forecast fc-float');
  panel.id = 'fc-forecast'; panel.hidden = true;
  panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', title);
  const menu = button(title, '', () => open(panel.hidden), false, 'fc-weather');
  menu.setAttribute('aria-controls', panel.id); menu.setAttribute('aria-expanded', 'false');
  const quick = button('', '', () => {
    if (state.target === 'sun') choose('rain');
    else gust();
  }, false, 'fc-quick');
  const modes = el('div', 'fc-skies');
  const buttons = weathers.map((key, i) => {
    const b = button(names[i], key, () => choose(key), true);
    b.dataset.mode = key;
    b.setAttribute('aria-keyshortcuts', String(i + 1));
    modes.append(b);
    return b;
  });
  const amount = el('label', 'fc-strength');
  const label = el('span'), slider = el('input'), level = el('span');
  slider.type = 'range'; slider.min = 16; slider.max = 100;
  slider.oninput = () => choose(state.target, +slider.value / 100);
  amount.append(label, slider, level);

  const gustText = tr('吹阵风', 'Send a gust');
  const breeze = button(gustText, 'wind', gust, true);
  breeze.setAttribute('aria-keyshortcuts', 'G');
  const compare = button(tr('按住看晴天', 'Hold for sun'), 'sun', null, true, 'fc-compare');
  const actions = el('div', 'fc-spells');
  actions.append(breeze, compare); panel.append(modes, amount, actions);
  row.append(menu, quick, panel);
  let held = false, explicit = new URLSearchParams(location.search).has('weather');

  function hold(on) {
    if (on === held) return;
    held = on;
    compare.setAttribute('aria-pressed', on);
    state.compare(on);
    document.body.dataset.weather = held ? 'sun' : state.target;
    redraw(true);
  }
  compare.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    compare.setPointerCapture(e.pointerId);
    hold(true);
  };
  compare.onpointerup = compare.onpointercancel = compare.onlostpointercapture = compare.onblur = () => hold(false);
  compare.onkeydown = compare.onkeyup = e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); hold(e.type === 'keydown'); }
  };
  compare.oncontextmenu = e => e.preventDefault();
  addEventListener('blur', () => hold(false));

  function open(on) {
    if (!on) hold(false);
    panel.hidden = !on;
    menu.setAttribute('aria-expanded', on);
  }
  function close() {
    if (panel.hidden) return false;
    open(false); return true;
  }
  addEventListener('pointerdown', e => { if (!row.contains(e.target)) close(); }, true);
  addEventListener('focusin', e => { if (!row.contains(e.target)) close(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) {
      close(); menu.focus(); e.stopPropagation(); return;
    }
    if (menu.disabled || held || e.repeat || e.ctrlKey || e.altKey || e.metaKey ||
        e.target.closest?.('input,textarea,select,[contenteditable]') || document.body.classList.contains('immersed')) return;
    if (e.key === 'g' || e.key === 'G') gust();
    else if (/^[1-5]$/.test(e.key)) choose(weathers[+e.key - 1]);
  }, true);

  function gust() {
    state.gust(still);
    redraw(true);
  }
  sky.onGust = on => row.classList.toggle('blowing', on);
  function show() {
    const i = weathers.indexOf(state.target);
    document.body.dataset.weather = state.target;
    menu.replaceChildren(icon(state.target), el('span', '', names[i]), icon('down'));
    menu.setAttribute('aria-label', title + ' · ' + names[i]);
    const cue = i ? gustText : tr('下场雨', 'Make it rain');
    quick.title = cue; quick.setAttribute('aria-label', cue);
    quick.replaceChildren(icon(i ? 'wind' : 'rain'), el('span', '', cue));
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    amount.hidden = compare.hidden = !i;
    slider.setAttribute('aria-label', labels[i]);
    label.textContent = labels[i];
    power();
  }
  function power() {
    slider.value = Math.round(state.strength * 100);
    level.textContent = slider.value + '%';
    slider.setAttribute('aria-valuetext', level.textContent);
    document.body.style.setProperty('--amount', level.textContent);
  }
  function choose(key, strength) {
    const same = state.target === key;
    explicit = true;
    hold(false);
    state.choose(key, strength ?? (same ? state.strength : 1), still || less.matches || strength !== undefined);
    if (same) power(); else show();
    redraw(true);
  }
  show();
  return {
    row, close, choose,
    enabled(on) { menu.disabled = quick.disabled = !on; if (!on) close(); },
    carry(params) {
      if (!explicit) return;
      params.set('weather', state.target);
      if (state.strength < 1) params.set('strength', state.strength);
    },
  };
}
