import test from 'node:test';
import assert from 'node:assert/strict';
import { notebook } from '../b/first.js';
import { slotKey, placesFor } from '../core/first.js';

// 只模拟编辑器用到的控件。文件内容来自测试本身。
function editor() {
  const el = () => ({
    children: [], dataset: {}, isConnected: true, setAttribute() {},
    append(...xs) { this.children.push(...xs); },
  });
  const view = {};
  const book = notebook({
    first: { theme: 'bay', spots: [{ key: slotKey('camera') }] },
    entries: placesFor('bay').map(kind => ({ kind, word: kind })),
    tr: s => s, pair: 'pair', el, button: el, close() {},
    notify(message) { view.message = message; },
    show(kind, record) { view.kind = kind; view.record = record; },
    sync(keys, notes) { view.keys = keys; view.notes = notes; },
  });
  async function read(kind, notes, theme = 'bay') {
    const input = book.files(kind).children[0];
    input.files = [new File([JSON.stringify({ format: 'fangcun-notes-1', theme, notes })], 'test.json')];
    await input.onchange();
  }
  function edit(kind, old, title) {
    const form = book.editor(kind, old);
    form.children[0].value = title;
    form.onsubmit({ preventDefault() {} });
  }
  return { book, view, read, edit };
}

test('回岛 · 找回时停在选中的物件，错误主题或缺失该物件不改动本页', async () => {
  const { book, view, read } = editor();
  const camera = { item: 'camera', title: '天亮去拍海' }, post = { item: 'post', title: '寄一封信' };
  await read('camera', [post]);
  await read('camera', [camera], 'forest');
  assert.equal(view.kind, undefined);
  assert.deepEqual([...book.keys()], [slotKey('camera')]);
  await read('post', [camera, post]);
  assert.equal(view.kind, 'post');
  assert.equal(view.record.title, post.title);
  assert.equal(book.linked, false);
  assert.equal(book.unsaved, false);
  await read(null, [{ item: 'bike', title: '修车' }]);
  assert.equal(book.unsaved, true);
  assert.equal(book.keys().size, 3);
});

test('回岛 · 原样确认保留配对，改写标题即解除，另存小清单也不会恢复旧配对', () => {
  const { book, view, edit } = editor();
  const record = { title: '海边' }, key = slotKey('camera');
  book.replace({ [key]: { records: [record] } });
  edit('camera', record, '海边');
  assert(book.linked && !book.unsaved);
  edit('camera', record, '海边日出');
  assert(!book.linked && book.unsaved);
  assert.equal(view.notes[key].records[0].title, '海边日出');
  book.saved('旧内容');
  assert(book.unsaved);
  book.saved(JSON.stringify({ format: 'fangcun-notes-1', theme: 'bay', notes: [{ item: 'camera', title: '海边日出' }] }, null, 2));
  assert(!book.unsaved && !book.linked);
  book.replace(null, 'clear');
  assert.equal(book.keys().size, 0);
});
