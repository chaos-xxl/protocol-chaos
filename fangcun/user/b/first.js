import { firstRecords, firstWorld, placesFor, slotKey } from '../core/first.js';
import { drawingWorld, storiesFor } from '../core/stories.js';

// 入场时记录九处可替换的范围。每次确认一件事，只更新对应物件的坐标和阴影。
// 一次处理静态顶点和合批后的面，拾取、引线、遮挡和真实画面因此共用同一处位置。
export function exchange(world, meshes, renderer) {
  const { slots } = world.first;
  const codes = new Int8Array(world.count), changes = [];
  function range(code, attr, data, start, end) {
    changes.push({ code, attr, data, start, end, saved: data.slice(start, end) });
  }
  slots.forEach(({ start, mid, end }, i) => {
    codes.fill(-1 - i, start, mid);
    codes.fill(i + 1, mid, end);
    range(-1 - i, null, world.pos, start * 9, mid * 9);
    range(i + 1, null, world.pos, mid * 9, end * 9);
  });
  for (const mesh of meshes) {
    const faces = mesh.userData.faces;
    if (!faces) continue;
    const attr = mesh.geometry.attributes.position;
    let last = 0, from = 0;
    for (let k = 0; k <= faces.length; k++) {
      const next = codes[faces[k]] || 0;
      if (next === last) continue;
      if (last) {
        if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
        range(last, attr, attr.array, from * 9, k * 9);
      }
      last = next; from = k;
    }
  }
  let previous;
  return keys => {
    const now = slots.map(s => keys.has(s.key));
    for (const c of changes) {
      const i = Math.abs(c.code) - 1;
      if (previous && previous[i] === now[i]) continue;
      if (now[i] === (c.code > 0)) c.data.set(c.saved, c.start);
      else c.data.fill(0, c.start, c.end);
      if (c.attr) c.attr.needsUpdate = true;
    }
    previous = now;
    renderer.shadowMap.needsUpdate = true;
  };
}

// 只保留本人选过的标题和位置。可自行另存，关闭网页后不从缓存自动恢复。
export function notebook({ first, entries, tr, el, button, show, notify, sync, close, load, pair }) {
  const { theme } = first;
  const kinds = placesFor(theme);
  const keyOf = kind => slotKey(kind);
  const titleOf = kind => entries.find(f => f.kind === kind).word;
  const place = theme === 'forest' ? tr('林谷', 'Valley') : tr('海湾', 'Bay');
  let base = new Set(first.spots.map(s => s.key)), notes = null, request = 0;
  const keys = () => new Set([...base, ...Object.keys(notes || {})]);
  let unsaved = false, linked = !!pair;
  const rows = () => kinds.flatMap(item =>
    (notes?.[keyOf(item)]?.records || []).map(r => ({ item, title: r.title })));

  function replace(data, mode = 'load') {
    request++;
    if (mode === 'clear') base.clear();
    notes = data && Object.keys(data).length ? data : null;
    unsaved = mode === 'edit' && !!notes;
    // 即使物件没换，改过一句话后，旧记录也不再代表这份风景。
    linked = !!pair && mode === 'load';
    sync(keys(), notes);
  }

  function save() {
    const data = { format: 'fangcun-notes-1', theme, notes: rows() };
    const text = JSON.stringify(data, null, 2);
    if (window.__fcDesk) return window.__fcDesk.send('notes', text);
    const file = new Blob([text], { type: 'application/json' });
    const link = el('a');
    link.href = URL.createObjectURL(file); link.download = 'fangcun.notes.local.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    unsaved = false;
    notify(tr('正在另存标题和物件。文件含个人文字，请留在本机。', 'Saving titles and objects. Keep this file private.'));
  }

  function drop(kind, record) {
    const key = keyOf(kind);
    const next = { ...notes }, items = next[key].records.filter(r => r !== record);
    // 删除记录时一并放弃旧序号，避免新位置沿用已经失效的线索。
    for (const k of Object.keys(next)) next[k] = { records: next[k].records };
    if (items.length) next[key] = { records: items };
    else { delete next[key]; base.delete(key); }
    return next;
  }

  function editor(oldKind, oldRecord) {
    const box = el('form', 'fc-write');
    const input = el('input');
    input.type = 'text'; input.autocomplete = 'off'; input.spellcheck = false;
    input.required = true; input.maxLength = Math.max(150, oldRecord?.title.length || 0);
    input.placeholder = tr('比如，周末带相机去拍日出', 'A sunrise walk with my camera');
    input.value = oldRecord?.title || '';
    input.setAttribute('aria-label', tr('留在岛上的一句话', 'One thing to remember'));
    input.onkeydown = e => { if (e.key === 'Escape' && !e.isComposing) close(); };
    const choose = el('div', 'fc-choice'), label = tr('哪件物件和它有关？', 'What goes with it?');
    const explain = el('p', 'fc-explain');
    choose.setAttribute('role', 'group'); choose.setAttribute('aria-label', label);
    const add = button(oldRecord ? tr('换好了', 'Save changes') : tr('放上岛', 'Bring it here'), 'next', null, true, 'fc-confirm');
    add.type = 'submit';
    input.oninput = () => { add.disabled = !input.value.trim(); };
    input.oninput();
    let selected;
    const order = ['post', ...kinds.filter(k => k !== 'post')];
    function select(kind) {
      selected = kind;
      for (const b of choose.children) b.setAttribute('aria-pressed', b.dataset.kind === selected);
      explain.textContent = selected === 'post'
        ? tr('想不到合适的物件，先放进信箱。', 'The mailbox can hold any story.')
        : tr('只有你选的这件物件会和这句话相连。', 'Only the object you choose will carry this note.');
    }
    for (const k of order) {
      const b = button(titleOf(k), k, () => select(k), true);
      b.dataset.kind = k; choose.append(b);
    }
    select(oldKind || 'post');
    box.append(input, el('b', '', label), choose, explain, add);
    box.onsubmit = e => {
      e.preventDefault();
      const title = input.value.trim();
      if (!title) return;
      if (selected === oldKind && title === oldRecord?.title) {
        show(selected, oldRecord, false); return;
      }
      const fresh = !keys().has(keyOf(selected));
      const next = oldRecord ? drop(oldKind, oldRecord) : { ...notes };
      const key = keyOf(selected), records = next[key]?.records || [];
      const item = oldRecord && oldRecord.title === title ? oldRecord : { title };
      next[key] = { ...next[key], records: [...records, item] };
      replace(next, 'edit');
      show(selected, item, fresh);
    };
    return box;
  }

  function files(focusKind) {
    const actions = el('div', 'fc-actions');
    const file = el('input');
    file.type = 'file'; file.accept = '.json,application/json'; file.hidden = true;
    const label = focusKind ? tr('找回小清单', 'Load saved notes') : tr('导入小清单', 'Import notes');
    const read = button(label, 'file', () => file.click(), true, 'fc-import');
    file.onchange = async () => {
      const f = file.files?.[0], id = ++request;
      file.value = '';
      if (!f) return;
      try {
        if (f.size > 8 * 1024 * 1024) throw new Error();
        const source = JSON.parse(await f.text());
        if (id !== request || !actions.isConnected) return;
        if (source?.format === 'fangcun-local-1') {
          if (!pair) throw new Error();
          if (notes) return notify(tr('已有内容，请先保存小清单并清空本页，再载入配套记录。', 'Save your current notes and clear the page before loading a paired file.'));
          load(source); return;
        }
        const records = firstRecords(source);
        if (!records.length) throw new Error();
        const w = firstWorld(records, { theme });
        // 从物件特写找回时，只接住包含这件物品的清单。通用导入仍可往岛上添新东西。
        if (focusKind && ((source.theme && source.theme !== theme) || !w.first.spots.some(s => s.kind === focusKind)))
          return notify(tr('这份清单和这里对不上，岛上没有变化。', 'These notes do not match this spot. Nothing changed.'));
        const all = storiesFor(w, records);
        const next = { ...notes };
        const added = [];
        for (const { key, kind } of drawingWorld(w).first.spots) {
          const before = next[key]?.records || [];
          const incoming = all[key]?.records.filter(r => !before.some(v => v.title === r.title)) || [];
          if (incoming.length) {
            next[key] = { ...next[key], records: [...before, ...incoming] };
            added.push({ kind, entry: incoming[0] });
          }
        }
        if (!added.length) return notify(tr('这些事已经在岛上了。', 'These notes are already here.'));
        const target = added.find(item => item.kind === focusKind) || added[0];
        const saved = !notes && source.format === 'fangcun-notes-1' && source.theme === theme;
        replace(next, saved ? 'restore' : 'edit');
        show(target.kind, target.entry);
      } catch {
        if (id === request) notify(tr('请选有效的小清单或配套记录。已有内容未变。', 'Choose a matching notes file. Your island was left untouched.'));
      }
    };
    actions.append(file, read);
    if (notes && !focusKind) actions.append(button(tr('保存小清单', 'Save notes'), 'save', save, true, 'fc-export'));
    return actions;
  }
  function tools(f, record, write) {
    const tools = el('div', 'fc-actions');
    if (notes?.[keyOf(f.kind)]?.records.includes(record)) {
      tools.append(button(tr('换件物件', 'Edit note'), '', () => write(f.kind, record), true, 'fc-edit'));
      tools.append(button(tr('撤回这件', 'Remove'), '', () => {
        close(); replace(drop(f.kind, record), 'edit');
        notify(tr('已从本页撤回。', 'Removed from this page.'));
      }, true, 'fc-undo'));
      tools.append(button(tr('保存小清单', 'Save notes'), '', save, true, 'fc-export'));
    }
    return tools;
  }
  return {
    keys, place, files, tools, editor, replace,
    saved(text) {
      if (text === JSON.stringify({ format: 'fangcun-notes-1', theme, notes: rows() }, null, 2)) unsaved = false;
    },
    get unsaved() { return unsaved; },
    get linked() { return linked; },
  };
}
