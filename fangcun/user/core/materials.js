// 调色板。每种材质一个底色，可选一种图案和几个标记。A 拿它做五档色阶，B 拿它生成贴图。
// 底色沿用早先的 Blender 宣传版，两版放在一起颜色是一家的。
//
// 标记：
//   ground   地面：站在上面的东西，轮廓压在它上面（A 的描边规则）
//   figure   小物件：平涂，不抖色，最暗一档不用（参考 Pixel Plays 对人物的处理）
//   emissive 自己发光：亮着的窗、灯，不受阴影影响
//   bg       背景板：受光处正好是背景色，只显示投影

export const COOL = [52, 44, 96];      // 暗部往这个紫靠
export const WARM = [255, 228, 172];   // 亮部往这个暖黄靠
export const BG = '#EFE9E1';

export const MATERIALS = {};
function def(id, c, pat = null, flags = {}) { MATERIALS[id] = { id, c, pat, ...flags }; }

// 底座和背景
def('soil_top', '#9A6440', { t: 'strata' });
def('soil_a', '#7A4A2E', { t: 'strata' });
def('soil_b', '#B07A4C', { t: 'strata' });
def('soil_c', '#5F3B28', { t: 'strata' });
def('rock', '#8E877F', { t: 'rock' });
def('bg', BG, null, { bg: true, ground: true });
// 街面
def('paving', '#E3D9C9', { t: 'tiles', w: 0.62, h: 0.62 }, { ground: true });
def('paving_plaza', '#D8CDB9', { t: 'tiles', w: 0.5, h: 0.25, stagger: true }, { ground: true });
def('curb', '#CBC2B2', { t: 'speckle', amp: 0.3 });
def('asphalt', '#555A63', { t: 'speckle', amp: 0.45 }, { ground: true });
def('stripe', '#F2EFE8', null, { ground: true });
def('stripe_yellow', '#F0C24B', null, { ground: true });
def('grass', '#8CC26A', { t: 'grass' }, { ground: true });
// 写字楼
def('office', '#F1EFEA', { t: 'bands', h: 0.68 });
def('office_band', '#D9DCE1');
def('office_cap', '#EEE4D0');
def('office_core', '#CFD3D9');
def('membrane', '#5B5F66', { t: 'speckle', amp: 0.3 });
def('frame_dark', '#3B414A');
def('frame_white', '#F4F1EA');
def('glass', '#4A6A8C', { t: 'glass' });
def('glass_warm', '#FFB566', null, { emissive: true });
def('white', '#FBFAF7');
def('solar', '#26425F', { t: 'tiles', w: 0.3, h: 0.3 });
// 砖楼和小铺子
def('brick', '#D4825A', { t: 'bricks', w: 0.5, h: 0.2, mortar: 'mortar' });
def('mortar', '#E8D8C2');
def('stone_trim', '#EADCC6');
def('teal', '#3F9A8F');
def('teal_stripes', '#3F9A8F', { t: 'stripes', w: 0.25, alt: 'awning_white' });
def('red_stripes', '#DE5A45', { t: 'stripes', w: 0.25, alt: 'awning_white' });
def('awning_white', '#F4EFE4');
def('pink', '#F2A397', { t: 'speckle', amp: 0.2 });
def('cream', '#F6E7C9');
def('shop_green', '#2F5D50');
def('gold', '#E2B24A', null, { figure: true });
def('roof_red', '#C4553F', { t: 'rows', h: 0.24 });
def('roof_grey', '#4A505B', { t: 'rows', h: 0.2 });
// 金属与设备
def('metal_dark', '#3A3F47', null, { figure: true });
def('metal_light', '#C3C8CF', null, { figure: true });
def('black', '#26272B', null, { figure: true });
def('lamp', '#FFE2B0', null, { emissive: true });
def('led_green', '#7CFFB2', null, { emissive: true });
def('led_blue', '#7CC8FF', null, { emissive: true });
def('screen', '#5C88B4', null, { emissive: true });
def('lens', '#1E3348', null, { figure: true });
def('scooter', '#9FD3C7', null, { figure: true });
def('bike', '#E05A47', null, { figure: true });
def('ac', '#E9EAEC');
def('chalkboard', '#2E3A35', null, { figure: true });
// 木头
def('wood', '#D3A272', { t: 'planks', w: 1.2, h: 0.24 });
def('wood_light', '#E3C08F');
def('wood_dark', '#8E5E3B');
def('floor_wood', '#D9A877', { t: 'planks', w: 1.7, h: 0.27, along: 'y' }, { ground: true });
def('deck', '#C99A6B', { t: 'planks', w: 2.2, h: 0.3 }, { ground: true });
def('crate', '#D7B27E', { t: 'planks', w: 0.6, h: 0.14 });
// 家
def('wall', '#F6F0E6');
def('wall_side', '#EDE3D4');
def('wall_cut', '#FBF8F3');
def('cabinet', '#EFE9DE');
def('counter_top', '#E9E6E0');
def('backsplash', '#F4F1EA', { t: 'tiles', w: 0.2, h: 0.1, stagger: true });
def('rug', '#E2805F', null, { ground: true });
def('rug_light', '#F3D9B5', null, { ground: true });
def('sofa', '#4E7FA0', null, { figure: true });
def('cushion', '#F2C14E', null, { figure: true });
def('cushion2', '#E9876B', null, { figure: true });
def('curtain', '#EEF2F2', { t: 'stripes', w: 0.16, alt: 'curtain_fold' });
def('curtain_fold', '#D9E0E2');
def('lounger', '#F0E6D2', null, { figure: true });
def('ceramic', '#E9E2D6', null, { figure: true });
def('dog_tan', '#DB9B4F', null, { figure: true });
def('dog_white', '#F7EEDF', null, { figure: true });
def('dog_dark', '#2B2220', null, { figure: true });
def('fur_black', '#353744', null, { figure: true });
def('fur_smoke', '#66636A', null, { figure: true });
def('fur_russet', '#B95829', null, { figure: true });
def('fur_eyes', '#241A1C', null, { figure: true });
def('fur_ear', '#F19A83', null, { figure: true });
def('fur_nose', '#A24D41', null, { figure: true });
// 植物
def('leaf', '#86C066', { t: 'leaves' }, { sway: true });
def('leaf_dark', '#5E9A57', { t: 'leaves' }, { sway: true });
def('leaf_light', '#A9CF72', { t: 'leaves' }, { sway: true });
def('blossom', '#F2B3C6', { t: 'leaves' }, { sway: true });
def('blossom_light', '#F9D6E0', { t: 'leaves' }, { sway: true });
def('crown_shade', '#447D5C', null, { sway: true });
def('crown', '#78AE5F', null, { sway: true });
def('crown_light', '#A4CC6E', null, { sway: true });
def('leaf_tip', '#D4E696', null, { sway: true });
def('petal_shade', '#CB788D', null, { sway: true });
def('petal_tip', '#FFEED6', null, { sway: true });
def('pine_tip', '#689862', null, { sway: true });
def('cypress', '#4C7F4E', { t: 'leaves' }, { sway: true });
def('birch', '#E8E3D8', { t: 'speckle', amp: 0.4 });
def('pot', '#D07A50', null, { figure: true });
def('pot_white', '#EEE9E0', null, { figure: true });
def('trunk', '#6E4B35');
def('pine', '#3C7458', { t: 'leaves' }, { sway: true });
// 雪山与地标
def('snow', '#F4F7FB', { t: 'snow' }, { ground: true });
def('snow_cap', '#F4F7FB', null, { sway: true });
def('mrock', '#8A8F98', { t: 'rock' });
def('mrock_cut', '#7F848D', { t: 'strata' });
def('mountain', '#F4F7FB', { t: 'mountain', snow: 'snow', rock: 'mrock' });
def('stone', '#D9C3A0', { t: 'blocks', w: 0.6, h: 0.3 });
def('stone_dark', '#B9A07D', { t: 'blocks', w: 0.6, h: 0.3 });
def('travertine', '#E0CCA4', { t: 'blocks', w: 0.36, h: 0.16 });
def('sand', '#E8D2A6', { t: 'sand' }, { ground: true });
def('column_red', '#B0402F');
def('water', '#6FB4C6', { t: 'water' }, { ground: true, water: true });
def('waterfall', '#BFE3EE', { t: 'falls' }, { water: true });
def('edge_fall', '#92D2E4', null, { water: true, opacity: 0.81 });
def('fall_pool', '#64B6CB', null, { water: true, opacity: 0.78, ground: true });
def('froth', '#EFF8F6', null, { figure: true });
def('stp_face', '#DCCFB8', { t: 'blocks', w: 0.3, h: 0.14 });
def('stone_wall', '#B9AE9C', { t: 'blocks', w: 0.75, h: 0.38, amp: 0.7 });
def('stone_rim', '#A9A498', { t: 'rock' });
def('moss', '#7DAA55', { t: 'leaves' }, { sway: true });
def('hydrangea', '#8FA6E0', null, { figure: true });
def('hydrangea_pink', '#E9A3C4', null, { figure: true });
def('paper_lamp', '#FFE6B5', null, { emissive: true });
// 森林、草地、海边
def('forest_floor', '#5F8E4C', { t: 'grass' }, { ground: true });
def('meadow', '#A9D36C', { t: 'grass' }, { ground: true });
// 花毯：草地上一片片同色的花（草的图案，花开得密）
def('carpet_yellow', '#A3CF68', { t: 'grass', flowers: 0.34, palette: ['flower_yellow', 'flower_yellow', 'flower_white'] }, { ground: true });
def('carpet_pink', '#A3CF68', { t: 'grass', flowers: 0.34, palette: ['flower_pink', 'flower_pink', 'flower_white'] }, { ground: true });
def('carpet_blue', '#A3CF68', { t: 'grass', flowers: 0.34, palette: ['hydrangea', 'hydrangea', 'flower_white'] }, { ground: true });
def('leaf_litter', '#8F8A4A', { t: 'speckle', amp: 0.5 }, { ground: true });
def('sea', '#45B5CB', { t: 'water' }, { water: true, ground: true, opacity: 0.5 });
def('sea_deep', '#2A7FA6', null, { water: true, opacity: 0.45 });
def('sea_floor', '#EADFC0', { t: 'speckle', amp: 0.3 }, { ground: true, caustics: 1 });
def('sea_floor_mid', '#A8D8D0', { t: 'speckle', amp: 0.3 }, { ground: true, caustics: 0.52 });
def('sea_floor_deep', '#6FB9CB', { t: 'speckle', amp: 0.35 }, { ground: true, caustics: 0.07 });
def('foam', '#F4FBFD', null, { figure: true });
def('fire', '#FF8A3D', null, { emissive: true });
def('cliff', '#A2998B', { t: 'rock' });
def('path', '#CDB894', { t: 'speckle', amp: 0.35 }, { ground: true });
def('hay', '#E0BE6A', { t: 'rows', h: 0.12 }, { figure: true });
def('coral', '#F07E6E', null, { figure: true });
def('coral_yellow', '#F4C95D', null, { figure: true });
def('seaweed', '#3F9A5C', null, { sway: true });
def('coral_purple', '#B07CC6', null, { figure: true });
def('sea_mid', '#2F98B8', { t: 'water' }, { water: true, opacity: 0.38 });
def('palm', '#6AAA4E', { t: 'leaves' }, { sway: true });
def('palm_trunk', '#9C7B55', { t: 'rows', h: 0.18 });
def('surf', '#F2C14E', null, { figure: true });
def('surf_stripe', '#E2553F', null, { figure: true });
def('gingham', '#EA9B82', null, { figure: true });
def('tent', '#E9744E', null, { figure: true });
def('tent_dark', '#B9563A', null, { figure: true });
def('mushroom', '#D9483A', null, { figure: true });
def('crib', '#F3E9DA', null, { figure: true });
def('toy_red', '#E5533E', null, { figure: true });
def('toy_blue', '#4F86C6', null, { figure: true });
def('toy_yellow', '#F2C14E', null, { figure: true });
def('cat_grey', '#8C8A8F', null, { figure: true });
def('cat_orange', '#E39A4B', null, { figure: true });
def('guitar', '#C9874A', null, { figure: true });
def('wicker', '#C9A06A', { t: 'speckle', amp: 0.4 }, { figure: true });
def('sail', '#F3EBDD', null, { figure: true });
// 千人千面：几种地形和新物件
def('willow', '#A3C866', { t: 'leaves' }, { sway: true });
def('fruit', '#F2B33D', null, { figure: true });
def('fruit_red', '#E0493B', null, { figure: true });
def('track_red', '#C8634A', { t: 'speckle', amp: 0.25 }, { ground: true });
def('lane', '#F6F1E7', null, { ground: true });
def('medal_gold', '#E8B83A', null, { figure: true });
def('medal_silver', '#CDD2D8', null, { figure: true });
def('ribbon_red', '#D9483A', null, { figure: true });
def('ribbon_blue', '#3F78C8', null, { figure: true });
def('greenhouse_glass', '#D6EEE6', null, { water: true, opacity: 0.32 });
def('soil_bed', '#6E4B34', { t: 'speckle', amp: 0.4 }, { ground: true });
def('cabbage', '#8CC45A', null, { figure: true });
def('hull', '#F4F1EA', null, { figure: true });
def('hull_stripe', '#2F6FA8', null, { figure: true });
def('tank_yellow', '#F2C14E', null, { figure: true });
def('bc_black', '#2E3138', null, { figure: true });
def('banner', '#F0603C', null, { figure: true });
def('banner_blue', '#3F7FD0', null, { figure: true });
def('steel', '#7D838C', null, { figure: true });
def('chair_red', '#D9483A', null, { figure: true });
def('ski_run', '#FCFDFF', { t: 'snow' }, { ground: true });
def('chalet_wood', '#A8724A', { t: 'planks', w: 2.0, h: 0.24 });
def('bedding', '#F3EDE3', null, { figure: true });
def('bedding_blue', '#9DB8D9', null, { figure: true });
def('room_blue', '#DCE6EE');
def('room_pink', '#F2DFDA');
def('room_sage', '#DDE6D3');
def('floor_tile', '#E6E1D6', { t: 'tiles', w: 0.4, h: 0.4 }, { ground: true });
def('stp_col', '#F3EAD8');
def('stp_steps', '#C4BEB3', { t: 'blocks', w: 0.8, h: 0.22 });
def('bridge_stone', '#E4E0D6');
def('rock_garden', '#A7A39A', { t: 'speckle', amp: 0.5 });
def('lotus', '#7DB85E');
def('lotus_pink', '#F2A7BE', null, { figure: true });
// 花、书、货、画
for (const [k, c] of Object.entries({
  flower_pink: '#F29BB0', flower_yellow: '#F6CF4A', flower_white: '#F7F3EA', flower_red: '#E0503F',
  book_red: '#C9503E', book_blue: '#3F6E9E', book_cream: '#EFE3CB', book_green: '#5C8C5E', book_yellow: '#E8B948', book_navy: '#2C3E5C',
  product_a: '#E36B5A', product_b: '#5AA3C9', product_c: '#F1C75B', product_d: '#7FBF8A', product_e: '#F3EEE4',
  art_red: '#D9573F', art_blue: '#4E86B8', art_yellow: '#F0C14B', art_green: '#6FA56B', art_cream: '#F4E9D6', art_sky: '#BFD9EA',
})) def(k, c, null, { figure: true });

export function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp255 = (v) => Math.max(0, Math.min(255, Math.round(v)));

/** 五档色阶：暗部往紫偏，亮部往暖黄偏（Pixel Plays 的做法，参数按宣传版的暖调调过）。 */
export function rampOf(rgb) {
  const mix = (m, tint, k) => [0, 1, 2].map((i) => clamp255(lerp(rgb[i] * m, tint[i], k)));
  return [mix(0.42, COOL, 0.34), mix(0.64, COOL, 0.18), mix(0.85, COOL, 0.05), mix(1, WARM, 0), mix(1.08, WARM, 0.24)];
}
