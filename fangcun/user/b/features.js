// 物件范围在摆放时产生。按材质合批也保留原面号，点中小物件时优先于包住它的楼。
export function batches(scene, interactive, skip) {
  const { count, materials, mat, pos } = scene;
  const parts = new Array(count);
  for (const a of scene.actors || []) if (a.kind === 'blades') parts.fill(a, a.start, a.end);
  if (interactive) for (const c of scene.covers || []) parts.fill(c.key, c.start, c.end);
  // 同一条船从舱顶到舷外机共用一个转轴。水线附近的轴能让船慢慢晃，不绕世界中心转。
  for (const f of scene.features || []) if (f.kind === 'boat') {
    const { center, min } = bounds(pos, f.start, f.end);
    parts.fill({ x: center[0], y: min[2] + 0.12, z: -center[1] }, f.start, f.end);
  }
  const split = materials.map(() => new Map());
  for (let i = 0; i < count; i++) {
    if (skip?.[i]) continue;
    const m = split[mat[i]], part = parts[i];
    let faces = m.get(part);
    if (!faces) m.set(part, faces = []);
    faces.push(i);
  }
  const result = [];
  split.forEach((m, i) => {
    for (const [part, tris] of m) {
      const batch = { def: materials[i], tris };
      if (typeof part === 'string') batch.cover = part;
      else if (part?.kind === 'blades') batch.rotor = part;
      else if (part) batch.boat = part;
      result.push(batch);
    }
  });
  return result;
}

function bounds(pos, start, end) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = start * 9; i < end * 9; i += 3) for (let j = 0; j < 3; j++) {
    const v = pos[i + j];
    if (v < min[j]) min[j] = v;
    if (v > max[j]) max[j] = v;
  }
  return { min, center: min.map((v, i) => (v + max[i]) / 2), size: max.map((v, i) => v - min[i]) };
}

const words = {
  post: '信箱', cat: '猫', dog: '狗', bike: '自行车', surfboard: '冲浪板', boat: '船', dive_gear: '潜水装备',
  camera: '相机', tripod: '三脚架', laptop: '笔记本电脑', guitar: '吉他', bookshelf: '书架',
  drawing_desk: '画桌', espresso_machine: '咖啡机', crib: '婴儿床', toys: '玩具', stroller: '婴儿车',
  curtains: '窗帘', window_wall: '窗户', tall_cabinets: '收纳柜', ceiling_light: '吸顶灯', network_cabinet: '机柜',
  medals: '奖牌', finish_arch: '终点拱门', track: '跑道', ski_lift: '缆车', treadmill: '跑步机',
  tent: '帐篷', picnic: '野餐垫', greenhouse: '温室', vegetable_bed: '菜畦', mushrooms: '蘑菇',
  rose: '花圃', rose_arch: '月季拱门', windmill: '风车', palm: '棕榈树', umbrella: '遮阳伞', lounger: '躺椅',
  shop: '街边小店', studio: '街角小楼', cottage: '小屋', flat: '公寓', house: '家', office: '办公楼',
  landmark: '地标', logo_sign: '标志', tiny_cube: '小方寸', mini_pc: '主机', creek: '溪流', pond: '池塘', canal: '河道',
};

// 英文只切换界面和物件通用名，记录原文与本人起的名字原样保留。
const englishWords = {
  post: 'Mailbox', cat: 'Cat', dog: 'Dog', bike: 'Bicycle', surfboard: 'Surfboard', boat: 'Boat', dive_gear: 'Dive gear',
  camera: 'Camera', tripod: 'Tripod', laptop: 'Laptop', guitar: 'Guitar', bookshelf: 'Bookshelf',
  drawing_desk: 'Drawing table', espresso_machine: 'Espresso machine', crib: 'Crib', toys: 'Toys', stroller: 'Stroller',
  curtains: 'Curtains', window_wall: 'Window', tall_cabinets: 'Cupboards', ceiling_light: 'Ceiling light', network_cabinet: 'Network cabinet',
  medals: 'Medals', finish_arch: 'Finish line', track: 'Running track', ski_lift: 'Chairlift', treadmill: 'Treadmill',
  tent: 'Tent', picnic: 'Picnic blanket', greenhouse: 'Greenhouse', vegetable_bed: 'Vegetable bed', mushrooms: 'Mushrooms',
  rose: 'Flower bed', rose_arch: 'Rose arch', windmill: 'Windmill', palm: 'Palm tree', umbrella: 'Parasol', lounger: 'Sun lounger',
  shop: 'Shop', studio: 'Studio', cottage: 'Cottage', flat: 'Flat', house: 'House', office: 'Office',
  landmark: 'Landmark', logo_sign: 'Sign', tiny_cube: 'Miniature', mini_pc: 'Computer', creek: 'Stream', pond: 'Pond', canal: 'Canal',
};

// 同一家店的外摆区也能点开店里的事。只合并同一物件的多段面，两个同类物件仍有各自的位置。
export function featuresOf(world, english = false) {
  const names = english ? englishWords : words;
  const entries = [], index = new Map(), face = new Int32Array(world.count).fill(-1);
  const spans = [...(world.features || [])].sort((a, b) => (b.end - b.start) - (a.end - a.start));
  for (const f of spans) {
    const id = f.kind + '/' + (f.keys.length ? f.keys.join('/') : f.start);
    if (!index.has(id)) {
      const { center, size } = bounds(world.pos, f.start, f.end);
      index.set(id, entries.length);
      const word = f.landStory ? (english ? 'How this place began' : '这片风景的来由') :
        names[f.kind] || (english ? 'Object' : '物件');
      const caption = f.kind !== 'camera' ? word : english ?
        (f.inside ? 'Camera indoors' : 'Camera on a tripod') : (f.inside ? '屋里的相机' : '脚架上的相机');
      entries.push({ ...f, center: f.focus || center, size, word, caption, id: entries.length });
    }
    face.fill(index.get(id), f.start, f.end);
  }
  return { entries, face };
}

// 读入和收起记录只换旁边的文字，世界和取景不重新生成。
export function describe(entry, stories) {
  const records = [];
  let label = '';
  for (const key of entry.keys) {
    const source = stories?.[key];
    if (!source) continue;
    if (!label && source.label) label = source.label;
    for (const r of source.records) if (!records.some(other => other.title === r.title && other.summary === r.summary)) records.push(r);
  }
  const title = label || entry.caption || entry.word;
  return { title, records };
}

// 先查人给物件起的名字，再查直接关联的事情。命中第二条记录时，列表也会预览那条记录。
export function matchStory(f, info, query) {
  const { title, records } = info;
  const has = s => s && s.toLowerCase().includes(query);
  const first = records[0];
  if (!query || has(title) || has(f.word)) {
    return { line: first?.title !== title ? first?.title : first?.summary };
  }
  for (const r of records) {
    if (has(r.title)) return { line: r.title };
    if (has(r.summary)) {
      const start = Math.max(0, r.summary.toLowerCase().indexOf(query) - 7);
      return { line: (start ? '…' : '') + r.summary.slice(start) };
    }
  }
  return null;
}
