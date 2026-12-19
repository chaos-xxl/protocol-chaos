// 由本机宿主发来的操作只有固定几种。测试不打开浏览器，也不读取磁盘里的岛。
import test from 'node:test';
import assert from 'node:assert/strict';
import { prepare } from './boot.js';
import { readIsland, packIsland } from '../user/core/island.js';
import { firstWorld } from '../user/core/first.js';

async function shell(t, platform, input = '') {
  const script = {}, messages = [], calls = [];
  const port = {
    postMessage(s) {
      if (s === 'ready') window.__fcDesk.receive('start', input);
      else messages.push(s);
    },
    addEventListener(event, handler) { this.notify = s => handler({ data: s }); },
  };
  globalThis.document = { getElementById(name) { assert.equal(name, 'fangcun-data'); return script; } };
  globalThis.window = platform === 'android' ? { Fangcun: port } :
    platform === 'windows' ? { chrome: { webview: port } } : { webkit: { messageHandlers: { [platform === 'ios' ? 'corner' : 'harbor']: port } } };
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  await prepare([]);
  const { receive, phone } = window.__fcDesk;
  assert.equal(window.__fcDesk.platform, platform);
  assert.equal(phone, platform === 'android' || platform === 'ios');
  const dispatch = (job, value) => port.notify ? port.notify(value ? job + '\n' + value : job) : receive(job, value);
  const host = window.islandHost = {
    weather(value) { calls.push(value); },
    records(text) { this.notes = text; },
    back(discard) { return discard ? 'handled' : 'draft'; },
    unsaved() { return !!this.dirty; },
    stats() { return { weather: 'rain', notes: this.notes }; },
    exportData: async () => script.textContent,
  };
  window.__fcB = { card(scale, widget) {
    assert.equal(scale, .5); assert.equal(widget, true);
    return ['one', 'two', 'three'];
  } };
  return { script, dispatch, calls, messages, host };
}

for (const platform of ['mac', 'windows', 'android', 'ios']) {
  test(platform + ' · 换岛先核对绘图数据，保护本次编辑', async t => {
    const { script, dispatch, calls, messages, host } = await shell(t, platform, '{"format":"made-up","title":"草稿"}');
    assert.deepEqual(messages.splice(0), ['invalid']);
    const bay = script.textContent;
    assert.equal(readIsland(bay).world.first.theme, 'bay');
    const forest = await packIsland(firstWorld([], { theme: 'forest' }), { look: 'soft' });
    dispatch('start', forest);
    assert.equal(script.textContent, bay);
    dispatch('open', JSON.stringify({ ...JSON.parse(forest), title: '超出约定' }));
    assert.equal(messages.shift(), 'invalid');
    host.dirty = true;
    dispatch('closing'); dispatch('open', forest);
    assert.deepEqual(messages.splice(0), ['dirty', 'confirm\n' + forest]);
    host.dirty = false;
    dispatch('open', forest); dispatch('closing');
    assert.deepEqual(messages.splice(0), ['switch\n' + forest, 'closed']);
    dispatch('weather', 'made-up'); dispatch('weather', 'snow');
    assert.deepEqual(calls, ['snow']);
  });
  test(platform + ' · 桌面组件只接收风景和三帧天气', async t => {
    const { messages, dispatch, script } = await shell(t, platform);
    dispatch('records', '只在当前窗口出现的文字');
    dispatch('widget');
    await new Promise(resolve => setImmediate(resolve));
    if (platform !== 'android' && platform !== 'ios') return assert.deepEqual(messages, []);
    const [packet] = messages;
    assert.ok(packet.startsWith('snapshot\n'));
    assert.deepEqual(JSON.parse(packet.slice(9)), { island: script.textContent, weather: 'rain', pictures: ['one', 'two', 'three'] });
    dispatch('back'); dispatch('discard');
    assert.deepEqual(messages.slice(1), ['draft']);
  });
}
