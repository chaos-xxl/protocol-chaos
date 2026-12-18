// 户外的物件：放在它那件大事所在部分的空地上。每一部分给几个空位，分三档大小，物件按顺序挑第一个放得下的空位（place/index.js）。
// 屋里的物件在 home.js，楼里的（公司标志、主机、小方寸、小铺子的咖啡机）在 tones.js 的楼里，地标在格子里。
import * as L from '../library.js';

export const OUTDOOR = {
  rose_arch: { size: 'big', build: b => L.roseArch(b) },
  tent: { size: 'big', build: (b) => L.tent(b) },
  picnic: { size: 'big', build: (b, r) => L.picnic(b, r) },
  windmill: { size: 'tall', build: (b) => L.windmill(b) },
  surfboard: { size: 'small', build: (b) => b.at(0, 0, -0.1, { rot: 25 }, () => L.surfboard(b)) },
  palm: { size: 'tall', build: (b, r) => L.palm(b, 3.4, r) },
  mushrooms: { size: 'small', build: (b, r) => L.mushrooms(b, r) },
  bike: { size: 'small', build: (b) => L.bike(b) },
  camera: { size: 'small', build: (b) => L.tripod(b) },
  tripod: { size: 'small', build: (b) => L.tripod(b) },
  dog: { size: 'small', build: (b, rand, it) => b.at(0, 0, 0.02, { scale: 1.3 }, () => L.dog(b, it?.coat)) },
  cat: { size: 'small', build: (b, rand, it) => b.at(0, 0, 0.02, { scale: 1.2 }, () => L.cat(b, it?.coat)) },
  toys: { size: 'small', build: (b) => b.at(0, 0, 0, { scale: 1.3 }, () => L.toys(b)) },
  stroller: { size: 'small', build: (b) => b.at(0, 0, 0, { scale: 1.2 }, () => L.stroller(b)) },
  guitar: { size: 'small', build: (b) => L.guitar(b) },
  laptop: { size: 'small', build: (b) => b.at(0, 0, 0, () => { b.box(-0.35, -0.3, 0, 0.35, 0.3, 0.5, 'wood'); b.at(0, 0, 0.5, { scale: 1.3 }, () => L.laptop(b)); }) },
  umbrella: { size: 'big', build: (b, r) => L.umbrellaSet(b, r) },
  lounger: { size: 'big', build: (b) => L.lounger(b) },
  dive_gear: { size: 'small', build: (b) => b.at(0, 0, 0, { rot: -20 }, () => L.diveGear(b)) },
  greenhouse: { size: 'big', build: (b, r) => L.greenhouse(b, 3.0, 2.2, r) },
  vegetable_bed: { size: 'big', build: (b, r) => { b.at(0, -0.55, 0, () => L.vegetableBed(b, 2.2, 0.9, r)); b.at(0, 0.6, 0, () => L.vegetableBed(b, 2.2, 0.9, r)); } },
  medals: { size: 'small', build: (b) => L.medals(b) },
  boat: { size: 'water', build: (b) => L.boat(b, { big: true }) },
};
/** 楼里画的物件（tones.js），不进户外。 */
export const BUILDING_KINDS = new Set(['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine']);
/** 物件放得进哪几档空位。 */
export const FIT = { small: ['small', 'big', 'tall'], big: ['big', 'tall'], tall: ['tall'], water: ['water'] };

