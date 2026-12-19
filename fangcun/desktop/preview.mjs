// 两个系统的组件选择器只展示预置海湾，用户自己的岛只在明确选定后出现。
import { buildWorld } from '../user/core/world.js';
import { firstWorld } from '../user/core/first.js';
import { renderA } from '../user/a/render.js';
import { encodePng } from '../user/a/png.js';

export function widgetPreview() {
  const { scene, occluders } = buildWorld(firstWorld([]));
  const W = 480, H = 400, ids = new Int32Array(W * H);
  const { pixels } = renderA(scene, occluders, { W, H, S: 13.6, triangleIds: ids });
  for (let i = 0; i < ids.length; i++) if (ids[i] < 0 || scene.materials[scene.mat[ids[i]]].bg) pixels[i] = 0;
  return encodePng(pixels, W, H);
}
