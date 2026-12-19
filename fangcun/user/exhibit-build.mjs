// 只在开发机打包。客户端和对话小图共用同一组公开物件，.island 只给出序号。
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { exhibits } from './core/exhibits.js';

export function stockSource(prefix) {
  const imports = exhibits.map(([key, digest], i) => {
    const [person, name] = key.split('/');
    const file = 'examples/' + person + '/user/items/' + name + '.js';
    const src = fs.readFileSync(new URL(file, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
    if (createHash('sha256').update(src).digest('hex') !== digest) throw new Error('请核对公开地标和编号表：' + key);
    return `import * as m${i} from '${prefix}${file}';`;
  });
  return `${imports.join('\n')}\nconst stock = [${imports.map((_, i) => 'm' + i).join(',')}];`;
}
