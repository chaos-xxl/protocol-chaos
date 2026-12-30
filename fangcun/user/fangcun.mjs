#!/usr/bin/env node
// Compatibility with the source command in the original OpenWorld guide.
// No network fetch or automatic setup. Run only the explicitly installed, pinned CLI.
import { existsSync, readFileSync } from 'node:fs';
const entry = new URL('../viewer/node_modules/protocol-chaos-fangcun/fangcun.mjs', import.meta.url);
if (process.argv[2] === 'guide') {
  process.stdout.write(readFileSync(new URL('./JUDGE.md', import.meta.url)));
} else if (existsSync(entry)) {
  await import(entry.href);
} else {
  console.error('OpenWorld moved to https://github.com/chaos-xxl/openworld');
  console.error('For this old command, run npm ci --prefix fangcun/viewer in the repository first.');
  process.exitCode = 1;
}
