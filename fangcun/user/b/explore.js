// 看景时只留操作按钮。碰到真实的三角面才显示提示，选中后在画面外读来源。
import * as THREE from 'three';
import { notebook } from './first.js';
import { openStories } from '../core/stories.js';
import { describe, featuresOf, matchStory } from './features.js';
import { onward } from './trails.js';
import { connection, explorePlaces, firstStory, origin, priorityOf, tag } from './origins.js';
import { underground, locateRoom, roomAt, roomView, reading } from './below.js';
import { gestures } from './view.js';
import { sight, blocks } from './sight.js';
import { groupPins, surfaceLocator } from './pins.js';
import { icon } from './icons.js';
import { skyUI } from './skyUI.js';
import { caption } from './caption.js';
import { style } from './exploreStyle.js';
import { tap, touchKind } from './touch.js';
import { SEA, TREE, FRESH, MILL } from './response.js';

function el(tag, css, text) {
  const node = document.createElement(tag);
  if (css) node.className = css;
  if (text) node.textContent = text;
  return node;
}
function button(label, pic, click, words = false, css = '') {
  const b = el('button', css);
  b.type = 'button'; b.title = label; b.setAttribute('aria-label', label);
  if (pic) b.append(icon(pic));
  if (words) b.append(el('span', '', label));
  b.onclick = click;
  return b;
}
const samplesZh = {
  cafe: '海边咖啡馆', diver: '潜水小岛', ranger: '森林邮站', illustrator: '河畔画室',
  gardener: '花园小院', newmom: '有宝宝的家', skier: '雪山缆车', runner: '跑道旁',
};
const samplesEn = {
  cafe: 'Café', diver: 'Island', ranger: 'Forest', illustrator: 'Studio',
  gardener: 'Garden', newmom: 'Home', skier: 'Mountain', runner: 'Lake',
};
const order = ['cat', 'dog', 'bike', 'surfboard', 'boat', 'dive_gear', 'crib', 'ski_lift', 'medals', 'rose_arch', 'rose', 'greenhouse',
  'drawing_desk', 'shop', 'camera', 'track', 'vegetable_bed', 'espresso_machine', 'tent', 'cottage', 'landmark'];
const priority = f => order.includes(f.kind) ? order.indexOf(f.kind) : f.scenery ? order.length + 1 : order.length;

// 宣传页的红点和走近后看到的物件必须对得上。与全屏共用遮挡检测和同类物件的序号。
// 仅在转动或切换世界时查询，静止看动画不用重算。
export function previewPins(world, camera, width, height) {
  const { entries, face } = featuresOf(world);
  const locator = surfaceLocator(world, face, blocks(world));
  const points = new Map(), count = new Map();
  for (const f of entries) {
    const n = (count.get(f.kind) || 0) + 1;
    count.set(f.kind, n);
    if (!f.inside) points.set(n === 1 ? f.kind : f.kind + '.' + n, { f });
  }
  return key => {
    const p = points.get(key);
    if (!p) return null;
    locator.frame(camera, width, height, null);
    if (!locator.locate(p, false, false)) return null;
    return { x: p.x / width, y: p.y / height };
  };
}

export function explore({ canvas, camera, world, meshes, moving, swap, landing, visit, orbit, compose, reveal, sound, card, who, pair, stories: book, past, fictional, personal, coverage, scenery, cliffs, redraw, art, sky, still, english = false }) {
  const tr = (zh, en) => english ? en : zh;
  if (english) {
    document.documentElement.lang = 'en';
    if (personal) document.title = 'OpenWorld · Private · Do not share';
    else if (document.title === '方寸') document.title = 'OpenWorld';
  }
  const { entries, face } = featuresOf(world, english);
  const space = blocks(world), viewpoint = sight(world, space), locator = surfaceLocator(world, face, space);
  const first = world.first;
  const caves = first ? [] : underground(entries, cliffs, tr);
  const points = groupPins(entries);
  const places = [...entries].sort((a, b) => priority(a) - priority(b));
  let ordered = places;
  let { stories, paths, pairs } = reading(ordered, caves, book, past);
  let current = null, entry = null;
  const walked = [];
  function clearTrail() { walked.length = 0; current = null; }
  const samples = tr(samplesZh, samplesEn);
  const initialName = Object.hasOwn(samples, who) && fictional ? samples[who] : '';
  let active = null, open = false, previous = null, enabled = true, scroll = 0, caller;
  let query = '', quiet = false, parked = false;
  let toastTimer, hoverTimer, generation = 0;
  document.head.append(el('style', '', style));
  document.body.classList.add('fc');
  const stage = el('main'), top = el('div', 'fc-ui fc-top'), brand = el('div', 'fc-brand');
  stage.id = 'fc-stage'; stage.setAttribute('aria-label', tr('方寸 · 旋转和缩放小世界', 'OpenWorld · Rotate and zoom'));
  stage.append(canvas);
  canvas.setAttribute('aria-label', tr('拖动旋转，滚轮或双指缩放。也可用走近看看选择物件。', 'Drag to rotate, scroll or pinch to zoom, or choose Explore to find an object.'));
  brand.append(icon('logo'), el('strong', '', tr('方寸', 'OpenWorld')));
  if (personal || (scenery && !first)) {
    const label = personal ? tr('私人版', 'Private') : tr('风景版', 'Scenery');
    const badge = el('span', personal ? 'fc-edition mine' : 'fc-edition', label);
    badge.title = personal ? tr('文件含个人文字，请勿转发。', 'This file contains personal notes. Keep it private.') :
      tr('这个文件只带风景。', 'This file contains no notes.');
    brand.append(badge);
  }
  const weather = skyUI({ sky, still, tr, el, button, redraw });
  if (initialName) {
    const wrap = el('div', 'fc-samples'), label = el('label', 'fc-select', initialName), select = el('select');
    select.setAttribute('aria-label', tr('切换虚构样例', 'Switch fictional worlds'));
    for (const [key, title] of Object.entries(samples)) select.add(new Option(title, key, false, key === who));
    select.onchange = () => {
      const url = new URL(location.href);
      url.search = '?world=' + select.value;
      if (new URL(location.href).searchParams.get('grow') === '1') url.searchParams.set('grow', '1');
      if (english) url.searchParams.set('lang', 'en');
      if (art?.paper()) url.searchParams.set('style', 'paper');
      if (art?.soft()) url.searchParams.set('style', 'soft');
      weather.carry(url.searchParams);
      location.href = url.href;
    };
    label.append(icon('down'), select);
    wrap.append(el('small', '', tr('虚构样例 · 预设导览', 'Fictional · Guided')), label); brand.append(wrap);
  }
  const tools = el('div', 'fc-tools'), switches = el('div', 'fc-buttons fc-float');
  if (art) {
    const modes = el('div', 'fc-modes fc-float');
    modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', tr('画风', 'Style'));
    const clay = button(tr('黏土', 'Clay'), '', () => choose(false, false), true);
    const soft = button(tr('手捏', 'Soft'), '', () => choose(false, true), true);
    const paper = button(tr('手绘', 'Ink'), '', () => choose(true, false), true);
    soft.title = tr('手捏黏土 · 圆润的物件和柔软的松枝', 'Soft clay · Rounded objects and soft pine boughs');
    soft.setAttribute('aria-label', tr('手捏黏土', 'Soft clay'));
    clay.dataset.look = 'clay'; soft.dataset.look = 'soft'; paper.dataset.look = 'paper';
    function choose(ink, hand) {
      if (ink !== art.paper() || hand !== art.soft()) art.change(ink, hand);
      clay.setAttribute('aria-pressed', !ink && !hand);
      soft.setAttribute('aria-pressed', hand);
      paper.setAttribute('aria-pressed', ink);
      document.body.classList.toggle('fc-paper', ink);
      document.body.classList.toggle('fc-soft', hand);
    }
    paper.title = tr('手绘 · 采用 Little City 的墨线与纸纹', 'Ink · Outlines and paper grain adapted from Little City');
    choose(art.paper(), art.soft());
    modes.append(clay, soft, paper); tools.append(modes);
  }
  const audio = button(tr('开声音', 'Sound on'), 'muted', () => {
    const on = sound.toggle(), name = on ? tr('关声音', 'Sound off') : tr('开声音', 'Sound on');
    audio.replaceChildren(icon(on ? 'sound' : 'muted'), el('span', '', name));
    audio.title = name; audio.setAttribute('aria-label', name);
    audio.setAttribute('aria-pressed', on);
  }, true);
  const save = button(tr('存图', 'Save'), 'save', async () => {
    save.disabled = true;
    try {
      if (window.__fcDesk) return window.__fcDesk.send('image', card(2).split(',')[1]);
      for (const k of [2, 3]) {
        const blob = await (await fetch(card(k))).blob(), a = el('a');
        a.href = URL.createObjectURL(blob); a.download = `fangcun@${k}x.png`;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }
    } catch { notify(tr('存图没有完成。请检查浏览器的下载设置。', 'Check your browser’s download settings and try again.')); }
    finally { save.disabled = false; }
  }, true);
  save.title = window.__fcDesk ? tr('保存两倍大小的正面图，不含文字', 'Save a 2× front view without text') :
    tr('保存完整正面图，两倍和三倍大小，不含文字', 'Save two front views at 2× and 3×, without text');
  const immerse = button(tr('沉浸', 'Hide UI'), 'immerse', toggleQuiet, true, 'fc-immerse');
  immerse.setAttribute('aria-label', tr('沉浸预览', 'Hide controls and markers'));
  immerse.setAttribute('aria-pressed', 'false');
  immerse.title = tr('沉浸预览，隐藏圆点和文字', 'Hide controls, markers and captions');
  switches.append(immerse, audio, save); tools.append(switches); top.append(brand, weather.row, tools);

  const bottom = el('div', 'fc-ui fc-bottom'), bar = el('div'), zoom = el('div', 'fc-buttons fc-float');
  const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
  const hint = el('div', 'fc-hint', touch ? tr('轻点圆点走近 · 双指缩放', 'Tap a dot to explore · Pinch to zoom') : tr('悬停看提示 · 点击走近 · 拖动旋转', 'Hover to preview · Click to explore · Drag to rotate'));
  // 天气互动里的问句只用于预设导览，个人记录由本人主动走近。
  const sea = world.actors.some(a => a.kind === 'fish');
  const forest = world.actors.some(a => a.kind === 'glade');
  const winter = world.actors.some(a => a.kind === 'snow');
  const pond = world.actors.some(a => a.kind === 'koi');
  const anchor = who === 'ranger' ? 'pond' : who === 'diver' ? 'boat' : who === 'cafe' ? 'shop' : null;
  const story = fictional && anchor ? pairs.find(p => p.source.f.kind === anchor && p.question) : null;
  const leaf = meshes.some(m => m.userData.def?.sway);
  if (sea || leaf) {
    const invite = sea ? tr('轻点海面，看看鱼群', 'Tap the sea to stir the fish') :
      winter ? tr('轻点雪松，抖落细雪', 'Tap a pine to shake off snow') :
      forest ? tr('点点树梢或池塘，看看谁会动', 'Tap a treetop or the pond') :
      pond ? tr('轻点水面，逗逗锦鲤', 'Tap the water to stir the koi') :
        tr('轻点树梢，看落叶', 'Tap the treetops');
    hint.textContent = invite + tr(' · 拖动旋转', ' · Drag to rotate');
  }
  let echoTimer, echoHide;
  const call = button(story?.question || '', '', () => {
    if (story) select(story.source.f, story.source);
  }, true, 'fc-echo');
  call.append(el('span', '', ' →'));
  call.hidden = true;
  function resetEcho() {
    clearTimeout(echoTimer); clearTimeout(echoHide);
    call.removeEventListener('blur', resetEcho);
    echoTimer = echoHide = 0;
    call.hidden = true;
    hint.hidden = open || !entries.length;
    if (story) points[story.source.f.id]?.pin?.classList.remove('fc-echo-pin');
  }
  function answer(kind, point) {
    tap(kind, point);
    sound.tap(kind);
    if (kind === MILL && !matchMedia('(prefers-reduced-motion: reduce)').matches) sky.state.gust();
    if (!story || quiet || open || echoTimer) return;
    if (sea ? kind !== SEA : kind !== TREE && kind !== FRESH) return;
    echoTimer = setTimeout(() => {
      if (open || quiet || !enabled) return resetEcho();
      call.hidden = false; hint.hidden = true;
      points[story.source.f.id]?.pin?.classList.add('fc-echo-pin');
      echoHide = setTimeout(() => {
        if (document.activeElement !== call) resetEcho();
        else call.addEventListener('blur', resetEcho, { once: true });
      }, 11900);
    }, 1050);
  }
  const start = button(tr('走近看看', 'Explore'), 'compass', () => index(true), true, 'fc-primary');
  start.setAttribute('aria-controls', 'fc-panel');
  const minus = button(tr('缩小', 'Zoom out'), 'minus', () => { orbit.zoom(1 / 1.3); redraw(); });
  const plus = button(tr('放大', 'Zoom in'), 'plus', () => { orbit.zoom(1.3); redraw(); });
  const reset = button(tr('回到全景', 'Reset view'), 'reset', home);
  const addNote = first ? button('', 'plus', () => writeNote(), true, 'fc-primary fc-add') : null;
  if (first) start.className = 'fc-float fc-list';
  const below = button('', 'below', () => {
    const first = pairs[0]?.source;
    if (first && !fictional) select(pairs[0].dest);
    else if (first) select(first.f, first);
    else select(caves[0]);
  }, true, 'fc-below fc-float');
  function showBelow() {
    below.hidden = open || (!!stories && !fictional && !pairs.length);
    const label = pairs.length ? tr('岛下往事', 'Past stories') :
      pair && !stories && (coverage?.rooms || !coverage) ? tr('去岛下', 'Go below') : tr('岛下风景', 'Scenery below');
    below.querySelector('span').textContent = label;
    below.title = label; below.setAttribute('aria-label', label);
  }
  showBelow();
  zoom.append(minus, plus, reset); bar.append(start);
  if (caves.length) bar.append(below);
  if (first) bar.prepend(addNote);
  bar.append(zoom); bottom.append(hint, call, bar);
  const panel = el('aside', 'fc-ui'), head = el('div', 'fc-head'), content = el('div', 'fc-scroll'), nav = el('div', 'fc-nav');
  panel.id = 'fc-panel'; panel.hidden = true; panel.setAttribute('aria-labelledby', 'fc-title');
  content.tabIndex = 0; panel.append(head, content, nav);
  const tip = el('div', 'fc-tip'), toast = el('div', 'fc-toast');
  tip.hidden = toast.hidden = true; toast.setAttribute('role', 'status'); tip.setAttribute('role', 'tooltip');
  stage.append(bottom);
  document.body.append(stage, top, panel, tip, toast);
  const note = caption(stage, panel, compose);
  function toggleQuiet() {
    resetEcho();
    weather.close();
    quiet = !quiet;
    leave(); toast.hidden = true;
    document.body.classList.toggle('immersed', quiet);
    immerse.setAttribute('aria-pressed', String(quiet));
    const name = quiet ? tr('退出沉浸', 'Show UI') : tr('沉浸预览', 'Hide controls and markers');
    immerse.setAttribute('aria-label', name);
    immerse.title = quiet ? tr('退出沉浸（Esc）', 'Show controls (Esc)') : tr('沉浸预览，隐藏圆点和文字', 'Hide controls, markers and captions');
    immerse.replaceChildren(icon(quiet ? 'restore' : 'immerse'), el('span', '', quiet ? name : tr('沉浸', 'Hide UI')));
    measure();
    redraw();
  }
  // 矮屏或长记录时，留出继续阅读的入口，不让正文把选中的物件挤出屏幕。
  const more = button(tr('继续阅读', 'More'), '', () => {
    content.scrollBy({ top: Math.max(40, content.clientHeight - 34), behavior: 'auto' });
  }, true, 'fc-more');
  function overflow() {
    const clipped = !!active && content.scrollTop + content.clientHeight < content.scrollHeight - 2;
    more.hidden = !clipped;
    content.classList.toggle('more', clipped);
  }
  content.onscroll = overflow;
  function notify(message) {
    clearTimeout(toastTimer); toast.textContent = message; toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; toast.textContent = ''; }, 4300);
  }
  function leave() {
    tipPin = null; clearTimeout(hoverTimer); tip.hidden = true; tip.replaceChildren(); canvas.style.cursor = 'grab';
  }
  function tooltip(f, x, y) {
    const { title } = describe(f, stories);
    const next = fictional && onward(current, walked).find(link => link.node.f === f);
    const node = next?.node || paths.at(f, query);
    const state = points[f.id].state;
    tip.replaceChildren(el('b', '', state === 'story' ? title : title + ' · ' + tag(state, tr)));
    // 样例的红点先留个问题，走近再看答案。本人记录和搜索命中则直接预览原文。
    if (node?.question && !query.trim()) tip.append(el('span', '', node.question));
    else if (node) {
      const r = node.record;
      if (r.title !== title) tip.append(el('span', '', r.title));
      if (r.summary && !r.background) tip.append(el('small', '', r.summary));
    }
    if (state === 'waiting') tip.append(el('span', '', coverage ?
      tr('载入配套记录，就能在这里读到。', 'Choose the matching notes to read this story.') :
      tr('载入配套记录，看看这里记了什么。', 'Load the matching file to check this spot.')));
    else if (f.hint && !node) tip.append(el('span', '', f.hint));
    tip.hidden = false;
    tip.style.left = Math.max(10, Math.min(x + 16, innerWidth - tip.offsetWidth - 12)) + 'px';
    tip.style.top = Math.max(10, Math.min(y - tip.offsetHeight - 12, innerHeight - tip.offsetHeight - 12)) + 'px';
  }
  // 只有鼠标停留或点下时才发射线。看不见的部件不会拦住后面的东西，普通墙和树会。
  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2(), hits = [];
  const pickable = meshes.filter(m => m.userData.faces).concat(moving);
  const liveSurfaces = pickable.concat(meshes.filter(m => m.userData.def?.id === 'sea'));
  function hit(x, y, touch = false) {
    if (!enabled || (quiet && !touch)) return;
    // 图注的留白也挡住了场景，别让指针穿过纸面选中后面的小屋。
    if (active && (portrait ? y <= noteEdge : x >= noteEdge)) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set((x - rect.left) / rect.width * 2 - 1, 1 - (y - rect.top) / rect.height * 2);
    ray.setFromCamera(pointer, camera);
    const cave = roomAt(caves, orbit.pose, ray.ray, cliffs?.expanded);
    if (cave) return ordered.includes(cave) ? cave : null;
    hits.length = 0;
    ray.intersectObjects(touch ? liveSurfaces : pickable, false, hits);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const meta = h.object.userData;
      const f = entries[face[meta.ownerFace ?? meta.faces?.[h.faceIndex]]];
      // 有明确故事的物件先走近，空白风景才回响。沉浸时允许玩水，但不弹图注。
      if (touch && !open && (quiet || !f || f.scenery)) {
        const kind = touchKind(h);
        if (kind) { answer(kind, h.point); return; }
      }
      if (f || !meta.def?.water) return ordered.includes(f) ? f : null;
    }
  }
  function hover(e) {
    leave();
    if (!enabled || quiet) return;
    const { clientX: x, clientY: y } = e;
    hoverTimer = setTimeout(() => {
      const f = hit(x, y);
      if (f && f !== active) { canvas.style.cursor = 'pointer'; tooltip(f, x, y); }
    }, 170);
  }

  // 圆点全景按地标分布，走近后只强调身边的东西。按钮比实际的圆点大，方便手指点中。
  let pins = ordered.map(f => points[f.id]);
  let ranked = [];
  let tipPin;
  for (const p of pins) {
    const f = p.f, pin = p.pin = button(f.word, '', () => select(f), false, 'fc-pin');
    pin.removeAttribute('title');
    pin.hidden = true; pin.dataset.kind = f.kind; pin.dataset.id = f.id;
    if (p.parent) pin.dataset.parent = p.parent.f.id;
    pin.setAttribute('aria-label', describe(f, stories).title);
    const peek = () => {
      if (pin.hidden || quiet || !enabled) return;
      leave(); tipPin = p;
      tooltip(f, p.x, p.y);
    };
    pin.onpointerenter = e => { if (e.pointerType === 'mouse' && !e.buttons) peek(); };
    pin.onfocus = () => { if (pin.matches(':focus-visible')) peek(); };
    pin.onpointerleave = pin.onblur = leave;
    stage.append(pin);
  }
  const shown = [], v = new THREE.Vector3();
  let width, height, right, topLimit, bottomLimit, portrait, noteEdge, room, revealed = null;
  function measure() {
    if (parked) return;
    width = stage.clientWidth; height = stage.clientHeight;
    overflow();
    right = width - 22; bottomLimit = height - (!open && hint.classList.contains('with-entry') ? 130 : 80); topLimit = height < 530 ? 54 : 78;
    portrait = false;
    if (open && !quiet) {
      const r = panel.getBoundingClientRect();
      portrait = !!active && getComputedStyle(panel).getPropertyValue('--portrait').trim() === '1';
      noteEdge = portrait ? r.bottom : r.left;
      if (portrait) topLimit = r.bottom + 26;
      else if (r.left < 2) bottomLimit = r.top - 30;
      else right = r.left - (active ? width * .085 : 22);
    }
    note.measure(quiet ? null : active, !quiet && open);
    project();
  }
  function neighborhood() {
    if (active) {
      const p = points[active.id];
      return p.parent || (p.children ? p : null);
    }
    if (camera.zoom < 1.62 || open) return null;
    let closest = null, best = .29;
    for (let i = 0; i < points.length; i++) {
      const b = points[i];
      if (!b.children) continue;
      const a = b.f.center;
      v.set(a[0], a[2], -a[1]).project(camera);
      const d = (v.x * v.x + v.y * v.y) * (b === room ? .72 : 1);
      if (d < best) { best = d; closest = b; }
    }
    return closest;
  }
  function locate(p, selected) {
    if (!p.f.chamber) return locator.locate(p, selected, portrait);
    if (p.f.chamber.level === 2 && !cliffs.expanded) return false;
    return locateRoom(p, orbit.pose, camera, v, width, height, selected);
  }
  function project() {
    if (!width || parked) return;
    // 从最深处抬头后再收起下层，避免镜头还在屋里时地板突然消失。
    if (cliffs?.expanded && active?.chamber?.level !== 2 && orbit.pose.y > -5.8) cliffs.deepen(false);
    room = neighborhood();
    const selected = active && points[active.id];
    // 目录能直接带到小物件。手动退回远景时，收起室内标记和开口。
    const inRoom = camera.zoom > 1.08;
    const cut = inRoom ? selected?.room || room?.room || null : null;
    if (revealed !== cut) { revealed = cut; reveal(cut); }
    if (!enabled || quiet) {
      for (let i = 0; i < pins.length; i++) pins[i].pin.hidden = true;
      note.hide(); return;
    }
    locator.frame(camera, width, height, cut);
    if (selected) {
      if (locate(selected, true)) {
        const dy = landing?.lift(active.kind) || 0;
        const rise = dy * Math.cos(orbit.pose.tilt) * camera.zoom * height / (camera.top - camera.bottom);
        if (!dy || selected.y - rise > topLimit) note.trace(selected.x, selected.y - rise);
        else note.hide();
      } else note.hide();
    }
    let n = 0;
    const compact = width < 700, near = camera.zoom > 1.44;
    const max = active ? 4 : open || near ? (compact ? 5 : 7) : compact ? 4 : 5;
    const gap = compact ? 46 : near || open ? 51 : 83;
    const sorted = room || active || open ? pins : ranked;
    for (let i = 0; i < sorted.length; i++) {
      const p = sorted[i], f = p.f;
      let ok = n < max && p !== selected;
      if (ok && open && !active) ok = p.matches && !f.inside;
      else if (ok && room) ok = inRoom && p.parent === room;
      else if (ok && active) ok = !!active.companion && f.keys.includes(active.companion);
      else if (ok) ok = !f.inside && (first || near || p.rank >= 0 || p.state === 'story');
      if (ok) {
        const a = f.center;
        v.set(a[0], a[2], -a[1]).project(camera);
        ok = Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15 && locate(p, false);
      }
      if (ok) {
        ok = p.x >= 21 && p.x <= right && p.y >= topLimit && p.y <= bottomLimit;
        if (ok && selected) ok = Math.hypot(p.x - selected.x, p.y - selected.y) >= gap * .76;
      }
      for (let j = 0; ok && j < n; j++) {
        const dx = shown[j].x - p.x, dy = shown[j].y - p.y;
        if (dx * dx + dy * dy < gap * gap) ok = false;
      }
      if (p.pin.hidden === ok) p.pin.hidden = !ok;
      if (!ok) { if (tipPin === p) leave(); continue; }
      shown[n++] = p;
      if (p.x !== p.lastX || p.y !== p.lastY) {
        p.lastX = p.x; p.lastY = p.y;
        p.pin.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)';
      }
    }
  }
  function layout(show, f = null) {
    resetEcho();
    leave(); toast.hidden = true;
    weather.close();
    open = show; active = f;
    document.body.classList.toggle('open', open);
    document.body.classList.toggle('closeup', !!f);
    panel.hidden = !open;
    panel.classList.toggle('focused', !!f);
    start.hidden = hint.hidden = open || !entries.length;
    showBelow();
    if (first) showWelcome();
    start.setAttribute('aria-expanded', open);
    content.replaceChildren(); head.replaceChildren(); nav.replaceChildren();
    nav.hidden = !f;
    for (const p of pins) p.pin.hidden = true;
    note.hide();
  }
  function title(word, kicker) {
    if (kicker) content.append(el('div', 'fc-kicker', kicker));
    const h = el('h2', '', word);
    h.id = 'fc-title'; h.tabIndex = -1; content.append(h);
    h.focus({ preventScroll: true });
  }
  const exit = button(tr('收起，回到全景', 'Close and return to the overview'), 'close', close);
  function openPanel(f) {
    if (!open) { caller = document.activeElement; scroll = 0; }
    if (!active && open) scroll = content.scrollTop;
    if (!previous) previous = { ...orbit.pose };
    layout(true, f);
  }
  function close() {
    if (!open) return;
    generation++; query = ''; clearTrail();
    layout(false);
    measure();
    if (previous) orbit.go(previous);
    previous = null;
    redraw();
    (caller?.isConnected && caller !== document.body ? caller : start).focus({ preventScroll: true });
  }
  function home() {
    close(); leave(); orbit.go(orbit.front); redraw();
  }
  function index(initial = false) {
    if (!enabled || !ordered.length) return;
    if (initial) query = '';
    clearTrail();
    const back = !!active;
    openPanel(null);
    if (back) orbit.go(previous);
    head.append(el('span', 'fc-kicker', fictional ? tr('虚构样例', 'Fictional story') : stories ? tr('本机记录', 'Local notes') : tr('探索方寸', 'Explore OpenWorld')), exit);
    title(stories ? tr('藏在这里的事', 'Stories in this world') : tr('想去哪里看看？', 'Where to next?'));
    const search = el('label', 'fc-search'), input = el('input');
    input.type = 'search'; input.value = query; input.autocomplete = 'off';
    input.spellcheck = false; input.maxLength = 96; input.enterKeyHint = 'search';
    input.placeholder = stories ? tr('搜物件或你记得的事', 'Search objects and stories') : tr('搜物件或地点', 'Search objects and places');
    input.setAttribute('aria-label', input.placeholder);
    search.append(icon('search'), input);
    const status = el('p', 'fc-results'), list = el('ul', 'fc-index');
    status.setAttribute('role', 'status');
    if (pair) recordsControl();
    if (personal) content.append(el('p', 'fc-private', tr('私人版含个人文字。分享时请选风景版或存图。', 'Keep this file private. Share the scenery page or a saved image.')));
    if (scenery && !first) content.append(el('p', 'fc-private', tr('这份网页只带风景。想看自己的事，打开同名的 .private.html，或让助手生成私人版。', 'For your stories, open the matching .private.html or ask your assistant for a private copy.')));
    if (first) content.append(journal.files());
    const launch = entry ? routeButton({ node: entry }, true) : paths.start && routeButton(paths.start, true);
    content.append(search);
    if (launch) content.append(launch);
    content.append(status, list);
    const rows = pins.map(p => {
      const { f } = p, info = describe(f, stories);
      const item = el('li'), row = button(info.title, '', () => select(f));
      row.dataset.kind = f.kind; row.dataset.id = f.id; row.dataset.state = p.state;
      const tag = el('i', f.inside || f.scenery ? 'cool' : '');
      tag.append(icon(f.kind));
      const copy = el('span'), snippet = el('small');
      copy.append(el('b', '', info.title), snippet);
      row.removeAttribute('aria-label');
      row.append(tag, copy, icon('next')); item.append(row); list.append(item);
      return { p, info, item, snippet };
    });
    function filter() {
      query = input.value;
      const text = query.trim().toLowerCase();
      if (launch) launch.hidden = !!text;
      let n = 0;
      for (const { p, info, item, snippet } of rows) {
        const result = matchStory(p.f, info, text);
        p.matches = !!result;
        item.hidden = !result;
        if (!result) continue;
        n++;
        const line = result.line || '';
        snippet.textContent = p.state === 'story' && line ? line : tag(p.state, tr) + (line ? ' · ' + line : '');
        snippet.hidden = !snippet.textContent;
      }
      status.hidden = !text;
      status.textContent = n ? tr(`找到 ${n} 处`, n === 1 ? '1 match' : `${n} matches`) : tr('没找到，试试更短的词。', 'No matches. Try a shorter phrase.');
      project();
    }
    input.oninput = filter;
    input.onkeydown = e => {
      if (e.isComposing) return;
      if (e.key === 'Enter') {
        const first = pins.find(p => p.matches);
        if (first) select(first.f);
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if (query) { input.value = ''; filter(); }
        else close();
      }
    };
    filter();
    content.scrollTop = initial ? 0 : scroll;
    measure();
    redraw();
  }
  // 问句只来自样例的导览。本机使用配套记录里的原题，按钮上交代两站怎样相连。
  function routeButton({ node, question, reason }, begin = false) {
    const place = describe(node.f, stories).title;
    const relation = reason === 'past' ? tr('去岛下找找', 'Look below') :
      reason === 'next' ? tr('下一段往事', 'Another memory') :
      begin ? tr('从一件事出发', 'Start with a story') :
      reason === 'part' && current?.record.background ? tr(`也在「${current.record.title}」里`, `Also in “${current.record.title}”`) :
      reason === 'part' ? tr('里面还有个细节', 'One detail') :
      reason === 'whole' ? tr('回到这件事', 'The bigger story') :
      reason === 'peer' ? tr('同一件事里', 'A related detail') :
      reason === 'same' ? tr('另一处也记着它', 'Another view') : tr('顺着这件事', 'Follow this story');
    const line = question || (reason === 'same' ? place : node.record.title);
    const where = reason === 'past' || reason === 'next' ? relation + ' · ' + node.f.word :
      reason === 'same' || place === line ? relation : relation + ' · ' + place;
    const row = button(where + ' ' + line, '', () => select(node.f, node, begin ? 'start' : 'follow'), false,
      begin ? 'fc-route fc-begin' : 'fc-route fc-follow');
    const copy = el('span');
    copy.append(el('small', '', where), el('b', '', line));
    const arrow = el('i'); arrow.append(icon('next'));
    row.append(copy, arrow);
    return row;
  }
  function describePlace(f) {
    content.replaceChildren();
    const { title: place } = describe(f, stories);
    const name = current?.label || place;
    const state = points[f.id].state;
    const source = current ? (fictional ? tr('虚构样例', 'Fictional story') :
      current.record.background ? tr('所属的事', 'Shared background') :
      f.chamber ? tr('岛下往事', 'Past story') : tr('我的记录', 'My notes')) : tag(state, tr);
    title(name, name === f.word ? source : source + '  ·  ' + f.word);
    if (current) {
      const r = current.record;
      const record = el('section', 'fc-record');
      if (r.title !== name || !r.summary) record.append(el('h3', '', r.title));
      // 同一条近况只属于共同的事，不作为每个物件的近况反复展开。
      if (r.summary && r.background) {
        const more = el('details', 'fc-also');
        more.append(el('summary', '', tr('看这件事的详情', 'Read the shared details')), el('p', '', r.summary));
        const term = query.trim().toLowerCase();
        more.open = !!term && r.summary.toLowerCase().includes(term);
        more.ontoggle = measure;
        record.append(more);
      } else if (r.summary) record.append(el('p', '', r.summary));
      content.append(record);
      if (r.background && state === 'context') content.append(el('p', 'fc-detail fc-context',
        tr(`${name}和其他物件都记在这件事里，暂时没有单独的记录。`, `${name} shares this story with other objects. There is no separate note yet.`)));
      const reason = current.origin && connection(current, tr);
      if (reason) content.append(el('p', 'fc-detail fc-context', reason));
      const other = current.crossing ? [] : paths.records(f).filter(n => n !== current && (n.record.title !== r.title || n.record.summary !== r.summary));
      if (other.length) {
        const extra = el('details', 'fc-also');
        extra.append(el('summary', '', tr(`这里还记着 ${other.length} 件事`, other.length === 1 ? 'One more story here' : `${other.length} more stories here`)));
        for (const n of other) extra.append(button(n.record.title, '', () => select(f, n, 'switch'), true));
        extra.ontoggle = measure;
        content.append(extra);
      }
    }
    if (!current && state === 'waiting') recordsControl();
    else if (!current && f.hint) content.append(el('p', 'fc-detail', f.hint));
    if (fictional && current?.origin && !walked.length) {
      const { origin } = current;
      content.append(button(tr('回地面看', 'Find above · ') + (origin.label || origin.f.word), 'compass',
        () => select(origin.f, origin), true, 'fc-link'));
    }
    if (fictional && !f.chamber && !current?.crossing) {
      const path = pairs.find(p => p.source.f === f && p.source.record === current?.record)
        || pairs.find(p => p.source.f === f);
      if (path) {
        const { source } = path;
        const label = source.label || source.record.title;
        content.append(button(tr('岛下往事 · ', 'Past story · ') + label, 'below',
          () => select(f, source, 'switch'), true, 'fc-link'));
      }
    }
    if (!current && state === 'scenery' && !f.hint) {
      if (first) {
        const tools = journal.files(f.kind);
        tools.append(button(tr('在这写一句', 'Write here'), 'plus', () => writeNote(f.kind), true, 'fc-here'));
        content.append(el('p', 'fc-private', tr('这里只留了物件。选之前保存的小清单，就能读到写过的话。',
          'Only the object came along. Choose your saved notes to read its story.')), tools);
      } else {
        const line = f.kind === 'creek' ? tr('沿着水流转一转，看看溪水从哪里流出小岛。', 'Follow the stream to the edge of the island.') :
          scenery ? tr('这份风景版没有带入记录。想看自己的事，请打开私人版。', 'This scenery page has no notes. Open your private copy to read them.') :
          tr('这里是岛上的一处风景，没有单独的记录。', 'This spot is part of the scenery and has no separate story.');
        content.append(el('p', 'fc-detail', line));
      }
    }
    if (first && current) content.append(journal.tools(f, current.record, writeNote));
    const companion = f.companion && ordered.find(t => t.keys.includes(f.companion));
    if (companion && !current?.options.some(link => link.node.f === companion) && !walked.some(n => n.f === companion))
      content.append(button(tr('转过去看', 'Find ') + describe(companion, stories).title, 'compass', () => select(companion), true, 'fc-link'));
  }
  function select(f, node = null, action = 'start') {
    if (!enabled || quiet || !ordered.includes(f) || (active === f && (!node || node === current))) return;
    if (forest && node && node === story?.source?.crossing?.node) sound.tap(3);
    const same = active === f;
    if (fictional && !node && current) {
      const next = onward(current, walked).find(link => link.node.f === f);
      if (next) { node = next.node; action = 'follow'; }
    }
    if (action === 'start') clearTrail();
    if (action === 'follow' && current) walked.push(current);
    if (action === 'switch' && walked.at(-1) === node) walked.pop();
    current = node || paths.at(f, query);
    const parent = points[f.id].parent?.f;
    const back = !query.trim() && parent && ordered.includes(parent) && (parent === active || parent === room?.f);
    if (f.chamber?.level === 2) cliffs.deepen(true);
    openPanel(f);
    if (f.chamber) {
      if (!same) orbit.go(roomView(f), .95, action !== 'start' ? .46 : 0);
    } else if (!same) {
      // 进屋和俯看环湖跑道都有固定机位，无需在点下时再试一遍各个角度的遮挡。
      let view;
      if (points[f.id].children) {
        if (f.kind === 'cottage') view = { ...f, angle: -32, elevation: 44, center: [f.center[0], f.center[1], f.center[2] - 1.15] };
        else view = { ...f, angle: -38, elevation: f.kind === 'shop' ? 10 : 14 };
      } else if (f.kind === 'track' && world.actors?.some(a => a.kind === 'runners')) {
        view = { ...f, angle: -18, elevation: 49 };
      } else view = viewpoint(f);
      orbit.focus(view, action === 'follow' || action === 'back');
    }
    const last = walked.at(-1);
    const up = last ? button(tr('上一步', 'Back'), 'back', () => select(last.f, walked.pop(), 'back'), true, 'fc-return')
      : back ? button(tr('返回', 'Back to ') + parent.word, 'back', () => select(parent), true)
      : button(query.trim() ? tr('查找结果', 'Results') : tr('全部地点', 'All places'), 'back', () => index(), true);
    head.append(up);
    if (last) {
      up.title = tr('回到', 'Back to ') + describe(last.f, stories).title;
      head.append(button(query.trim() ? tr('查找结果', 'Results') : tr('全部地点', 'All places'), '', () => index(), true));
    }
    head.append(more, exit);
    describePlace(f);
    destinations(f);
    content.scrollTop = 0;
    measure();
    redraw();
  }
  function destinations(f) {
    nav.replaceChildren();
    nav.hidden = false;
    const options = current?.crossing ? [current.crossing] : [...(current?.memories || []), ...onward(current, walked)];
    nav.classList.toggle('fc-connected', !!options.length);
    if (options.length) {
      let k = 0;
      nav.append(routeButton(options[0]));
      if (options.length > 1) nav.append(button(tr('换条线索', 'Another clue'), '', () => {
        k = (k + 1) % options.length;
        nav.firstChild.replaceWith(routeButton(options[k]));
        measure();
      }, true, 'fc-other'));
      return;
    }
    if (!current && entry && points[f.id].state === 'scenery') {
      nav.append(button(tr('去读一件事', 'Read a story'), 'compass', () => select(entry.f, entry), true),
        button(tr('回到全景', 'Overview'), 'reset', home, true));
      return;
    }
    if (f.chamber && !current) {
      const next = caves[(f.chamber.key + 1) % 3];
      const label = next.kind === 'relic' ? tr('再往下走', 'Go deeper') : tr('去', 'Visit ') + next.word;
      nav.append(button(label, 'below', () => select(next), true), button(tr('回到全景', 'Overview'), 'reset', home, true));
      return;
    }
    if (!fictional && current?.origin) {
      const above = current.origin;
      const next = pairs[pairs.findIndex(p => p.dest === f) + 1];
      const homeLabel = tr('回到', 'Back to ') + describe(above.f, stories).title;
      nav.append(button(homeLabel, 'compass', () => select(above.f, above), true, 'fc-return'));
      nav.append(next ? button(tr('去', 'Visit ') + next.dest.word, 'below', () => select(next.dest), true) :
        button(tr('回到全景', 'Overview'), 'reset', home, true));
      return;
    }
    if (walked.length || current?.origin) {
      const first = walked[0] || current.origin;
      nav.append(button(tr('回到起点', 'Start again'), 'compass', () => select(first.f, first), true),
        button(tr('回到全景', 'Overview'), 'reset', home, true));
      return;
    }
    const i = ordered.indexOf(f), n = ordered.length;
    const older = button(tr('上一处', 'Previous'), 'back', () => select(ordered[(i + n - 1) % n]), true);
    const newer = button(tr('下一处', 'Next'), '', () => select(ordered[(i + 1) % n]), true);
    newer.append(icon('next'));
    nav.append(older, el('span', 'fc-pager', `${i + 1} / ${n}`), newer);
    nav.hidden = n < 2;
  }
  // 手动载入的记录仅用于当前页。移除或离开时也清空搜索词，不写入网址和浏览器存储。
  const file = el('input');
  file.type = 'file'; file.accept = '.json,application/json'; file.hidden = true;
  // 首次上岛的风景始终在原处。只有确认过的物件才进入圆点、搜索、目录和前后翻阅。
  const journal = first ? notebook({ first, entries, tr, el, button, pair, notify, close,
    sync: synchronize, load: loadBook,
    show(kind, record, fresh) {
      if (fresh) landing?.place(kind);
      const f = ordered.find(p => p.kind === kind);
      if (f) select(f, paths.records(f).find(n => n.record === record));
    },
  }) : null;
  const welcomeHint = hint.textContent;
  const welcomeAction = first?.theme === 'forest' ? tr('轻点风车，吹阵风', 'Tap the windmill for a gust') :
    tr('轻点灯塔，照亮海面', 'Tap the lighthouse to light the bay');
  function showWelcome() {
    addNote.hidden = open;
    start.hidden = open || !ordered.length;
    hint.hidden = open;
    if (!hint.classList.contains('with-entry')) hint.textContent = ordered.length ? welcomeHint :
      tr('预置' + journal.place + ' · ' + welcomeAction, journal.place + ' starter · ' + welcomeAction);
    const label = ordered.length ? tr('添一件事', 'Add a story') : tr('带一件事上岛', 'Bring a story');
    addNote.title = label; addNote.setAttribute('aria-label', label);
    addNote.querySelector('span').textContent = label;
  }
  function writeNote(kind, record) {
    if (!enabled || quiet) return;
    clearTrail(); leave();
    if (active && previous) orbit.go(previous);
    openPanel(null);
    head.append(el('span', 'fc-kicker', journal.place + tr(' · 只在本页', ' · This page only')), exit);
    title(record ? tr('把它放在哪里？', 'Where does it belong?') :
      tr('你想记住哪件事？', 'What would you like to remember?'));
    content.append(journal.editor(kind, record), journal.files());
    if (pair && !stories) recordsControl();
    content.append(el('p', 'fc-private', tr('文字只在本页。想下次再看，离开前保存小清单。', 'Notes stay here. Save a copy before leaving to revisit them.')));
    content.scrollTop = 0;
    measure(); redraw();
  }
  function synchronize(keys, data) {
    generation++; query = ''; leave();
    swap(keys);
    for (const p of points) {
      p.pin.hidden = true; p.matches = true;
      p.pin.classList.remove('fc-echo-pin');
      p.pin.setAttribute('aria-label', p.f.word);
    }
    ordered = places.filter(f => keys.has(f.keys[0]));
    pins = ordered.map(f => points[f.id]);
    replaceBook(data, []);
    showWelcome(); measure(); redraw();
  }
  function loadBook(source) {
    const memories = [], loaded = openStories(source, pair, memories);
    const spot = active;
    if (first) journal.replace(loaded);
    else replaceBook(loaded, memories);
    query = ''; leave();
    const at = (spot && paths.at(spot)) || entry;
    if (at) select(at.f, at);
    else index(true);
    notify(tr('记录已载入，仅在此页查看。', 'Notes loaded for this page only.'));
  }
  function recordsButton() {
    return stories ? button(tr('移除记录', 'Remove notes'), 'close', removeRecords, true, 'fc-file') :
      button(tr('载入记录', 'Load notes'), 'file', () => window.__fcDesk ? window.__fcDesk.send('records') : file.click(), true, 'fc-file');
  }
  function showSource() {
    brand.querySelector('.fc-file')?.remove();
    if (pair || (first && stories && !personal)) brand.append(recordsButton());
  }
  function updateOrigins() {
    const pending = pair && !stories;
    if (!first) {
      // 配套记录可以载入和移除。每次从完整地点开始，避免上一次的筛选或圆点残留。
      for (const p of points) { p.pin.hidden = true; p.matches = true; }
      pins = explorePlaces(places, paths, !!stories && !fictional).map(f => points[f.id]);
    }
    const rank = p => first && p.f.kind === 'post' ? -1 : p.rank < 0 ? 50 : p.rank;
    for (const p of pins) {
      const state = origin(p.f, paths, pending, coverage);
      p.state = p.pin.dataset.state = state;
      p.pin.setAttribute('aria-label', describe(p.f, stories).title + ' · ' + tag(state, tr));
    }
    // 先给有记录的地点留位置。悬浮、目录和真正点开时使用同一个判定。
    const compare = (a, b) => priorityOf[a.state] - priorityOf[b.state];
    pins.sort(compare);
    ranked = [...pins].sort((a, b) => compare(a, b) || rank(a) - rank(b));
    ordered = pins.map(p => p.f);
    entry = !fictional && stories ? firstStory(ordered, paths) : null;
    hint.classList.toggle('with-entry', !!(pending || entry));
    hint.replaceChildren();
    if (pending) {
      const line = coverage ? tr(`地上 ${coverage.sites} 处 · 岛下 ${coverage.rooms} 件往事`,
        `${coverage.sites} above · ${coverage.rooms} below`) : tr('查看本机记录', 'Read local notes');
      const action = recordsButton();
      action.className = 'fc-entry load';
      action.append(el('small', '', line));
      action.setAttribute('aria-label', action.title + ' · ' + line);
      hint.append(action, el('span', '', tr('选择与网页同名的 .local.json', 'Choose the matching .local.json file')));
    } else if (entry) {
      const text = entry.record.title, where = describe(entry.f, stories).title;
      const lead = entry.record.background ? tag('context', tr) : where === text ? tr('读一件事', 'Read a story') : where;
      const action = button(lead + ' · ' + text, '', () => select(entry.f, entry), false, 'fc-entry');
      action.append(el('small', '', lead), el('b', '', text), icon('next'));
      hint.append(action);
    } else hint.textContent = welcomeHint;
  }
  function replaceBook(data, past) {
    ({ stories, paths, pairs } = reading(first ? ordered : places, caves, data, past));
    clearTrail(); showSource(); showBelow();
    updateOrigins();
  }
  const awaitingRemoval = new WeakSet();
  function removeRecords(event) {
    const control = event.currentTarget;
    if (journal?.unsaved && !awaitingRemoval.has(control)) {
      awaitingRemoval.add(control);
      notify(tr('本页有未另存的内容。再点一次「移除记录」将清空本页。', 'These notes are unsaved. Press “Remove notes” again to clear the page.'));
      setTimeout(() => awaitingRemoval.delete(control), 4800);
      return;
    }
    generation++; query = '';
    leave();
    if (first) { close(); journal.replace(null, 'clear'); addNote.focus({ preventScroll: true }); }
    else {
      replaceBook(null);
      if (open) index(true);
      else start.focus({ preventScroll: true });
    }
    notify(tr('已从本页移除记录。不会改动本机文件。', 'Notes removed from this page. Files are unchanged.'));
  }
  if (pair) { document.body.append(file); showSource(); }
  file.onchange = async () => {
    const selected = file.files?.[0], request = ++generation;
    file.value = '';
    if (!selected) return;
    try {
      if (selected.size > 8 * 1024 * 1024) throw new Error('记录文件过大，请选择配套的 .local.json 文件。');
      const source = JSON.parse(await selected.text());
      if (request !== generation) return;
      loadBook(source);
    } catch (err) {
      if (request === generation) notify(tr(err instanceof SyntaxError ? '无法读取，请选择配套的 .local.json 文件。' : err.message, 'Choose the matching .local.json file.'));
    }
  };
  function recordsControl() {
    const box = el('div', 'fc-source');
    box.append(recordsButton());
    if (!stories) box.append(el('p', '', tr('选择一起生成的 .local.json。文件只在本页读取，请勿转发。', 'Choose the .local.json file made with this page. Keep that file private.')));
    content.append(box);
  }
  if (pair || (first && !personal)) addEventListener('pagehide', () => {
    generation++; query = ''; leave(); close();
    if (first) journal.replace(null, 'clear');
    else replaceBook(null);
  });
  gestures(canvas, orbit, {
    pick(e, node) {
      const f = node?.classList.contains('fc-pin') ? entries[node.dataset.id] : hit(e.clientX, e.clientY, true);
      if (f) {
        if (!call.hidden && story && story.source.f === f) select(f, story.source);
        else select(f);
      }
    },
    hover, leave, home, close() { if (quiet) toggleQuiet(); else close(); }, changed: redraw, stage, anchored: () => !open,
  });
  const observer = new ResizeObserver(measure);
  observer.observe(stage); observer.observe(panel);
  addEventListener('resize', measure);
  start.hidden = hint.hidden = !entries.length;
  if (first && book) journal.replace(book);
  else if (first) synchronize(journal.keys(), null);
  else updateOrigins();
  measure();
  // 只有虚构样例能直接走到某一处。链接只写物件种类和同类序号，不携带查询词、名字和事情编号。
  if (initialName && visit) {
    const match = /^([a-z_]+)(?:\.([1-9]\d?))?$/.exec(visit);
    const dest = match && ordered.filter(f => f.kind === match[1])[Number(match[2] || 1) - 1];
    if (dest) select(dest);
    else if (visit === 'below' && caves.length) below.click();
  }
  return {
    project,
    desk: {
      button, switches, notify, tr, weather: weather.choose,
      // 手机系统返回键优先合起最上层。确认放弃草稿后才销毁输入框。
      back(discard) {
        if (weather.close()) return 'handled';
        if (quiet) { toggleQuiet(); return 'handled'; }
        if (!open) return null;
        if (!discard && content.querySelector('.fc-write input')?.value.trim()) return 'draft';
        close(); return 'handled';
      },
      mute() { if (sound.on) audio.click(); },
      files: () => journal && { keys: journal.keys(), linked: journal.linked },
      saved: text => journal?.saved(text),
      unsaved: () => !!journal?.unsaved || !!content.querySelector('.fc-write input')?.value.trim(),
      records(text) {
        try {
          if (text.length > 8 * 1024 * 1024 || !pair || stories) throw new Error();
          loadBook(JSON.parse(text));
        } catch { notify(tr('记录没有载入，请选择配套的 .local.json。', 'Choose the matching .local.json file.')); }
      },
      park(on) {
        parked = on;
        if (!on) { measure(); return; }
        leave(); toast.hidden = true; weather.close();
        if (sound.on) audio.click();
      },
    },
    ready(ok) {
      if (enabled === ok) return;
      weather.enabled(ok);
      enabled = ok; start.disabled = below.disabled = !ok;
      if (first) addNote.disabled = !ok;
      if (!ok) close();
      project();
    },
  };
}
