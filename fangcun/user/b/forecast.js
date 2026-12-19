// 这里的天气只来自手势或起始参数。转场和短阵风看生命时钟的连续秒数，
// 风吹、水波、雨雪等稳态运动仍用同一个 18 秒相位。
export const weathers = ['sun', 'cloud', 'rain', 'wind', 'snow'];
export const gustSeconds = 3.31;

export function forecast(mode, power) {
  // 雨、风、云、雪各占一个分量。切换只写同一个 uniform，不切换材质。
  const value = new Float32Array(4), from = value.slice(), to = value.slice(), base = value.slice();
  let now = 0, start = 0, duration = 0, pulse = -Infinity;
  let target, strength, comparing = false;
  function choose(key, amount = 1, instant = false) {
    pulse = -Infinity;
    target = weathers.includes(key) ? key : 'sun';
    strength = Number.isFinite(amount) ? Math.max(.16, Math.min(1, amount)) : 1;
    from.set(base);
    to[0] = target === 'rain' ? strength : 0;
    to[1] = target === 'wind' ? strength : 0;
    to[2] = target === 'cloud' ? strength : 0;
    to[3] = target === 'snow' ? strength : 0;
    start = now;
    duration = instant ? 0 : .71;
    comparing = false;
    if (!duration) base.set(to);
  }
  function update(t) {
    now = t;
    const u = duration ? Math.min(1, Math.max(0, (t - start) / duration)) : 1;
    const a = u * (2 - u);
    const age = (t - pulse) / gustSeconds;
    // 风推过岛屿后自然退回原有风力；雨或雪保留。阵风不改变选中的天气和强度。
    const gust = age >= 0 && age < 1 ? Math.sin(Math.PI * Math.sqrt(age)) ** 2 : 0;
    let changed = false;
    for (let i = 0; i < 4; i++) {
      const previous = value[i];
      base[i] = from[i] + (to[i] - from[i]) * a;
      value[i] = comparing ? 0 : base[i] + (i === 1 ? (1 - .7 * base[i]) * gust : 0);
      if (previous !== value[i]) changed = true;
    }
    return changed;
  }
  const blowing = () => now >= pulse && now < pulse + gustSeconds;
  choose(mode, power, true);
  return {
    value, update, choose,
    gust(peak = false) { pulse = peak && blowing() ? -Infinity : now - (peak ? gustSeconds / 4 : 0); },
    compare(on) { comparing = on; },
    get blowing() { return blowing(); },
    get target() { return target; },
    get strength() { return strength; },
  };
}
