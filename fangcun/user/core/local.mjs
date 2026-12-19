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

// 先完整写齐，再换入同一组网页、记录和桌面数据。换入中途失败可恢复原来的一组。
// null 只用于撤回已经配对的旧记录。文件之间不共享权限，也不跟随输出符号链接。
export function saveGroup(entries) {
  if (new Set(entries.map(([f]) => path.resolve(f))).size !== entries.length) throw new Error('输出文件重名。');
  const key = randomUUID(), work = [];
  try {
    for (const [file, contents] of entries) {
      fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
      if (stat && !stat.isFile()) throw new Error('请另选普通文件：' + path.basename(file));
      const tmp = file + '.' + key + '.tmp', backup = file + '.' + key + '.old';
      const entry = { file, tmp, backup, removal: contents === null, existed: !!stat };
      work.push(entry);
      if (contents !== null) fs.writeFileSync(tmp, contents, { flag: 'wx', mode: 0o600 });
    }
    for (const entry of work) {
      if (entry.existed && (work.length > 1 || entry.removal)) {
        fs.renameSync(entry.file, entry.backup);
        entry.moved = true;
      }
      if (!entry.removal) {
        fs.renameSync(entry.tmp, entry.file);
        entry.written = true;
      }
    }
  } catch (error) {
    let recover = false;
    for (const entry of work.reverse()) {
      try {
        if (entry.written) fs.rmSync(entry.file, { force: true });
        if (entry.moved) fs.renameSync(entry.backup, entry.file);
      } catch { recover = true; }
    }
    if (recover) throw new Error('无法复原全部输出。请保管同目录中以 .' + key + '.old 结尾的备份。');
    throw error;
  } finally {
    for (const entry of work) fs.rmSync(entry.tmp, { force: true });
  }
  for (const entry of work) if (entry.moved) fs.unlinkSync(entry.backup);
}

export function saveLocal(file, contents) {
  saveGroup([[file, contents]]);
}
