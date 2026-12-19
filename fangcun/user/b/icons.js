// 界面的线图标，不进入场景和分享卡。
const paths = {
  sun: 'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  cloud: 'M7 19a5 5 0 0 1-.8-9.94A6.6 6.6 0 0 1 19 10a4.6 4.6 0 0 1-1.5 9Z',
  rain: 'M5.7 14a4 4 0 0 1 .7-8 6.2 6.2 0 0 1 11.8 1.2 3.6 3.6 0 0 1 .2 7.2M9 13l-2 5m6-3-2.5 7m6-7-2 5',
  wind: 'M3 8h9a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-2.7-4.4M5 16h8a3 3 0 1 1-3 3',
  snow: 'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3m-6 16 3-3 3 3M3 10l4.67-.5L6 5m12 0-1.67 4.5L21 10M3 14l4.67.5L6 19m12 0-1.67-4.5L21 14',
  below: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  study: 'M3 21V9a9 9 0 1 1 18 0v12H3Zm4-7h10m-9 0v5m8-5v5M9 11l1-4h4l1 4Z',
  geo: 'M3 12l3-4 3 3 3-8 5 4-1 6 3-2 2 4-6 6H8ZM9 11l2 10 5-8',
  relic: 'M5 9V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2M3 9h18v11H3zM12 9v4M3 15h18',
  den: 'M3 3l6 4h6l6-4-1 10-8 8-8-8zM8 12h1m6 0h1m-5 5h2',
  desk: 'M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM12 12h7v6h-7ZM6 7l3 3M6 10V7h3',
  immerse: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  restore: 'M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5',
  back: 'M14 5l-7 7 7 7', next: 'M10 5l7 7-7 7', down: 'M5 9l7 7 7-7',
  close: 'M6 6l12 12M6 18L18 6', plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
  reset: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M9 12a3 3 0 1 1 6 0 3 3 0 1 1-6 0',
  compass: 'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M7 17l3-7 7-3-3 7-7 3zM10 10l4 4',
  muted: 'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12',
  save: 'M12 3v12m-5-5 5 5 5-5M4 15v3q0 2 2 2h12q2 0 2-2v-3',
  file: 'M4 20V4q0-1 1-1h9l5 5v12q0 1-1 1H5zM13 3v6h6M8 12h7m-7 4h5',
  search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.5 15.5 21 21',
  home: 'M2 11l10-8 10 8M5 10v10h14V10m-9 10v-6h4v6',
  pet: 'M6 17c0-2 4-7 6-7s6 5 6 7c0 4-4 2-6 2s-6 2-6-2ZM3 9a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M19 9a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M8 4a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M14 4a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3',
  camera: 'M4 7h4l1-3h6l1 3h4q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 13a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
  water: 'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
  leaf: 'M21 3C8 3 1 7 6 17c11 5 15-3 15-14ZM3 21l12-12',
  coffee: 'M3 9h14v4q0 6-7 6t-7-6zM17 10h2c5 0 3 6-2 5M2 21h17M7 3v2m4-3v3',
  boat: 'M4 18l-2-5 10-3 10 3-2 5M6 11V6h12v5M12 6V3M3 21q2-2 5-1t4 0 4 0 5 1',
  bike: 'M1 16a4 4 0 1 1 8 0 4 4 0 1 1-8 0m14 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0M5 16l4-7h7l-4 7H5M8 6l4 10M6 6h4m3-2h2l4 12',
  peak: 'M2 19 9 6l4 6 3-5 6 12ZM7 10l2 2 2-2',
  post: 'M3 16V9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v7H3ZM8 4a5 5 0 0 1 5 5v7M6 10h4m1 6v5m3-5v5',
  bookshelf: 'M3 4h5v16H3zM8 6h5v14H8zM14 6l4-1 4 14-4 1zM3 16h10',
  guitar: 'M9 8q-4 0-4 4-4 2-2 6t7 3q3-1 3-4 4-2 1-6l7-7-2-2-7 7ZM8 15a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
  surfboard: 'M4 20C3 14 9 4 20 2c-1 10-9 18-16 18Zm1-1L19 3M5 20l-1 2m2-4H3',
  star: 'M12 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9z',
};
const groups = {
  home: 'house cottage flat shop office studio', pet: 'cat dog', camera: 'camera tripod', water: 'canal pond creek surfboard',
  leaf: 'rose greenhouse mushrooms vegetable_bed palm', coffee: 'espresso_machine', boat: 'boat dive_gear', bike: 'bike',
  peak: 'tent picnic ski_lift landmark',
};
const names = {};
for (const [name, keys] of Object.entries(groups)) for (const key of keys.split(' ')) names[key] = name;

export function icon(name) {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
  function path(d, fill) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d); if (fill) p.setAttribute('fill', fill);
    svg.append(p);
  }
  if (name === 'logo') {
    svg.classList.add('fc-logo');
    path('M1 7l11-5 11 5v10l-11 6-11-6Z', '#a45338');
    path('M1 7l11-5 11 5v5l-11 6-11-6Z', '#21685a');
    path('M1 7l11-6 11 6-11 6Z', '#78a584');
    path('M5 7l5-3 3 2 3-1 4 2-8 4Z', '#ffebaf');
  } else path(paths[names[name] || name] || paths.star);
  return svg;
}
