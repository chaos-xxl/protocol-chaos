#!/usr/bin/env node
// 本机预览用的静态服务，只听 127.0.0.1：
//   /         fangcun/user/ 的代码（A、B 两个页面和共用的 core）
//   /three/   宣传版查看器装好的 three（r187），B 用
//   /data/    ~/.protocol-chaos/fangcun/（world.json、本机的公司标志、用户物件），私人数据，不进仓库
//   node fangcun/user/serve.mjs [端口，默认 5176]
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const roots = [
  ['/three/', path.join(here, '..', 'viewer', 'node_modules', 'three')],
  ['/data/', process.env.FANGCUN_DATA || path.join(os.homedir(), '.protocol-chaos', 'fangcun')],
  ['/', here],
];
const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/plain; charset=utf-8' };
const port = Number(process.argv[2] || 5176);
// 刚克隆下来、本机没有私人世界时，/b/ 打不开，直接给出 examples/ 里八个虚构的人
const people = ['runner', 'cafe', 'skier', 'gardener', 'diver', 'newmom', 'illustrator', 'ranger'];
const mine = fs.existsSync(path.join(roots[1][1], 'world.json'));

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const [prefix, dir] = roots.find(([p]) => url.startsWith(p));
  const file = path.resolve(dir, '.' + url.slice(prefix.length - 1));
  if (!file.startsWith(path.resolve(dir))) { res.writeHead(403).end(); return; }
  const target = fs.existsSync(file) && fs.statSync(file).isDirectory() ? path.join(file, 'index.html') : file;
  fs.readFile(target, (err, body) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': types[path.extname(target)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  });
}).listen(port, '127.0.0.1', () => console.log(mine
  ? `http://127.0.0.1:${port}/a/  http://127.0.0.1:${port}/b/`
  : people.map((p) => `http://127.0.0.1:${port}/b/?world=${p}`).join('\n')));
