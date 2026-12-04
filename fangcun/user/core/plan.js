// 大事放在这个地方的哪一部分（COMPOSE.md 第二节）。只看 world.json，结果确定，不画任何东西。
//
// 一个地方有五个部分，位置是固定的，镜头从右前方看过来：
//   back    后左的高台的台面：有盖楼的，楼站在上面；没有就按那件大事的调性长东西
//   home    嵌在高台正面里的一间剖面房间（有住的那件大事才有）
//   hill    右后的山：水从这里发源
//   water   右前的水：平常是池塘，海边那件大事在就换成一片海湾
//   garden  左前的低地：园子
// 每种调性按顺序挑第一个空着的部分。只有一个去处的（街角、房间、雪山、海边）先挑，其余按件数从多到少挑。
// 没有大事的部分不空着，长成中性的样子（草、树、石头），只按地面的件数改疏密（53 号：三件大事以外不单独摆东西）。
export const STATIONS = ['back', 'home', 'hill', 'water', 'garden'];
export const PREFER = {
  street: ['back'],
  room: ['home'],
  snow_mountain: ['hill'],
  beach: ['water'],
  forest: ['hill', 'back', 'garden'],
  meadow: ['hill', 'back', 'garden'],
};
export const TONE_NAMES = { street: '街角', room: '室内房间', snow_mountain: '雪山', beach: '海边', forest: '森林', meadow: '草地' };
const STATION_NAMES = { back: '后面的高处', home: '嵌在高台里的房间', hill: '右后的山', water: '右前的水', garden: '左前的园子' };

/**
 * world → { at: 部分 → 大事, regions, wild, ambient, lines }。同一部分被两件同调性的大事挑中时，后来的并进去（两件的几处合在一起）。
 * wild：后面是石崖（没有盖楼的、也没有住的）；ambient：没有大事的部分跟着长成的调性（件数最多的是森林或草地时）。
 */
export function planPlace(world) {
  const regions = [...(world.regions || [])].sort((a, c) => c.count - a.count).slice(0, 3);
  const lines = [];
  const at = {};
  const order = [...regions].sort((a, c) => ((PREFER[a.tone]?.length ?? 9) === 1 ? 0 : 1) - ((PREFER[c.tone]?.length ?? 9) === 1 ? 0 : 1));
  for (const r of order) {
    let prefs = PREFER[r.tone];
    if (!prefs) { lines.push(`大事 ${r.key}：没有「${r.tone}」这种调性，先按草地放`); prefs = PREFER.meadow; }
    const free = prefs.find((s) => !at[s]);
    if (free) { at[free] = { ...r, tone: PREFER[r.tone] ? r.tone : 'meadow' }; continue; }
    const host = at[prefs[0]];
    at[prefs[0]] = { ...host, parts: [...(host.parts || []), ...(r.parts || [])], count: (host.count || 0) + (r.count || 0), merged: [...(host.merged || [host.key]), r.key] };
    lines.push(`大事 ${r.key}：${STATION_NAMES[prefs[0]]}已经有 ${host.key} 了，两件合在一起放`);
  }
  // 后面永远是一座高台（竖着叠靠它）。有盖楼的或者住的，是石砌的高台，有栏杆、路灯、铺地；都没有，是一道长满东西的石崖
  const wild = !(at.back?.tone === 'street' || at.home);
  // 件数最多的那件大事是森林或草地时，没有大事的部分也长成它的样子（只有一两件大事的人，世界整个是他的）
  const top = regions[0]?.tone;
  const ambient = top === 'forest' || top === 'meadow' ? top : null;
  const neutral = { back: `高台的台面${ambient ? `跟着 ${regions[0].key} 长成${TONE_NAMES[ambient]}` : '是园子'}`, home: '高台里没有房间', hill: '右后是一座青山', water: '右前是池塘', garden: `左前是园子${ambient ? `，跟着 ${regions[0].key} 长成${TONE_NAMES[ambient]}` : ''}` };
  lines.unshift(`一个地方：${STATIONS.filter((s) => at[s] || s !== 'home').map((s) => (at[s] ? `${STATION_NAMES[s]}是 ${at[s].key}（${TONE_NAMES[at[s].tone] || at[s].tone}）` : neutral[s])).join('，')}；后面是${wild ? '一道石崖' : '石砌的高台'}`);
  return { at, regions, wild, ambient, lines };
}

