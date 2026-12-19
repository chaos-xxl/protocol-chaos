import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { firstWorld, firstRecords } from '../core/first.js';
import { packIsland } from '../core/island.js';

const cli = fileURLToPath(new URL('../fangcun.mjs', import.meta.url));
const rpc = (id, method, params) => JSON.stringify({ jsonrpc: '2.0', id, method, params });
const _meta = { 'io.modelcontextprotocol/protocolVersion': '2026-07-28', 'io.modelcontextprotocol/clientCapabilities': {} };
const invoke = (id, args) => rpc(id, 'tools/call', { _meta, name: 'show_island', arguments: args });

function session(t) {
  const cwd = fs.mkdtempSync(join(tmpdir(), 'fc-picture-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  function run(lines, args = [], expected = 0) {
    const p = spawnSync(process.execPath, [cli, 'mcp', ...args], {
      cwd, input: lines.join('\n') + '\n', encoding: 'utf8', timeout: 20000, maxBuffer: 4000000,
      env: { ...process.env, HOME: cwd, FANGCUN_DATA: cwd },
    });
    assert.equal(p.status, expected, p.stderr);
    if (expected !== 0) { assert.equal(p.stdout, ''); assert.ok(!p.stderr.includes(cwd)); return; }
    assert.equal(p.stderr, '');
    const rows = p.stdout.trim().split('\n').map(s => JSON.parse(s));
    assert.ok(rows.every(r => r.jsonrpc === '2.0' && ('id' in r)));
    const byId = new Map(rows.map(r => [r.id, r]));
    assert.equal(rows.length, byId.size);
    return byId;
  }
  return { cwd, run };
}

test('对话小图 · 旧客户端握手，新客户端可直接调用。错误、取消和后续请求互不干扰', t => {
  const { cwd, run } = session(t);
  const result = run([
    rpc(1, 'server/discover', { _meta }),
    rpc(2, 'tools/list', { _meta: { ..._meta, 'io.modelcontextprotocol/protocolVersion': 'future' } }),
    rpc(3, 'tools/list', { _meta: {} }),
    rpc(4, 'initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'cli', version: '1' } }),
    rpc(undefined, 'notifications/initialized'), rpc(5, 'tools/list'),
    invoke(6, { piece: 'dog' }), rpc(undefined, 'notifications/cancelled', { requestId: 6 }),
    rpc('七', 'ping'), 'x'.repeat(65537), rpc(8, 'tools/list', { _meta }),
  ]);
  assert.equal(result.get(1).result.resultType, 'complete');
  assert.ok(result.get(1).result.supportedVersions.includes('2026-07-28'));
  assert.equal(result.get(2).error.code, -32022);
  assert.equal(result.get(3).error.code, -32602);
  assert.equal(result.get(4).result.protocolVersion, '2025-11-25');
  assert.deepEqual(result.get(5).result.tools, result.get(8).result.tools);
  assert.equal(result.get(5).result.tools.length, 1);
  assert.equal(result.get(5).result.tools[0].annotations.readOnlyHint, true);
  assert.equal(result.has(6), false);
  assert.deepEqual(result.get('七').result, {});
  assert.equal(result.get(null).error.code, -32600);
  assert.deepEqual(fs.readdirSync(cwd), []);
});

test('对话小图 · 只接受列明的选项。不能借助对话更换文件、保存或发送文字', t => {
  const { run } = session(t);
  const tests = [{ file: 'a.island' }, { url: 'https://example.org' }, { title: '不接受这句话' },
    { weather: 'other' }, { piece: 'surfboard', theme: 'forest' }, { piece: 'cat', angle: 90 }, { angle: '90' }];
  const rows = run(tests.map((o, i) => invoke(i, o)));
  for (const { result } of rows.values()) {
    assert.ok(result.isError);
    assert.ok(!JSON.stringify(result).includes('不接受这句话'));
    assert.equal(result.content.length, 1);
  }
});

test('对话小图 · 明确选过的岛才带入。试摆不保存，小图不带配对码或记录', async t => {
  const { cwd, run } = session(t);
  const pair = randomUUID();
  const world = firstWorld(firstRecords([{ item: 'camera', title: '别带走这个标题' }]));
  const text = await packIsland(world, { pair });
  fs.writeFileSync(join(cwd, 'sample.island'), text);
  fs.writeFileSync(join(cwd, 'snapshot.json'), '故意破损的本机快照，不能自动读取。');
  const demo = run([invoke(1, { piece: 'camera' })]);
  assert.match(demo.get(1).result.content[0].text, /虚构.*未保存/);
  const rows = run([invoke(1, { piece: 'camera' }), invoke(2, { piece: 'tent' }), invoke(3, { theme: 'forest' }),
    invoke(4, {}), invoke(5, { angle: 90, weather: 'snow' }), invoke(6, {})], ['--island', 'sample.island']);
  const caption = i => rows.get(i).result.content[0].text;
  const png = i => rows.get(i).result.content[1].data;
  assert.match(caption(1), /已选.*相机近景/);
  assert.equal(png(1), demo.get(1).result.content[1].data);
  assert.match(caption(2), /试摆/);
  assert.ok(rows.get(3).result.isError);
  assert.equal(png(4), png(6));
  assert.notEqual(png(4), png(5));
  assert.equal(Buffer.from(png(4), 'base64').readUInt32BE(16), 512);
  const wire = JSON.stringify([...rows]);
  for (const word of [pair, '别带走', 'sample.island', '故意破损']) assert.ok(!wire.includes(word));
  assert.equal(fs.readFileSync(join(cwd, 'sample.island'), 'utf8'), text);
  assert.deepEqual(fs.readdirSync(cwd).sort(), ['sample.island', 'snapshot.json']);
});

test('对话小图 · 记录、额外属性和错误路径即使手选也拒绝，不退回默认岛', async t => {
  const { cwd, run } = session(t);
  const text = await packIsland(firstWorld([]));
  fs.writeFileSync(join(cwd, 'invalid.island'), text.replace('{', '{"title":"私有字段",'));
  fs.writeFileSync(join(cwd, 'sample.local.json'), text);
  for (const file of ['invalid.island', 'missing.island', 'sample.local.json'])
    run([invoke(1, {})], ['--island', join(cwd, file)], 1);
  run([invoke(1, {})], ['--input', 'snapshot.json'], 1);
});
