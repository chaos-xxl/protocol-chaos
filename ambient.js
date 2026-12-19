// 宣传页的背景声：风、海浪、鸟。和世界里的声音一样，全部由 WebAudio 现场算出来，不带音频文件。
// 浏览器不让网页自己出声，点右下角「开声音」才响；切到别的标签页时停，回来接着响。
//   OpenWorldAmbient.create()            页面用：{ on, toggle(), onChange(f) }
//   OpenWorldAmbient.build(ctx, out, o)  搭声音图：{ schedule(到第几秒), fade(开或关, 秒) }；测试时放进 OfflineAudioContext 渲染
//   o.layers = { wind, sea, birds }      只开其中几层（测试时分层量响度用）
(function () {
  'use strict';

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const shape = (n, fn) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i / (n - 1)); return a; };
  // 包络最后 8% 收到 0，声源停下时不会咔一声
  const tail = (u) => Math.min(1, (1 - u) / 0.08);

  function build(ac, out, opts) {
    const o = opts || {};
    const seed = o.seed || 20261208;
    const layers = Object.assign({ wind: true, sea: true, birds: true }, o.layers || {});
    const R = rng(seed);
    const rand = (a, b) => a + (b - a) * R();
    const sr = ac.sampleRate;
    const MASTER = 1.25;

    const gainNode = (v) => { const g = ac.createGain(); g.gain.value = v; return g; };
    const biquad = (type, f, q) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; };
    const pan = (p) => { if (!ac.createStereoPanner) return gainNode(1); const n = ac.createStereoPanner(); n.pan.value = Math.max(-1, Math.min(1, p)); return n; };

    // 一段能首尾相接的噪声：多算 50 毫秒，叠到开头，循环处不跳
    function noise(seconds, color, salt) {
      const n = Math.floor(sr * seconds), m = Math.floor(sr * 0.05), raw = new Float32Array(n + m), r = rng(seed * 31 + salt);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
      for (let i = 0; i < n + m; i++) {
        const w = r() * 2 - 1;
        if (color === 'white') raw[i] = w;
        else if (color === 'pink') {
          b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
          raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
        } else { last = (last + 0.02 * w) / 1.02; raw[i] = last * 3.5; }
      }
      const buf = ac.createBuffer(1, n, sr), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = raw[i];
      for (let i = 0; i < m; i++) { const k = i / m; d[i] = raw[i] * Math.sqrt(k) + raw[n + i] * Math.sqrt(1 - k); }
      return buf;
    }
    // 小房间混响：衰减的噪声，越往后越暗
    function impulse(seconds, decay) {
      const n = Math.floor(sr * seconds), pre = Math.floor(sr * 0.018), buf = ac.createBuffer(2, n, sr);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c), r = rng(seed + 101 + c);
        let lp = 0;
        for (let i = pre; i < n; i++) {
          const t = (i - pre) / sr, w = (r() * 2 - 1) * Math.exp(-t / decay);
          lp += (w - lp) * (0.9 - 0.8 * Math.min(1, t / seconds));
          d[i] = lp;
        }
      }
      return buf;
    }

    const brown = noise(11.3, 'brown', 2), pink = noise(9.7, 'pink', 1), white = noise(7.1, 'white', 3);
    const source = (buf, t, dur) => {
      const s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
      s.start(t, R() * buf.duration);
      if (dur) s.stop(t + dur);
      return s;
    };

    const master = gainNode(0);
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 3; comp.attack.value = 0.02; comp.release.value = 0.5;
    const hpf = biquad('highpass', 45, 0.7);
    master.connect(hpf); hpf.connect(comp); comp.connect(out);
    const verbIn = gainNode(1), verb = ac.createConvolver(), verbOut = gainNode(0.4);
    verb.buffer = impulse(2.6, 0.55);
    verbIn.connect(verb); verb.connect(verbOut); verbOut.connect(master);

    // 雨和阵风复用已有的噪声与画面里的天气强度，音量变化时略作平滑。
    const rain = gainNode(0), gust = gainNode(0);
    source(white, 0).connect(biquad('bandpass', 4350, 0.63)).connect(rain).connect(master);
    source(pink, 0).connect(biquad('lowpass', 970)).connect(gust).connect(master);
    let wet = 0, blow = 0;
    function weather(r, w) {
      if (wet !== r) rain.gain.setTargetAtTime(.044 * r, ac.currentTime, .08);
      if (blow !== w) gust.gain.setTargetAtTime(.103 * w, ac.currentTime, .1);
      wet = r; blow = w;
    }

    // ---------------------------------------------------------------- 风：两道错开的低沉噪声分在左右，一阵阵地起，起风时亮一点
    const WIND = 0.075;
    const windBus = gainNode(layers.wind ? WIND : 0); windBus.connect(master);
    const lpL = biquad('lowpass', 420, 0.5), lpR = biquad('lowpass', 460, 0.5);
    // 风声在 120 赫兹以下只剩闷响：喇叭放不出来，耳机里像坐在车里
    source(brown, 0).connect(lpL).connect(biquad('highpass', 120, 0.6)).connect(pan(-0.7)).connect(windBus);
    source(brown, 0).connect(lpR).connect(biquad('highpass', 120, 0.6)).connect(pan(0.7)).connect(windBus);
    const air = gainNode(0.002);
    source(pink, 0).connect(biquad('bandpass', 1500, 1.1)).connect(air).connect(pan(0.25)).connect(layers.wind ? master : gainNode(0));
    let windAt = rand(1, 4);
    function scheduleWind(until) {
      if (!layers.wind) return;
      while (windAt < until) {
        const t = Math.max(windAt, ac.currentTime), up = rand(2.5, 5), hold = rand(0.5, 2.5), down = rand(4, 8);
        const fp = rand(650, 1100), back = t + up + hold;
        windBus.gain.setTargetAtTime(rand(0.13, 0.22), t, up / 3);
        windBus.gain.setTargetAtTime(WIND * rand(0.8, 1.2), back, down / 3);
        lpL.frequency.setTargetAtTime(fp, t, up / 3);
        lpL.frequency.setTargetAtTime(rand(320, 460), back, down / 3);
        lpR.frequency.setTargetAtTime(fp * rand(0.85, 1.15), t + rand(0, 0.6), up / 3);
        lpR.frequency.setTargetAtTime(rand(340, 480), back, down / 3);
        air.gain.setTargetAtTime(rand(0.012, 0.03), t + up * 0.4, up / 3);
        air.gain.setTargetAtTime(0.002, back, down / 4);
        windAt = back + down + rand(2, 8);
      }
    }

    // ---------------------------------------------------------------- 海：远处一直有低低的涌，近处一道道浪：涌上来、拍碎、白沫退回去
    const seaBus = gainNode(1); seaBus.connect(master);
    const seaSend = gainNode(0.22); seaBus.connect(seaSend); seaSend.connect(verbIn);
    if (layers.sea) {
      const bed = gainNode(0.045);
      source(brown, 0).connect(biquad('lowpass', 320, 0.6)).connect(biquad('highpass', 70, 0.6)).connect(bed).connect(seaBus);
      const lfo = ac.createOscillator(), amt = gainNode(0.02);
      lfo.frequency.value = 1 / 17; lfo.connect(amt); amt.connect(bed.gain); lfo.start();
    }
    function wave(t, A, p) {
      const rise = rand(1.6, 2.8), wash = rand(3.5, 5.5), D = rise + wash, ur = rise / D, top = 900 + 700 * A;
      const body = biquad('lowpass', 220, 0.7), g = gainNode(0);
      source(pink, t, D + 0.05).connect(body).connect(g).connect(pan(p)).connect(seaBus);
      g.gain.setValueCurveAtTime(shape(96, (u) => (u < ur ? Math.pow(u / ur, 2.4) : Math.exp(-((u - ur) * D) / (wash * 0.32))) * 0.7 * A * tail(u)), t, D);
      body.frequency.setValueCurveAtTime(shape(96, (u) => (u < ur ? 220 + top * Math.pow(u / ur, 1.8) : 260 + top * Math.exp(-((u - ur) * D) / (wash * 0.4)))), t, D);
      const tf = t + rise - 0.15, Df = wash * rand(0.7, 0.95);
      const hp = biquad('highpass', 2200, 0.7), lp = biquad('lowpass', 9000, 0.5), gf = gainNode(0);
      source(white, tf, Df + 0.05).connect(hp).connect(lp).connect(gf).connect(pan(p * 0.6 + rand(-0.15, 0.15))).connect(seaBus);
      gf.gain.setValueCurveAtTime(shape(64, (u) => 0.055 * A * Math.min(1, u / 0.06) * Math.exp(-u * 3.2) * tail(u)), tf, Df);
      lp.frequency.setValueCurveAtTime(shape(32, (u) => 9000 - 5500 * u), tf, Df);
    }
    let waveAt = rand(0.8, 2.5);
    function scheduleWaves(until) {
      if (!layers.sea) return;
      while (waveAt < until) {
        const t = Math.max(waveAt, ac.currentTime + 0.05), A = rand(0.55, 1), p = rand(-0.45, 0.45);
        wave(t, A, p);
        if (R() < 0.22) wave(t + rand(2.2, 3.4), A * rand(0.4, 0.6), p + rand(-0.3, 0.3));
        waveAt = t + rand(7.5, 12.5);
      }
    }

    // ---------------------------------------------------------------- 鸟：三只，各有各的叫法和位置；一阵叫一到三句，再歇一会儿
    const birdBus = gainNode(1); birdBus.connect(master);
    const birdSend = gainNode(0.5); birdBus.connect(birdSend); birdSend.connect(verbIn);
    const KINDS = ['trill', 'whistle', 'chirp', 'warble'];
    const birds = [0, 1, 2].map((i) => {
      const b = { f: rand(2600, 4400), type: KINDS[(i + Math.floor(R() * 4)) % 4], next: rand(2, 9), left: 0 };
      b.in = gainNode(rand(0.55, 1));
      b.in.connect(biquad('lowpass', rand(5500, 9000), 0.5)).connect(pan(rand(-0.85, 0.85))).connect(birdBus);
      return b;
    });
    function note(b, t, f0, f1, dur, amp, vib) {
      const osc = ac.createOscillator(), g = gainNode(0);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
      if (vib) {
        const m = ac.createOscillator(), md = gainNode(vib.depth);
        m.frequency.value = vib.rate; m.connect(md); md.connect(osc.frequency); m.start(t); m.stop(t + dur + 0.02);
      }
      // 起音和收音都是平滑的：太陡的起音听起来是咔嗒声
      g.gain.setValueCurveAtTime(shape(40, (u) => amp * Math.pow(Math.sin(Math.PI * u), 1.4)), t, dur);
      osc.connect(g); g.connect(b.in); osc.start(t); osc.stop(t + dur + 0.02);
    }
    function phrase(b, t) {
      const f = b.f * rand(0.94, 1.06);
      if (b.type === 'trill') {
        const n = 6 + Math.floor(R() * 8), step = rand(0.055, 0.075);
        let ff = f * rand(1, 1.15);
        for (let k = 0; k < n; k++) { note(b, t + k * step, ff * 1.08, ff * 0.92, step * 0.6, 0.05 * Math.sin((Math.PI * (k + 0.5)) / n) + 0.015); ff *= rand(0.975, 0.995); }
        return n * step;
      }
      if (b.type === 'whistle') {
        let tt = t;
        for (let k = 0, n = 1 + Math.floor(R() * 2); k < n; k++) {
          const d = rand(0.18, 0.38), up = R() < 0.5;
          note(b, tt, f * (up ? 0.85 : 1.15), f * (up ? 1.15 : 0.82), d, 0.045, { rate: rand(5, 9), depth: f * 0.01 });
          tt += d + rand(0.08, 0.2);
        }
        return tt - t;
      }
      if (b.type === 'chirp') {
        let tt = t;
        for (let k = 0, n = 2 + Math.floor(R() * 3); k < n; k++) {
          const d = rand(0.06, 0.1);
          note(b, tt, f * 0.8, f * 1.3, d * 0.6, 0.05);
          note(b, tt + d * 0.6, f * 1.3, f, d * 0.4, 0.035);
          tt += d + rand(0.09, 0.18);
        }
        return tt - t;
      }
      let tt = t, ff = f;
      for (let k = 0, n = 4 + Math.floor(R() * 5); k < n; k++) {
        const d = rand(0.06, 0.12), nf = f * rand(0.8, 1.25);
        note(b, tt, ff, nf, d, 0.04, { rate: rand(25, 45), depth: f * 0.03 });
        ff = nf; tt += d + rand(0.02, 0.06);
      }
      return tt - t;
    }
    function scheduleBirds(until) {
      if (!layers.birds) return;
      for (const b of birds) {
        while (b.next < until) {
          const t = Math.max(b.next, ac.currentTime + 0.05), len = phrase(b, t);
          if (b.left > 0) { b.left -= 1; b.next = t + len + rand(0.6, 2); }
          else { b.left = Math.floor(R() * 3); b.next = t + len + rand(7, 18); }
        }
      }
    }

    return {
      weather,
      schedule(until) { scheduleWind(until); scheduleWaves(until); scheduleBirds(until); },
      fade(on, secs) {
        const g = master.gain, t = ac.currentTime;
        g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
        g.linearRampToValueAtTime(on ? MASTER : 0, t + (secs != null ? secs : on ? 3 : 1));
      },
    };
  }

  function create(opts) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    let ac = null, eng = null, on = false;
    const listeners = [];
    const emit = () => listeners.forEach((f) => f(on));
    function ensure() {
      if (ac) return;
      try { ac = new AC({ latencyHint: 'playback' }); } catch (e) { ac = new AC(); }
      eng = build(ac, ac.destination, opts);
      setInterval(() => { if (ac.state === 'running') eng.schedule(ac.currentTime + 4); }, 1000);
    }
    function set(v) {
      ensure();
      on = v; emit();
      if (on) {
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 老浏览器没有 */ }
        const p = ac.resume();
        eng.schedule(ac.currentTime + 4); eng.fade(true);
        return p;
      }
      eng.fade(false);
      setTimeout(() => { if (!on && ac.state === 'running') ac.suspend(); }, 1300);
      return Promise.resolve();
    }
    document.addEventListener('visibilitychange', () => {
      if (!ac || !on) return;
      if (document.hidden) { eng.fade(false, 0.3); setTimeout(() => { if (document.hidden && on) ac.suspend(); }, 450); return; }
      ac.resume().then(() => {
        if (ac.state !== 'running') { on = false; emit(); return; }
        eng.schedule(ac.currentTime + 4); eng.fade(true, 1.5);
      }, () => { on = false; emit(); });
    });
    return { weather(r, w) { eng?.weather(r, w); }, get on() { return on; }, get state() { return ac ? ac.state : 'none'; }, toggle() { return set(!on); }, onChange(f) { listeners.push(f); } };
  }

  window.OpenWorldAmbient = { build, create };
})();
