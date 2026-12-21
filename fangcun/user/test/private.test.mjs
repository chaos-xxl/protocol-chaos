// 只用程序编的测试记录，临时接管所有数据目录。即使测试 --open 也不打开浏览器。
import test from 'node:test';
import assert from 'node:assert/strict';
import { realpathSync, existsSync, writeFileSync, readFileSync, mkdtempSync, rmSync, statSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadWorld } from '../web/load.js';
import { exported } from '../core/local.mjs';
import { openStories } from '../core/stories.js';
import { featuresOf } from '../b/features.js';
import { reading, underground } from '../b/below.js';
import { firstStory } from '../b/origins.js';

const cli = fileURLToPath(new URL('../fangcun.mjs', import.meta.url));
const ready = existsSync(new URL('../dist/fangcun.js', import.meta.url)) || existsSync(new URL('../../viewer/node_modules/three', import.meta.url));
const runTest = (name, fn) => test(name, { skip: !ready }, fn);
const one = { id: 'fiction-id-166', title: '周六去白沙港等雾散', item: 'camera', progress: { text: '带那条橙色相机带' } };
function setup(t) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'fc-owner-')));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = name => join(dir, name);
  const save = (name, data) => writeFileSync(file(name), JSON.stringify(data));
  const read = name => readFileSync(file(name), 'utf8');
  const page = name => exported(file(name));
  const run = (args, status = 0) => {
    const launch = args.includes('--open');
    const env = { ...process.env, HOME: dir, FANGCUN_DATA: dir };
    if (launch) {
      assert.notEqual(process.platform, 'win32');
      // PATH 里只有这一个记录器，命令既不会访问桌面，也不会调用浏览器或系统钥匙串。
      env.PATH = dir;
      writeFileSync(file(process.platform === 'darwin' ? 'open' : 'xdg-open'), '#!/bin/sh\nprintf "%s" "$1" > "$HOME/target"\n', { mode: 0o700 });
    }
    const child = spawnSync(process.execPath, [cli, ...args], { cwd: dir, env, encoding: 'utf8' });
    assert.equal(child.status, status, child.stderr.slice(0, 500));
    return child.stdout + child.stderr;
  };
  return { file, save, read, run, page };
}

// 用和网页相同的读取入口。地址中出现样例名时仍然只读自己的导出文件。
async function open(data) {
  const old = { document: globalThis.document, window: globalThis.window };
  globalThis.document = { getElementById(id) { assert.equal(id, 'fangcun-data'); return { textContent: JSON.stringify(data) }; } };
  globalThis.window = {};
  try { return await loadWorld('/examples/diver/', { withStories: true, editable: true }); }
  finally { for (const [k, v] of Object.entries(old)) if (v === undefined) delete globalThis[k]; else globalThis[k] = v; }
}

runTest('私人版 · 一句话也能首次打开和重开。风景、桌角、默认导出与地形均不带明文记录', async t => {
  const { file, save, run, page, read } = setup(t);
  const input = ['--input', 'notes.json', '--out', 'sea.html'];
  save('notes.json', [one]);
  const log = run([...input, '--private', '--desktop']);
  assert.match(log, /地上 1 处 · 地下 0 件往事 · 0 条近况/);
  const mine = page('sea.private.html'), plain = page('sea.html');
  assert.equal(mine.personal.format, 'fangcun-local-1');
  assert.deepEqual(mine.world, plain.world);
  assert.ok(!plain.pair && !plain.coverage && !plain.personal && !existsSync(file('sea.local.json')));
  assert.match(read('sea.private.html'), /私人版 · 请勿转发/);
  assert.doesNotMatch(read('sea.private.html'), /fiction-id-166|橙色相机带/);
  for (const f of ['sea.html', 'sea.island']) assert.doesNotMatch(read(f), /白沙港等雾散|fiction-id-166|橙色相机带/);
  if (process.platform !== 'win32') assert.equal(statSync(file('sea.private.html')).mode & 0o077, 0);
  for (let i = 0; i < 2; i++) {
    const { scene, stories, past, fictional, personal } = await open(page('sea.private.html'));
    assert.ok(personal && !fictional);
    const { entries } = featuresOf(scene);
    const { paths } = reading(entries, [], stories, past);
    assert.equal(firstStory(entries, paths).record.title, one.title);
  }
  const sharing = await open(plain);
  assert.ok(sharing.scenery && !sharing.stories);
  await assert.rejects(open({ ...mine, edition: 'different' }), /不匹配/);
  run([...input, '--private', '--summaries']);
  assert.match(read('sea.private.html'), /橙色相机带/);
  assert.doesNotMatch(read('sea.html'), /橙色相机带/);
});

runTest('私人版 · 选择打开时指向本人文件。切回风景只清理能核实的同组副本', t => {
  const { file, save, read, run, page } = setup(t);
  const args = ['--input', 'notes.json', '--out', '小岛.html'];
  save('notes.json', [one]);
  const launch = process.platform === 'win32' ? [] : ['--open'];
  run([...args, '--private', '--explore', ...launch]);
  if (launch.length) assert.equal(read('target'), file('小岛.private.html'));
  const old = JSON.parse(read('小岛.local.json'));
  const before = page('小岛.html');
  assert.equal(before.pair, old.pair);
  assert.deepEqual(before.coverage, { keys: Object.keys(old.stories), sites: 1, rooms: 0, notes: 0 });
  assert.ok(!before.personal);
  assert.doesNotMatch(JSON.stringify(before), /白沙港等雾散|fiction-id-166|橙色相机带|eventIds|progress|stories/);
  save('notes.json', [{ ...one, title: '改到周日去灯塔' }]);
  run([...args, '--private', '--explore']);
  assert.throws(() => openStories(old, page('小岛.html').pair), /不匹配/);
  assert.doesNotMatch(read('小岛.private.html'), /白沙港等雾散/);
  const report = run([...args, ...launch]);
  if (launch.length) assert.equal(read('target'), file('小岛.html'));
  assert.match(report, /已移除上次.*私人版/);
  assert.ok(!existsSync(file('小岛.private.html')) && !existsSync(file('小岛.local.json')));
  assert.ok(!page('小岛.html').pair && !page('小岛.html').edition);
});

runTest('私人版 · 无关同名文件、软链接和输入文件都不被覆盖，部分授权不产生半套结果', t => {
  const { file, save, read, run } = setup(t);
  const args = ['--input', 'mine.json', '--out', 'a.html', '--private'];
  save('mine.json', [one]); save('a.private.html', '保留原件');
  run(args, 1);
  assert.equal(read('a.private.html'), '"保留原件"');
  assert.ok(!existsSync(file('a.html')));
  rmSync(file('a.private.html'));
  if (process.platform !== 'win32') {
    symlinkSync(file('mine.json'), file('a.private.html'));
    run(args, 1); rmSync(file('a.private.html'));
    assert.deepEqual(JSON.parse(read('mine.json')), [one]);
  }
  run(args);
  const old = read('a.private.html'), plain = read('a.html');
  save('mine.json', { events: [one], next: 'more' });
  run(args, 1);
  assert.equal(read('a.private.html'), old);
  assert.equal(read('a.html'), plain);
  run(['--input', 'a.private.html', '--out', 'a.html', '--private'], 1);
  run(['--out', 'a.private.html'], 1);
  assert.equal(read('a.private.html'), old);
});

runTest('私人版 · 错用另一份快照时报告零条并保留原网页。明确清空的记录不再残留', t => {
  const { file, save, read, run } = setup(t);
  save('snapshot.json', { version: 'demo', events: [one] });
  run(['--private']);
  const before = read('fangcun.private.html');
  save('wrong.json', { version: 'demo', events: [{ ...one, id: 'other' }] });
  const error = run(['--world', 'world.auto.json', '--records', 'wrong.json', '--private'], 3);
  assert.match(error, /地上 0 处/);
  assert.match(error, /没有找到可核对的来源/);
  assert.equal(read('fangcun.private.html'), before);
  save('snapshot.json', { version: 'cleared', events: [] });
  assert.match(run(['--private'], 3), /只生成起步风景/);
  assert.ok(!existsSync(file('fangcun.private.html')));
  assert.doesNotMatch(read('fangcun.html'), /白沙港等雾散/);
});

runTest('私人版 · 编号相同、版本不同的两份记录不能混用，版本 0 也要核对', t => {
  const { save, read, run } = setup(t);
  save('snapshot.json', { version: 0, events: [one] });
  run(['--private']);
  const before = read('fangcun.private.html');
  save('unrelated.json', { version: 1, events: [{ ...one, title: '另一份同号记录' }] });
  const log = run(['--private', '--world', 'world.auto.json', '--records', 'unrelated.json'], 1);
  assert.match(log, /版本不匹配/);
  assert.equal(read('fangcun.private.html'), before);
});

runTest('私人版 · 虚构行程里的地标、地下旧事和文字边界一起经过导出和首屏载入', async t => {
  const { save, run, page, read } = setup(t);
  const rows = [
    ['root-id', '去罗马看古迹'], ['trip-id', '预约斗兽场的早场', 'root-id'],
    ['a-id', '找回旧车票', 'trip-id'], ['b-id', '修复旧照片', 'trip-id'], ['c-id', '画一张老地图', 'trip-id'],
    ['d-id', '另一本相册', 'trip-id'], ['no-id', '这行没有授权', 'trip-id'],
  ].map(([id, title, parent], i) => ({ id, title, state: i > 1 ? 'dormant' : 'active', parents: parent ? [parent] : [],
    progress: { text: title + '</script><em>纸上有字</em>' }, allowed: i !== 6 }));
  const judgement = { repositoryVersion: 'demo', tones: { 'root-id': 'street' },
    items: { 'trip-id': [{ kind: 'landmark', category: 'ruin', name: 'ruins', label: '斗兽场' }] },
    keepsakes: [{ from: 'trip-id', to: 'no-id' }, { from: 'trip-id', to: 'd-id', question: '不接受的引导词' }] };
  save('snapshot.json', { version: 'demo', events: rows });
  save('judgement.json', judgement);
  const report = run(['--private', '--summaries', '--explore', '--desktop']);
  const plain = page('fangcun.html'), mine = page('fangcun.private.html');
  for (const f of ['fangcun.html', 'fangcun.island']) assert.doesNotMatch(read(f), /预约斗兽场|一本相册|纸上有字|trip-id/);
  for (const f of ['fangcun.local.json', 'fangcun.private.html']) assert.doesNotMatch(read(f), /这行没有授权|不接受的引导词|trip-id/);
  assert.doesNotMatch(read('fangcun.private.html'), /<em>纸上有字/);
  const { scene, stories, past } = await open(mine);
  const { entries } = featuresOf(scene);
  const top = entries.slice();
  const caves = underground(entries, { rooms: [0, 1, 2].map(key => ({ key, s: 1, u: 1, level: 0 })) }, zh => zh);
  const { paths, pairs } = reading(entries, caves, stories, past);
  assert.equal(paths.at(top.find(f => f.kind === 'landmark')).record.title, rows[1].title);
  assert.equal(pairs.length, 3);
  assert.equal(pairs[0].source.record.title, rows[1].title);
  assert.equal(paths.at(caves[0]).record.title, '另一本相册');
  assert.equal(paths.at(caves[0]).record.summary, rows[5].progress.text);
  assert.equal(plain.coverage.sites, top.filter(f => paths.at(f)).length);
  assert.match(report, new RegExp('地上 ' + plain.coverage.sites + ' 处 · 地下 3 件往事'));
  save('judgement.json', { ...judgement, repositoryVersion: 'stale' });
  assert.match(run(['--private']), /已改为自动查找/);
  assert.notEqual(page('fangcun.private.html').personal.memories[0].past.title, '另一本相册');
});
