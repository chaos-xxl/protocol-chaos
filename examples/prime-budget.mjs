// Recheck only the eight public, fictional stores in the measurements on OMP #117.
// This reads no assistant data. The hook's own rendered-text budget is different.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { overview } from '../server/overview.mjs';

const samples = ['cafe', 'diver', 'gardener', 'illustrator', 'newmom', 'ranger', 'runner', 'skier'];
const points = s => Array.from(s ?? '').length;
const totals = [];
console.log('sample          listed   titles   titles + one-line progress');
for (const name of samples) {
  const file = new URL(`../fangcun/user/examples/${name}/matters.json`, import.meta.url);
  const entries = JSON.parse(readFileSync(file, 'utf8')).map(e => ({
    id: e.id, state: e.state, parents: e.parent ? [e.parent] : [],
    title: e.title, progress: { text: e.progress },
  }));
  // Ask the native map which records it would list without clipping the directory.
  // Then count only the returned fields, without markers, ids, or presentation text.
  const { listed } = overview(entries, Infinity);
  const byId = new Map(entries.map(e => [e.id, e]));
  const rows = listed.map(id => byId.get(id));
  const titles = rows.reduce((n, e) => n + points(e.title), 0);
  const total = rows.reduce((n, e) => n + points(e.progress.text), titles);
  totals.push(total);
  console.log(name.padEnd(16), String(rows.length).padStart(5), String(titles).padStart(8), String(total).padStart(9));
}
const fit = budget => totals.filter(n => n <= budget).length;
console.log(`Whole lists including progress: ${fit(3000)}/8 at 3,000 and ${fit(4000)}/8 at 4,000 Unicode code points.`);
assert.deepEqual(totals, [3081, 3490, 2683, 3426, 3233, 1577, 2769, 4004]);
