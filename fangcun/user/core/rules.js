// 世界规则里的常数（53 号第五节），早先的 Blender 宣传版用的是同一套。
export const SIDE = 24;      // 方块顶面边长
export const BASE = 3.6;     // 底座厚度
export const GAP = 0.12;     // 区域之间的缝
export const TILE = 0.18;    // 区域地块厚度

/** 一处装了 1、3、7、15、31 件事，分别长到一到五层。 */
export const floorsFor = (count) => 1 + [3, 7, 15, 31].filter((t) => count >= t).length;
