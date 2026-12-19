// 本地导出共用的文件操作。仅真正不存在的文件才可以用空白风景代替。
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export function present(file) {
  try {
    if (!fs.statSync(file).isFile()) throw new Error('这里需要文件：' + path.basename(file));
    return true;
  }
  catch (err) { if (err.code === 'ENOENT') return false; throw err; }
}

export function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { throw new Error('无法读取 ' + path.basename(file) + '。请检查文件和访问权限，上次的岛仍在。'); }
}

// 只认由方寸自己生成且可配对的副本。不可读时按未知文件处理。
export function exported(file) {
  if (!present(file)) return null;
  try {
    const block = fs.readFileSync(file, 'utf8').match(/<script id="fangcun-data" type="application\/json">([^<]+)<\/script>/);
    return block ? JSON.parse(block[1]) : null;
  } catch { return null; }
}

export function saveLocal(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const tmp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(tmp, contents, { flag: 'wx', mode: 0o600 });
    fs.renameSync(tmp, file);
  } finally { fs.rmSync(tmp, { force: true }); }
}
