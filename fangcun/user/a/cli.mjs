#!/usr/bin/env node
// A 的命令行：不开浏览器，在本机把方寸画成 PNG。
//   node fangcun/user/a/cli.mjs                      用 ~/.protocol-chaos/fangcun/world.json 画整个世界
//   node fangcun/user/a/cli.mjs item <物件.js>        单独画一件物件，给写物件的模型自己检查
// 私人数据（world.json、公司标志、用户物件、输出）都在 ~/.protocol-chaos/fangcun/ 下，不进仓库。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkItemSource } from '../core/check.js';
import { svgMask } from '../core/svg.js';
import { buildItemPreview, buildWorld, landmarkNames } from '../core/world.js';
import { encodePng } from './png.js';
import * as await_materials from '../core/materials.js';
import { fnv, renderA } from './render.js';

const DATA = process.env.FANGCUN_DATA || path.join(os.homedir(), '.protocol-chaos', 'fangcun');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : def; };

async function loadItem(file) {
  const src = fs.readFileSync(file, 'utf8');
  const problems = checkItemSource(src);
  if (problems.length) return { problems };
  const mod = await import(`${pathToFileURL(file).href}?v=${fs.statSync(file).mtimeMs}`);
  return { mod, problems, src };
}

function loadLogo(world) {
  const brand = world.regions.flatMap((r) => r.parts.flatMap((p) => p.items || [])).find((it) => it.kind === 'logo_sign')?.brand;
  if (!brand) return null;
  const svg = path.join(DATA, 'assets', 'logos', `${brand}.svg`), meta = path.join(DATA, 'assets', 'logos', `${brand}.json`);
  if (!fs.existsSync(svg)) return null;
  const hex = fs.existsSync(meta) ? JSON.parse(fs.readFileSync(meta, 'utf8')).hex : '888888';
  return { mask: svgMask(fs.readFileSync(svg, 'utf8'), 32, 32), hex };
}

async function renderWorld() {
  const t0 = performance.now();
  const world = JSON.parse(fs.readFileSync(opt('world', path.join(DATA, 'world.json')), 'utf8'));
  const outDir = opt('out', path.join(DATA, 'user'));
  const itemDir = opt('items', path.join(DATA, 'user', 'items'));
  fs.mkdirSync(outDir, { recursive: true });
  const items = new Map(), notes = [];
  for (const name of landmarkNames(world)) {
    const file = path.join(itemDir, `${name}.js`);
    if (!fs.existsSync(file)) continue;
    const r = await loadItem(file);
    if (r.problems.length) { notes.push(`${name}.js 没通过检查：${r.problems.join('；')}`); continue; }
    items.set(name, r.mod);
  }
  const tLoad = performance.now();
  const { scene, occluders, lines } = buildWorld(world, { logo: loadLogo(world), items });
  const tBuild = performance.now();
  const W = +opt('w', 480), H = +opt('h', 400), S = +opt('s', 12);
  const img = renderA(scene, occluders, { W, H, S });
  const tRender = performance.now();
  for (const k of [1, 2, 3]) fs.writeFileSync(path.join(outDir, k === 1 ? 'a.png' : `a-${k}x.png`), encodePng(img.pixels, W, H, k));
  const report = {
    size: `${W}x${H}`, pixelsPerMeter: S, triangles: scene.count, hash: fnv(img.pixels),
    ms: { load: +(tLoad - t0).toFixed(1), build: +(tBuild - tLoad).toFixed(1), render: +(tRender - tBuild).toFixed(1), stages: Object.fromEntries(Object.entries(img.ms).map(([k, v]) => [k, +v.toFixed(1)])), total: +(performance.now() - t0).toFixed(1) },
    target: img.frame.target, origin: [img.frame.OX, img.frame.OY], lines: [...notes, ...lines],
  };
  fs.writeFileSync(path.join(outDir, 'a.json'), JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ ...report, lines: undefined }));
  for (const l of report.lines) console.log(' ', l);
}

async function renderItem(file) {
  const r = await loadItem(file);
  if (r.problems.length) { console.log('没通过检查：'); for (const p of r.problems) console.log('  -', p); process.exitCode = 1; return; }
  const meta = r.mod.meta || {};
  const out = opt('out', file.replace(/\.js$/, ''));
  let pv;
  const scale = +opt('scale', meta.previewScale || 1);
  try { pv = buildItemPreview(r.mod, { ground: opt('ground', 'paving'), scale }); } catch (e) { console.log('画的时候出错：', e.message); process.exitCode = 1; return; }
  const [fw, fd] = pv.footprint, { min, max } = pv.bounds;
  const lines = [];
  const outX = Math.max(-fw / 2 - min[0], max[0] - fw / 2, 0), outY = Math.max(-fd / 2 - min[1], max[1] - fd / 2, 0);
  lines.push(`三角形 ${pv.triangles}${pv.triangles > 20000 ? '（太多，上限 20000）' : ''}`);
  lines.push(`实际范围 x ${min[0].toFixed(2)}…${max[0].toFixed(2)}，y ${min[1].toFixed(2)}…${max[1].toFixed(2)}，z ${min[2].toFixed(2)}…${max[2].toFixed(2)}`);
  lines.push(outX > 0.05 || outY > 0.05 ? `超出占地 [${fw}, ${fd}]：x 多 ${outX.toFixed(2)}，y 多 ${outY.toFixed(2)}` : `在占地 [${fw}, ${fd}] 里`);
  if (min[2] < -0.05) lines.push(`有东西沉到地面以下（z 最低 ${min[2].toFixed(2)}）`);
  if (meta.height && max[2] > meta.height * 1.1) lines.push(`比 meta.height ${meta.height} 高`);
  // 近看（每米 24 像素）和放进世界里的实际大小（每米 12 像素，乘上格子给的放大倍数）
  const near = renderA(pv.scene, pv.occluders, { W: 320, H: 260, S: 24 / Math.max(1, scale) });
  fs.writeFileSync(`${out}-near.png`, encodePng(near.pixels, 320, 260, 3));
  const world = renderA(pv.scene, pv.occluders, { W: 200, H: 170, S: 12 });
  fs.writeFileSync(`${out}-world.png`, encodePng(world.pixels, 200, 170, 4));
  for (const l of lines) console.log(l);
  console.log(`图：${out}-near.png（近看，每米 ${(24 / Math.max(1, scale)).toFixed(0)} 像素，放大 3 倍显示）、${out}-world.png（按 --scale ${scale} 放进世界里的实际大小，每米 12 像素，放大 4 倍显示）`);
}

function listMaterials() {
  const { MATERIALS } = await_materials;
  console.log('| 材质 | 颜色 | 图案 | 标记 |\n|---|---|---|---|');
  for (const m of Object.values(MATERIALS)) {
    if (m.bg) continue;
    const p = m.pat ? [m.pat.t, m.pat.w && `${m.pat.w}×${m.pat.h} 米`, m.pat.alt && `另一色 ${m.pat.alt}`, m.pat.mortar && `缝 ${m.pat.mortar}`].filter(Boolean).join('，') : '';
    console.log(`| ${m.id} | ${m.c} | ${p} | ${['ground', 'figure', 'emissive'].filter((f) => m[f]).join(' ')} |`);
  }
}

if (args[0] === 'item') await renderItem(path.resolve(args[1]));
else if (args[0] === 'materials') listMaterials();
else await renderWorld();
