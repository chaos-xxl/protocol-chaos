// 环境声（D-233）：跟着世界里已有的动态走，WebAudio 现场合成，不带音频文件。
//   一直有一点风（有雪的山风大一些）；有瀑布、溪、池塘（spray、koi）就有水声；有海（fish）就有一阵阵的浪；有鸟（birds）就偶尔叫几声。
// 浏览器不让网页自己出声，要点一下「开声音」。声音和动态一样是固定的循环：鸟什么时候叫由世界的种子定，每次打开都一样。
// 不表示任何状态，也不随事情变。
import { rng } from '../core/rng.js';
import { TREE, LIGHT, MILL, SNOW } from './response.js';

export function makeSound(actors = [], { seed = 1 } = {}) {
  const kinds = new Set(actors.map((a) => a.kind));
  const has = { water: kinds.has('spray') || kinds.has('koi'), sea: kinds.has('fish'), birds: kinds.has('birds'), snow: kinds.has('snow') };
  let ac = null, master = null, timer = null, on = false, ready = true;

  let shower, breeze, powder, wet = 0, blow = 0, frost = 0;
  function setWeather(rain, wind, snow) {
    wet = rain; blow = wind; frost = snow;
    if (!ac) return;
    shower.gain.value = .085 * wet;
    breeze.gain.value = 1 + 1.13 * blow + .16 * frost;
  }

  // 一段 4 秒、首尾相接的噪声（种子定好，每次一样）；color：white 白噪声，brown 低沉的布朗噪声
  const noise = (color) => {
    const rand = rng(seed + (color === 'brown' ? 7 : 3)), n = ac.sampleRate * 4, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { const w = rand() * 2 - 1; if (color === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.start();
    return src;
  };
  const filter = (type, f, q = 0.7) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; };
  const gain = (v) => { const g = ac.createGain(); g.gain.value = v; return g; };
  // 一个慢慢起伏的增益：base 加上 depth 倍的正弦，周期 period 秒
  const swell = (node, base, depth, period) => {
    const lfo = ac.createOscillator(), amt = gain(depth);
    lfo.frequency.value = 1 / period; lfo.connect(amt); amt.connect(node.gain); node.gain.value = base; lfo.start();
  };

  function start() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = gain(0); master.connect(ac.destination);
    // 风
    const wind = gain(0);
    breeze = gain(1);
    noise('brown').connect(filter('lowpass', has.snow ? 620 : 420)).connect(wind).connect(breeze).connect(master);
    swell(wind, has.snow ? 0.16 : 0.09, has.snow ? 0.07 : 0.04, 13);
    // 同一段白噪声分出轻细的雨声，只在手动开启环境声后建立。
    const white = noise('white');
    // 触雪时的细碎摩擦共用雨声的源。只在主动开声音后准备。
    powder = gain(0);
    white.connect(filter('bandpass', 1650, .58)).connect(powder).connect(master);
    shower = gain(0);
    white.connect(filter('bandpass', 4400, 0.54)).connect(shower).connect(master);
    setWeather(wet, blow, frost);
    // 水：两道带通的白噪声，一道细碎、一道低一点，像溪水和跌水
    if (has.water) {
      const w1 = gain(0.035), w2 = gain(0.05), src = white;
      src.connect(filter('bandpass', 2400, 0.9)).connect(w1).connect(master);
      src.connect(filter('bandpass', 900, 0.6)).connect(w2).connect(master);
      swell(w1, 0.035, 0.012, 2.3);
    }
    // 海浪：低沉的噪声，八秒一涌
    if (has.sea) { const sea = gain(0); noise('brown').connect(filter('lowpass', 900)).connect(sea).connect(master); swell(sea, 0.16, 0.13, 8); }
    // 鸟：每隔几秒叫一串，两到四声，音高和间隔由种子定
    if (has.birds) {
      const rand = rng(seed + 11);
      let next = ac.currentTime + 1.5;
      const chirp = (t, f) => {
        const o = ac.createOscillator(), g = gain(0);
        o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.35, t + 0.07); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.12);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.14);
        o.connect(g).connect(master); o.start(t); o.stop(t + 0.16);
      };
      const plan = () => {
        while (next < ac.currentTime + 1.2) {
          const f = 2800 + rand() * 1600, n = 2 + Math.floor(rand() * 3);
          for (let k = 0; k < n; k++) chirp(next + k * (0.16 + rand() * 0.08), f * (1 + (rand() - 0.5) * 0.12));
          next += 3 + rand() * 5;
        }
      };
      plan(); timer = setInterval(plan, 400);
    }
  }

  function volume() {
    if (!ac) return;
    const t = ac.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(ready ? master.gain.value : 0, t);
    if (ready) master.gain.linearRampToValueAtTime(on ? 0.7 : 0, t + (on ? 1.2 : 0.4));
  }
  return {
    get on() { return on; },
    // 只响应手势，走已有的环境声总开关。
    tap(kind) {
      if (!ac || !ready || !on) return;
      const t = ac.currentTime, leaf = kind === TREE, flute = kind === 3;
      if (kind === MILL) return; // 起风的声音已随阵风改变。
      if (kind === SNOW) {
        const level = powder.gain;
        level.cancelScheduledValues(t);
        level.setValueAtTime(.0001, t);
        level.linearRampToValueAtTime(.186, t + .063);
        level.exponentialRampToValueAtTime(.018, t + .25);
        level.linearRampToValueAtTime(.062, t + .34);
        level.exponentialRampToValueAtTime(.0001, t + .89);
        return;
      }
      if (kind === LIGHT) {
        // 灯扫过去，远处回一声短短的船钟。
        for (let i = 0; i < 3; i++) {
          const o = ac.createOscillator(), g = gain(0);
          o.frequency.value = [440, 881.7, 1352][i];
          const start = t + .32;
          g.gain.setValueAtTime(0, start);
          g.gain.linearRampToValueAtTime(.064 / (1 + i), start + .016);
          g.gain.exponentialRampToValueAtTime(.0001, start + 2.18 - .46 * i);
          o.connect(g).connect(master); o.start(start); o.stop(start + 2.2);
        }
        return;
      }
      for (let i = 0; i < (flute ? 2 : leaf ? 4 : 3); i++) {
        const begin = t + (flute ? 0 : .058 * i + .014 * i * i), o = ac.createOscillator(), g = gain(0);
        const base = flute ? 587.33 * (1 + i) : leaf ? 1930 + 350 * (i % 2) : 325 + i * 163;
        o.frequency.setValueAtTime(base, begin);
        o.frequency.exponentialRampToValueAtTime(base * (flute ? 1.001 : leaf ? 1.34 : 2.2), begin + (flute ? .76 : .082));
        const vol = flute ? (i ? .019 : .065) : leaf ? .024 : .073;
        g.gain.setValueAtTime(0, begin);
        g.gain.linearRampToValueAtTime(vol, begin + (flute ? .2 : .012));
        g.gain.exponentialRampToValueAtTime(.0001, begin + (flute ? 1.94 : leaf ? .15 : .24));
        o.connect(g).connect(master); o.start(begin); o.stop(begin + (flute ? 2 : .26));
      }
    },
    setWeather,
    // 生长时可以预先点「开声音」，只在长成后淡入。跳回开场时立即静音。
    setReady(value) {
      if (ready === value) return;
      ready = value;
      volume();
    },
    /** 开或关（第一次开要在点击里调用）。 */
    toggle() {
      if (!ac) start();
      on = !on;
      volume();
      if (on && ac.state === 'suspended') ac.resume();
      return on;
    },
    stop() { if (timer) clearInterval(timer); if (ac) ac.close(); ac = null; on = false; },
  };
}
