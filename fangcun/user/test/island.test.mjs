// 只用仓库自带样例。跨设备文件中只保留能被本地渲染器解释的字段。
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { packIsland, readIsland, MAX_ISLAND } from '../core/island.js';
import { exhibits } from '../core/exhibits.js';
import { firstRecords, firstWorld } from '../core/first.js';
import { drawingWorld } from '../core/stories.js';
import { buildWorld, landmarks } from '../core/world.js';
import { exported, saveGroup } from '../core/local.mjs';

const file = path => fileURLToPath(new URL('../' + path, import.meta.url));
const open = path => fs.readFileSync(file(path), 'utf8');

test('桌角 · 八个公开样例只传编号，装回内置物件后的每个顶点和材质编号一致', async () => {
  const found = new Set();
  for (const name of ['diver', 'ranger', 'cafe', 'gardener', 'illustrator', 'newmom', 'runner', 'skier']) {
    const source = JSON.parse(open('examples/' + name + '/world.json'));
    const input = drawingWorld(source);
    const files = {}, original = new Map(), builtIn = new Map();
    for (const it of landmarks(input)) {
      const path = 'examples/' + name + '/user/items/' + it.name + '.js';
      files[it.name] = open(path);
      original.set(it.name, await import(new URL('../' + path, import.meta.url)));
    }
    const text = await packIsland(input, { items: files });
    assert.ok(text.length < 2400);
    assert.ok(!text.includes('eventIds') && !text.includes('title') && !text.includes('export '));
    const { world, stock } = readIsland(text);
    for (const [i, code] of stock.entries()) {
      assert(Number.isInteger(code));
      found.add(code);
      const [example, shape] = exhibits[code][0].split('/');
      assert.equal(name, example);
      assert.ok(!text.includes(shape));
      builtIn.set('shape_' + i, original.get(shape));
    }
    const a = buildWorld(input, { items: original }).scene;
    const b = buildWorld(world, { items: builtIn }).scene;
    assert.equal(a.count, b.count);
    assert.deepEqual(a.pos, b.pos);
    assert.deepEqual(a.mat, b.mat);
    assert.deepEqual(a.features, b.features);
  }
  assert.equal(found.size, exhibits.length);
});

test('桌角 · 自定义地标只保留模板，禁止额外字段、脚本、身份信息、超大文件和未知引用', async () => {
  const w = JSON.parse(open('examples/diver/world.json'));
  const item = landmarks(w)[0];
  item.name = 'personal_marker'; item.category = 'tower';
  const text = await packIsland(w, { items: { personal_marker: 'export default function privateCode() {}' } });
  assert(!/personal_marker|privateCode/.test(text));
  const parsed = readIsland(text);
  assert.deepEqual(parsed.stock, [null, null]);
  assert.equal(landmarks(parsed.world)[0].category, 'tower');
  const mutate = change => {
    const p = JSON.parse(text);
    change(p);
    assert.throws(() => readIsland(JSON.stringify(p)), /\.island/);
  };
  mutate(p => { p.items = { code: 'custom' }; });
  mutate(p => { p.world.regions[0].title = '不要带走这句'; });
  mutate(p => { p.pair = '随意命名'; });
  mutate(p => { p.stock[0] = exhibits.length; });
  mutate(p => { p.world.seed = -1; });
  mutate(p => { p.world.regions[0].count = Number.MAX_SAFE_INTEGER; });
  mutate(p => { landmarks(p.world)[0].name = '../x'; });
  mutate(p => { landmarks(p.world)[0].kind = 'unexpected'; });
  assert.throws(() => readIsland(' '.repeat(MAX_ISLAND) + text));
  assert.throws(() => readIsland('{"format":"fangcun-local-1"}'));
});

test('桌角 · 起步场景的配对码可留，标题和私人编号不随岛走', async () => {
  const pair = randomUUID();
  const w = firstWorld(firstRecords([{ title: '本周去山上', id: 'behind-the-hill', item: 'bike' }]), { theme: 'forest' });
  const text = await packIsland(w, { pair });
  const parsed = readIsland(text);
  assert.equal(parsed.pair, pair);
  assert(!/本周去山上|behind-the-hill/.test(text));
  assert.equal(parsed.world.first.spots[0].kind, 'bike');
  assert.equal(await packIsland(parsed.world, { pair }), text);
});

test('桌角 · 往事数量仅随配对文件传递，拒绝其他类型和额外记录字段，兼容旧文件', async () => {
  const pair = randomUUID(), world = JSON.parse(open('examples/diver/world.json'));
  const legacy = readIsland(await packIsland(world, { pair }));
  assert.equal(legacy.rooms, undefined);
  for (const rooms of [0, 1, 2, 3]) {
    const saved = readIsland(await packIsland(world, { pair, rooms }));
    assert.deepEqual(saved, { ...legacy, rooms });
  }
  for (const rooms of [-1, 4, 1.5, true, false, null, '2', [1], { title: '不能带走' }]) {
    assert.throws(() => readIsland(JSON.stringify({ ...legacy, rooms })), /\.island/);
    await assert.rejects(packIsland(world, { pair, rooms }), /\.island/);
  }
  assert.throws(() => readIsland(JSON.stringify({ ...legacy, pair: undefined, rooms: 0 })), /\.island/);
  assert.throws(() => readIsland(JSON.stringify({ ...legacy, coverage: { rooms: 1, keys: ['id'] } })), /\.island/);
});

test('桌角 · 准备输出失败时不留下半套网页和记录', t => {
  const root = fs.mkdtempSync(join(tmpdir(), 'fc-bundle-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const a = join(root, 'a'), b = join(root, 'b');
  fs.writeFileSync(a, 'original');
  fs.mkdirSync(b);
  assert.throws(() => saveGroup([[a, 'new'], [b, 'other']]));
  assert.equal(fs.readFileSync(a, 'utf8'), 'original');
  assert.deepEqual(fs.readdirSync(root).sort(), ['a', 'b']);
});

test('桌角 · 显式开关才另存桌面数据，错名文件保留原样', {
  skip: !fs.existsSync(file('dist/fangcun.js')) && !fs.existsSync(file('../viewer/node_modules/three')),
}, t => {
  const root = fs.mkdtempSync(join(tmpdir(), 'fc-desktop-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const notes = join(root, 'notes.json'), island = join(root, 'home.island'), html = join(root, 'home.html');
  fs.writeFileSync(notes, JSON.stringify(['昨晚的星星']));
  const run = (...args) => spawnSync(process.execPath, [file('fangcun.mjs'), '--input', notes, '--explore', '--out', html, ...args],
    { env: { ...process.env, HOME: root, FANGCUN_DATA: root }, cwd: root, encoding: 'utf8' });
  assert.equal(run().status, 0);
  assert(!fs.existsSync(island));
  const pair = exported(html).pair;
  fs.writeFileSync(island, 'keep');
  assert.equal(run('--desktop').status, 1);
  assert.equal(fs.readFileSync(island, 'utf8'), 'keep');
  assert.equal(exported(html).pair, pair);
  fs.unlinkSync(island);
  assert.equal(run('--desktop').status, 0);
  const saved = readIsland(fs.readFileSync(island, 'utf8'));
  assert.equal(saved.pair, exported(html).pair);
  assert.equal(saved.rooms, 0);
  assert.equal(saved.pair, JSON.parse(fs.readFileSync(join(root, 'home.local.json'), 'utf8')).pair);
});
test('桌角 · 手捏和手绘可带到其他设备，默认画风省略字段，拒绝自定义内容', async () => {
  const world = firstWorld([], { theme: 'bay' });
  const plain = await packIsland(world);
  assert.equal(await packIsland(world, { look: 'clay' }), plain);
  for (const look of ['paper', 'soft']) {
    const data = readIsland(await packIsland(world, { look }));
    assert.equal(data.look, look);
    assert.deepEqual(data.world, readIsland(plain).world);
  }
  for (const look of ['unknown', null, {}, true, 1, ['paper']]) {
    assert.throws(() => readIsland(JSON.stringify({ ...JSON.parse(plain), look })));
    await assert.rejects(() => packIsland(world, { look }));
  }
});
