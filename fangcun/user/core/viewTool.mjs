// 启动参数属于本机操作者。对话工具只看到枚举，既不能选文件，也不能写入标题。
import fs from 'node:fs';
import { MAX_ISLAND, readIsland } from './island.js';
import { THEMES, placesFor } from './first.js';
import { postcard } from './postcard.mjs';

const names = { camera: '相机', bike: '单车', dog: '小狗', cat: '小猫', post: '信箱',
  tent: '帐篷', mushrooms: '蘑菇', surfboard: '冲浪板', guitar: '吉他', bookshelf: '书架' };
const skies = { sun: '晴天', rain: '雨天', snow: '雪天' };

function selected(args) {
  if (!args.length) return null;
  if (args.length !== 2 || args[0] !== '--island' || !/\.island$/i.test(args[1])) {
    throw new Error('用法：fangcun mcp 或 fangcun mcp --island <方寸导出的 .island 文件>');
  }
  try {
    const file = args[1];
    if (!fs.lstatSync(file).isFile()) throw new Error();
    const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    try {
      const stat = fs.fstatSync(fd);
      if (!stat.isFile() || stat.size > MAX_ISLAND) throw new Error();
      const bytes = Buffer.alloc(stat.size);
      if (fs.readSync(fd, bytes, 0, stat.size, 0) !== stat.size) throw new Error();
      const { world, stock } = readIsland(bytes.toString('utf8'));
      return { world, stock };
    } finally { fs.closeSync(fd); }
  } catch {
    throw new Error('请在本机选择方寸导出的 .island 文件，不能载入记录、脚本或网页。');
  }
}

export function viewTool(args) {
  const island = selected(args), first = island?.world.first;
  const properties = {
    weather: { type: 'string', enum: Object.keys(skies), description: '预览时的天气，默认晴天。' },
    angle: { type: 'integer', enum: [0, 90, 180, 270], description: '全景朝向，默认正面。近景自动取景。' },
  };
  if (!island) properties.theme = { type: 'string', enum: THEMES, description: '虚构海湾 bay 或林谷 forest。' };
  if (!island || first) properties.piece = {
    type: 'string', enum: first ? placesFor(first.theme) : Object.keys(names),
    description: '可选。走近这件物品，未放入时只试摆一次。冲浪板只在海湾，蘑菇只在林谷。请省略 angle。',
  };
  const tool = {
    name: 'show_island', title: '看看方寸',
    description: (island ? '预览本人在启动时选好的岛。' : '预览一座虚构小岛。') +
      '返回一张像素画，画面会进入对话。只在对方提出看岛或试摆时使用。无权看文字、改岛或保存。',
    inputSchema: { type: 'object', properties, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  };
  const cache = new Map();
  async function call(options) {
    const reject = text => ({ isError: true, content: [{ type: 'text', text }] });
    for (const [k, value] of Object.entries(options)) {
      if (!Object.hasOwn(properties, k) || !properties[k].enum.includes(value))
        return reject('请只使用工具列出的选项，不要传入文件、链接或文字。');
    }
    const { piece, weather = 'sun', angle = 0 } = options;
    const theme = first?.theme || options.theme || (piece === 'mushrooms' ? 'forest' : 'bay');
    if (piece && (!placesFor(theme).includes(piece) || options.angle !== undefined))
      return reject('近景请省略角度。冲浪板在海湾，蘑菇在林谷。');
    const key = [theme, piece, angle, weather].join('/');
    if (cache.has(key)) return cache.get(key);
    const { png, trial } = await postcard(island, { theme, piece, angle, weather });
    const place = island ? '已选的小岛' : theme === 'bay' ? '虚构海湾' : '虚构林谷';
    const view = piece ? names[piece] + (trial ? '（试摆，未保存）' : '近景') : angle + '° 全景';
    const result = { content: [
      { type: 'text', text: `方寸 · ${place} · ${skies[weather]} · ${view}` },
      { type: 'image', mimeType: 'image/png', data: png.toString('base64') },
    ] };
    if (cache.size === 4) cache.delete(cache.keys().next().value);
    cache.set(key, result);
    return result;
  }
  return { tool, call };
}
