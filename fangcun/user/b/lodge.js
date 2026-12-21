import { embeddedData } from '../web/load.js';
import { packIsland } from '../core/island.js';
import { placesFor, slotKey } from '../core/first.js';
import { lodgeStyle } from './lodgeStyle.js';

// 桌角文件只选取可见物件。起步岛编辑过记录或位置后不再使用旧的配对码。
export function exportData(ui, look) {
  const data = embeddedData(), world = data.world;
  const notes = ui.files();
  if (world.first && notes) {
    const { keys, linked } = notes, { spots, theme } = world.first;
    if (!linked || spots.length !== keys.size || !spots.every(s => keys.has(s.key))) delete data.pair;
    world.first.spots = placesFor(theme).filter(k => keys.has(slotKey(k))).map(kind => ({ kind }));
  }
  // 私人版也只带画法到桌角，不把内嵌记录交给桌面导出。
  const rooms = data.coverage?.rooms ?? data.rooms;
  return packIsland(world, { items: data.items, stock: data.stock, pair: data.pair, rooms, look });
}

function menu(ui, native, pop, phone, pack) {
  const { tr, button } = ui;
  const box = document.createElement('section');
  box.id = 'fc-desk-menu'; box.hidden = true; box.className = 'fc-float';
  const label = phone ? tr('我的岛', 'My island') : tr('桌角', 'Desktop');
  const toggle = button(label, 'desk', () => show(box.hidden), true, 'fc-desk');
  toggle.setAttribute('aria-controls', box.id); toggle.setAttribute('aria-expanded', 'false');
  box.setAttribute('aria-label', label);
  ui.switches.append(toggle); document.body.append(box);
  function show(on) {
    box.hidden = !on; toggle.setAttribute('aria-expanded', on);
    if (on) box.querySelector('button')?.focus({ preventScroll: true });
  }
  function add(title, symbol, action, name) {
    box.append(button(title, symbol, () => { show(false); toggle.focus(); action(); }, true, name));
  }
  if (native) {
    if (phone) {
      add(tr('放到手机桌面', 'Add to home screen'), 'desk', () => native.send('widget'), 'fc-widget');
      toggle.classList.add('fc-my-island');
    } else add(tr('收回桌角', 'Return to desktop'), 'desk', () => native.send('fold'), 'fc-fold');
    add(tr('打开小岛文件', 'Open an island file'), 'file', () => native.send('choose'), 'fc-open-island');
    if (phone) {
      add(tr('去海湾', 'Visit the bay'), 'sun', () => native.receive('bay'), 'fc-bay');
      add(tr('去林谷', 'Visit the valley'), 'wind', () => native.receive('forest'), 'fc-valley');
    } else add(tr('下次还看这座岛', 'Remember this view'), 'star', () => native.receive('pin'), 'fc-remember');
  } else if (pop) add(tr('浮在桌面', 'Open floating view'), 'desk', pop, 'fc-float-island');
  add(tr('另存桌角文件', 'Save an .island file'), 'save', async () => {
    try {
      const text = await pack();
      if (native) return native.send('export', text);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }));
      a.download = 'fangcun.island'; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch { ui.notify(tr('无法导出，请检查风景和物件。', 'Check the scenery and objects before exporting.')); }
  }, 'fc-export-island');
  if (phone) add(tr('清除桌面风景', 'Clear widget scenery'), 'back', () => native.send('forget'), 'fc-forget');
  const tip = document.createElement('p');
  tip.textContent = phone
    ? tr('组件只显示风景和物件。点岛回来，点天气换景。想留住文字，请另存小清单。', 'Tap your island to return or a weather icon to change the scene. Save your notes separately.')
    : tr('桌角文件只带风景和物件。想带走文字，请单独保管本机记录或小清单。', 'The .island file carries scenery and objects only. Keep your local notes separately.');
  box.append(tip);
  document.addEventListener('pointerdown', e => {
    if (!box.hidden && !toggle.contains(e.target) && !box.contains(e.target)) show(false);
  }, true);
  document.addEventListener('focusin', e => {
    if (!box.hidden && !toggle.contains(e.target) && !box.contains(e.target)) show(false);
  });
  addEventListener('keydown', e => {
    if (!box.hidden && e.key === 'Escape') {
      e.stopImmediatePropagation(); show(false); toggle.focus();
    }
  }, true);
  return () => {
    if (box.hidden) return false;
    show(false); toggle.focus({ preventScroll: true }); return true;
  };
}

// 浏览器的画中画和系统小窗共用一个渲染器与时钟。没有第二张岛、后台轮询或定时刷新。
// 宿主只安排何时绘制。鱼、树、天气和触碰仍只用 life 收到的连续时间。
export function lodge({ canvas, ui, native, sky, still, paint, time, compact, resize, touch, paper, soft }) {
  const pack = () => exportData(ui, paper() ? 'paper' : soft() ? 'soft' : 'clay');
  const { tr } = ui;
  const phone = !!native?.phone;
  const base = canvas.parentNode, next = canvas.nextSibling;
  const label = canvas.getAttribute('aria-label');
  const style = document.createElement('style'); style.textContent = lodgeStyle; document.head.append(style);
  const deck = document.createElement('div'), nav = document.createElement('nav');
  deck.id = 'raft'; deck.append(nav); nav.setAttribute('aria-label', tr('小岛选项', 'Island controls'));
  let small = false, host = window, pip = null, hidden = false;
  let slot = 0, last = 0, until = 0, frames = 0, intro;
  const motion = matchMedia('(prefers-reduced-motion:reduce)');
  // 短暂活动后小窗留在最后一帧。隐藏和休息都取消回调，重新唤起时跳过离开的时长。
  function loop() {
    slot = 0;
    const now = performance.now();
    if (hidden || host.document.hidden || still || (small && now >= until)) { last = 0; return; }
    if (!small || !last || now - last >= 1000 / 12 - 1) {
      const dt = last ? Math.min(.16, (now - last) / 1000) : 0;
      last = now; time += dt;
      paint(time, Math.min(small ? .1 : .05, dt)); frames++;
    }
    slot = host.requestAnimationFrame(loop);
  }
  function halt() {
    if (slot) host.cancelAnimationFrame(slot);
    slot = last = 0;
  }
  function wake(ms = 5200) {
    if (hidden) return;
    if (still || (small && motion.matches)) { halt(); paint(time, 0); frames++; return; }
    if (host.document.hidden) return;
    until = Math.max(until, performance.now() + ms);
    if (!slot) slot = host.requestAnimationFrame(loop);
  }
  function size() {
    if (!small) return;
    resize(Math.max(60, canvas.clientWidth), Math.max(60, canvas.clientHeight));
    wake(1600);
  }
  function setSmall(on, dest = window) {
    if (small === on && host === dest) { size(); wake(); return; }
    closeMenu(); halt(); small = on; host = dest; until = 0;
    if (on) {
      compact(true);
      const doc = host.document;
      if (host !== window) {
        doc.documentElement.classList.add('pip');
        doc.head.append(style.cloneNode(true));
        document.body.classList.add('away'); stay.hidden = false;
      } else document.documentElement.classList.add('harbor');
      deck.classList.toggle('pop', host !== window);
      doc.body.append(deck); deck.prepend(canvas); size();
      deck.classList.add('enter'); clearTimeout(intro); intro = setTimeout(() => deck.classList.remove('enter'), 4200);
      syncRain();
      canvas.setAttribute('aria-label', tr('点水面或树梢，双击展开小岛。', 'Tap water or leaves. Double-click to expand.'));
    } else {
      document.documentElement.classList.remove('harbor'); document.body.classList.remove('away');
      stay.hidden = true; base.insertBefore(canvas, next?.parentNode === base ? next : null);
      deck.remove(); compact(false); canvas.setAttribute('aria-label', label);
    }
    paint(time, 0); frames++; wake();
  }
  function expand() {
    if (pip) { window.focus(); pip.close(); }
    else if (native) native.send('expand');
    else setSmall(false);
  }
  const rainLabel = () => sky.state.target === 'rain' ? tr('放晴', 'Clear') : tr('下雨', 'Rain');
  function syncRain() {
    const label = rainLabel();
    rain.title = rain.textContent = label;
    rain.setAttribute('aria-label', label);
  }
  function action(job) {
    if (job === 'rain') {
      ui.weather(sky.state.target === 'rain' ? 'sun' : 'rain');
      syncRain(); wake(7300);
    } else if (job === 'gust') {
      sky.state.gust(still || motion.matches); wake(5200);
    } else if (job === 'open') expand();
    else if (job === 'hide') native?.send('hide');
  }
  function add(job, title, help = title) {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.job = job; b.textContent = title;
    b.title = help; b.setAttribute('aria-label', help);
    b.onclick = () => { b.blur(); action(job); };
    nav.append(b); return b;
  }
  const rain = add('rain', rainLabel());
  add('gust', tr('起风', 'Wind')); add('open', tr('展开 ↗', 'Open ↗'));
  if (native) add('hide', '−', tr('隐藏小岛', 'Hide island'));

  let drag, since = 0;
  function clearDrag() { drag = null; deck.classList.remove('gesture'); }
  deck.addEventListener('pointerdown', e => {
    if (e.target !== canvas || !small || e.button !== 0 || drag) return;
    e.stopPropagation(); e.preventDefault(); deck.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.screenX, y: e.screenY, moved: false }; wake();
  }, true);
  deck.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.screenX - drag.x, dy = e.screenY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 4) {
      drag.moved = true; deck.classList.add('gesture'); native?.send('drag');
    }
    if (drag.moved) native?.send('move', Math.round(dx) + ' ' + Math.round(dy));
  }, true);
  deck.addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    if (!drag.moved) {
      if (since && e.timeStamp - since < 370) { since = 0; expand(); }
      else {
        const r = canvas.getBoundingClientRect();
        since = e.timeStamp;
        if (!touch((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)) action('gust');
        wake();
      }
    } else since = 0;
    clearDrag();
  }, true);
  deck.onpointercancel = deck.onlostpointercapture = clearDrag;
  deck.onpointerenter = () => wake();
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => {
    if (phone && document.hidden) ui.mute();
    if (!pip && !still) { if (document.hidden) halt(); else wake(); }
  });
  motion.addEventListener('change', () => wake());
  const stay = document.createElement('section');
  stay.id = 'fc-return'; stay.hidden = true;
  const title = document.createElement('b'), back = document.createElement('button');
  title.textContent = tr('小岛在桌面小窗里', 'Your island is in a floating window');
  back.textContent = tr('收回这一页', 'Bring it back'); back.onclick = expand;
  stay.append(title, back); document.body.append(stay);
  async function pop() {
    if (pip) return;
    try {
      pip = await window.documentPictureInPicture.requestWindow({ width: 316, height: 274 });
      pip.addEventListener('pagehide', () => { halt(); pip = null; setSmall(false); }, { once: true });
      pip.addEventListener('resize', size);
      pip.document.addEventListener('visibilitychange', () => { if (pip?.document.hidden) halt(); else wake(); });
      setSmall(true, pip);
    } catch {
      pip?.close(); pip = null; setSmall(false);
      ui.notify(tr('浏览器没有开启悬浮小窗。可以先另存桌角文件。', 'This browser could not open a floating view. Try saving an .island file.'));
    }
  }
  const closeMenu = menu(ui, native, !native && window.documentPictureInPicture && window.top === window ? pop : null, phone, pack);
  setSmall(!!native && !phone);
  return {
    action, resize: size, records: ui.records, saved: ui.saved, unsaved: ui.unsaved,
    small(on) { setSmall(!!on); },
    back(discard) {
      if (closeMenu()) return 'handled';
      return ui.back(discard) || (ui.unsaved() ? 'dirty' : 'closed');
    },
    exportData: pack,
    weather(key) { ui.weather(key, 1); wake(); },
    active(on) {
      hidden = !on;
      if (hidden) { halt(); if (phone) ui.mute(); }
      else { size(); wake(); }
    },
    shot() { return canvas.toDataURL('image/png'); },
    stats() {
      return { small, hidden, frames, awake: !!slot, seconds: time, paper: paper(), soft: soft(), weather: sky.state.target,
        host: native?.platform || (pip ? 'pip' : 'web'), width: canvas.width, height: canvas.height, webgl: !!canvas.getContext('webgl2') };
    },
  };
}
