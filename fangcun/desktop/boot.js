// 这段只打进本地小窗。宿主传入的数据经过相同校验，不能替换本页的脚本。
import { firstWorld } from '../user/core/first.js';
import { packIsland, readIsland } from '../user/core/island.js';

export async function prepare(exhibits) {
  const apple = window.webkit?.messageHandlers;
  const win = window.chrome?.webview, android = window.Fangcun;
  const platform = apple?.harbor ? 'mac' : apple?.corner ? 'ios' : win ? 'windows' : android ? 'android' : 'test';
  const phone = platform === 'android' || platform === 'ios';
  const bridge = apple?.harbor || apple?.corner || win || android;
  const send = (job, data = '') => bridge?.postMessage(data === '' ? job : job + '\n' + data);
  const starter = theme => packIsland(firstWorld([], { theme }));
  const fallback = await starter('bay');
  let begin, started = false;
  const opened = new Promise(resolve => { begin = resolve; });
  function receive(job, text = '') {
    if (job === 'start' && !started) {
      started = true;
      try { begin(readIsland(text || fallback)); }
      catch { send('invalid'); begin(readIsland(fallback)); }
      return;
    }
    const host = window.islandHost;
    if (!host) return;
    switch (job) {
      case 'open':
        try {
          const data = readIsland(text);
          send(host.unsaved() ? 'confirm' : 'switch', JSON.stringify(data));
        } catch { send('invalid'); }
        break;
      case 'bay': case 'forest':
        starter(job).then(value => receive('open', value));
        break;
      case 'pin': host.exportData().then(value => send('pin', value)).catch(() => send('invalid')); break;
      case 'fold': host.small(true); break;
      case 'expand': host.small(false); break;
      case 'sleep': host.active(false); break;
      case 'wake': host.active(true); break;
      case 'rain': case 'gust': host.action(job); break;
      case 'weather':
        if (['sun', 'rain', 'snow'].includes(text)) host.weather(text);
        break;
      case 'widget':
        if (!phone) break;
        host.exportData().then(island => {
          const weather = host.stats().weather;
          const pictures = window.__fcB.card(.5, true);
          send('snapshot', JSON.stringify({ island, weather, pictures }));
        }).catch(() => send('invalid'));
        break;
      case 'records': host.records(text); break;
      case 'saved': host.saved(text); break;
      case 'size': host.resize(); break;
      case 'back': send(host.back(false)); break;
      case 'discard': host.back(true); break;
      case 'closing': send(host.unsaved() ? 'dirty' : 'closed'); break;
    }
  }
  if (win) win.addEventListener('message', event => {
    if (typeof event.data !== 'string') return;
    const i = event.data.indexOf('\n');
    receive(i === -1 ? event.data : event.data.slice(0, i), i < 0 ? '' : event.data.slice(i + 1));
  });
  const library = new Map();
  window.__fcDesk = { platform, phone, send, receive, library };
  if (bridge) send('ready');
  else receive('start', await starter(new URLSearchParams(location.search).get('world') === 'ranger' ? 'forest' : 'bay'));
  const data = await opened;
  window.__fcDesk.look = data.look;
  data.stock.forEach((id, i) => { if (id !== null) library.set('shape_' + i, exhibits[id]); });
  document.getElementById('fangcun-data').textContent = JSON.stringify(data);
}
