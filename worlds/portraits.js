// 八张岛主明信片。头像直接截取同一幅图的中间部分，换人时只换 <use> 的引用。
const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
const line = (color, width, d) => `<path fill="none" stroke="${color}" stroke-width="${width}" d="${d}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, w, h, color) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${color}"/>`;
const use = (id, x = 0, y = 0, scale = 1) => `<use href="#${id}" transform="translate(${x} ${y}) scale(${scale})"/>`;
const cream = '#fff4d6', dark = '#342923', hair = '#43302a', jade = '#245448', gold = '#f9b75f';
const forest = (color, coords) => `<g fill="${color}">${coords.map(([x,y,s]) => use('pine',x,y,s)).join('')}</g>`;
const water = (sky,sea) => [
  path(sky,'M0 0h420v324H0Z'), dot(337,86,44,'#ffe398'), use('cloud',284,111,.88),
  use('cloud',-4,70), use('cloud',93,57,.46), use('birds',312,48),
  path('#779c8b','M0 192V151Q23 145 46 158Q89 137 131 163T271 164Q330 151 357 157Q387 129 420 141V190Z'),
  path(sea,'M0 173h420v151H0Z'), path('#ffffff35','M310 173h56l23 151H270Z'),
  line('#fff7d4aa',3,'M0 183h79m14 0h25m183 3h31m6 0h20m-28 18h70M10 239h50m15 0h15m252-15h18m8 0h53M0 270h49m322-5h20'),
  use('boat',34,145,.84), use('boat',352,161,.51),
].join('');
const pines = forest('#305e50',[[16,110,1.3],[76,163,1.07],[117,122,1.14],[359,139,1.6],[410,52,2]]);
const woods = [
  path('#efce8f','M0 0h420v324H0Z'),dot(78,90,48,cream),use('cloud',272,73), use('birds',65,46),
  path('#a7ae78','M0 126Q68 83 160 144Q313 85 420 104V324H0Z'),
  forest('#749162',[[64,101,1.1],[14,44,1.55],[107,65,1.6],[337,65,1.2],[368,21,1.85]]),
  path('#517959','M0 177Q140 135 283 210Q363 161 420 168V324H0Z'),pines,
  path('#57835a','M0 263Q74 184 222 277Q360 217 420 234V324H0Z'),
  use('leaves',-5,330,1.45),use('leaves',319,358,1.4)
].join('');
const peaks = [
  path('#92c0cd','M0 0h420v324H0Z'), dot(335,72,37,'#ffdd9d'),use('cloud',-4,55),use('cloud',358,100,.8),
  path('#fdf6e3','M0 163 82 75l77 96 143-50 27-38 91 69v172H0Z'),
  path('#adc5d8','M0 169 82 75l-21 55 11-12-4 37 34 7 14-43 48 52 165-88-8 34 10 21 13-14 21 34 19-7 36 35v111H0Z'),
  path('#6f99a9','M0 160 43 129l92 75 202 5 83-75v190H0Z'),
  path('#e7f0e9','M0 174Q105 167 265 220L420 159V324H0Z'),
  forest('#38616c',[[6,147,.88],[55,177,1],[99,203,.74],[373,153,1.12],[408,109,1.35]]),
  path('#fffbec','M0 230Q158 287 420 201V324H0Z'),line('#2f4f54',2,'M0 21Q230 147 430 15'),
  use('lift',341,59),use('lift',54,47,.83)
].join('');
const studio = [
  path('#d48e65','M0 0h420v324H0Z'),path('#465278','M0 0h347v221H0Z'),dot(75,48,26,'#ffe4a0'),dot(85,40,23,'#465278'),
  ...[[28,88],[109,24],[296,85],[251,26],[125,73],[320,34],[45,17]].map(([x,y])=>dot(x,y,2,cream)),
  path('#323957','M0 157h25v-25h22v37h20v-19h29v-35h22v25h26v26h146v-56h20v19h31v-12h12v110H0Z'),
  line('#ffca7d',5,'M7 166h4m19-25h6m-6 13h6m36 7h7m22-32h6m-6 12h6m194-20h3m14 19h5m-5 12h5'),
  line('#e0a66d',11,'M138 0v224M0 210h344M345 0v215M0 102h350'),
  path('#97504c','M350 0h70v205Q310 170 350 0'),line('#6b3935',2,'M304 0v33'),
  dot(304,59,13,cream),path(gold,'M277 55q27-53 54 0Z'),use('leaves',-6,257,1.04),
  path('#ba674a','M0 273h420v51H0Z'),use('books',318,263)
].join('');
const garden = [
  path('#b5d9cf','M0 0h420v324H0Z'),dot(71,72,40,'#fff0ae'),use('cloud',321,76),use('cloud',62,102,.67),
  path('#88a966','M0 182V114Q96 132 137 177Q243 98 420 117V209Z'),
  path('#598955','M0 157Q79 128 134 186Q282 106 420 160V324H0Z'),
  path('#badbcb','M305 150l55-45 58 45v78H305Z'),line('#fff5d9',5,'M300 150l60-48 58 48M306 153h110m-80 0v76m44-76v76m-20-123v118'),
  use('leaves',305,332,1.65),use('leaves',-12,312,1.84),use('rose',49,163,1.2),use('rose',80,205,.93),
  use('rose',9,223,1.3),use('rose',383,244,1.27),use('rose',413,201,.95)
].join('');
const lake = [
  path('#f4b997','M0 0h420v324H0Z'),dot(326,108,47,'#ffe595'),use('cloud',20,61,1.2),use('birds',298,56),
  path('#989c85','M0 175Q133 82 250 158Q373 109 420 120V207H0Z'),
  path('#577d6d','M0 143Q66 156 124 183T268 165Q385 138 420 156V243H0Z'),
  use('tower',61,99),path('#78acab','M0 182h420v110H0Z'),
  line('#f4e2ae',3,'M0 191h85m-39 15h80m176-15h84m-72 18h49m13 0h44m-116 27h98'),
  path('#7f974e','M0 225Q120 255 420 237V324H0Z'),path('#bd7358','M0 255Q120 300 420 258V324H0Z'),
  line(cream,3,'M0 272Q120 320 420 273M0 297Q120 350 420 298')
].join('');
const home = [
  path('#edbf81','M0 0h420v324H0Z'),path('#fff1c9','M214 0h206v196H214Z'),
  path('#a8cdb7','M280 140q5-70 60-20 15-74 80-47v125H280Z'),line('#c98561',10,'M350 0v201m-70-128h140m-122 124h122'),
  path('#d77a5e','M393 0h27v203l-44-4q6-46 18-73-37-22-1-126'),
  line('#956146',4,'M59 0v30m-40 9 78-14m-64 13v42m49-50v27'), dot(81,65,10,'#69a598'),
  path('#fff0c5','M34 73l6 13 14 3-11 10 2 14-12-7-14 7 3-14-10-10 14-3Z'),
  use('leaves',-12,246,1.22),path('#bf6d57','M0 268h420v56H0Z'),use('books',16,244),use('books',349,236,.83)
].join('');
const symbols = `
  <g id="cloud" fill="#fff8de" opacity=".86"><path d="M0 20Q9 5 26 11Q42-20 65 8Q91-1 94 16L120 20Z"/></g>
  <g id="birds" fill="none" stroke="#46433b" stroke-width="2.5"><path d="M-14 0q8-1 14 7 4-9 12-11M12 15q6-2 10 4 2-6 10-8M-32 21q7-2 11 4 2-6 10-8"/></g>
  <g id="boat"><path fill="#a5503f" d="M-7 54h52l-8 9H2Z"/><path fill="#fff7d4" d="M0 50 28 0v50m4-39 13 39H32Z"/></g>
  <g id="leaves" fill="#386c4c"><path d="M12 3Q12-63-19-87Q-23-34 12 3M12 3Q11-78 41-102Q44-47 12 3M15 4Q41-58 74-66Q64-26 15 4"/><path fill="#82a94f" d="M14 4Q-11-68 5-95Q29-65 14 4M17 4Q32-38 66-33Q52-3 17 4"/></g>
  <g id="rose"><circle r="17" fill="#c75352"/><circle cx="-7" cy="-6" r="11" fill="#f48069"/><circle cx="5" cy="-5" r="10" fill="#f89479"/><path fill="#a84146" d="M-10-4q13 9 21-3Q7 13-10-4"/><circle cx="-1" cy="-5" r="5" fill="#ffce81"/></g>
  <path id="pine" d="M0 0-18 38h8l-17 28h12l-22 33h32v18H6V99h31L17 66h11L10 38h9Z"/>
  <g id="lift"><path stroke="#41545b" fill="none" stroke-width="3" d="M0 0v20h-13v19h26V20H0Z"/><rect fill="#bb5a42" x="-19" y="19" width="38" height="29" rx="7"/><path fill="#344f55" d="M-13 24h26v12h-26Z"/></g>
  <g id="tower" fill="#3b5d53"><path d="M0-15 5 0 21 10H13V74H-13V10H-21L-5 0Z"/><path stroke="#3b5d53" stroke-width="4" d="M0-20V0"/><path stroke="#ffbe80" stroke-width="19" stroke-dasharray="6 7" d="M0 13V67"/><path stroke="#3b5d53" stroke-width="42" stroke-dasharray="3 10" d="M0 21V80"/></g>
  <g id="books"><path fill="#325555" d="M0-12h80V0H0z"/><path fill="#ffdfa4" d="M8-26h81v14H8z"/><path fill="#b05746" d="M1-36h76v10H1z"/></g>
`;

function pet(coat, belly, eye, dog = false) {
  const ears = dog
    ? path(coat,'M-36-4Q-63-40-52 10Q-48 39-35 16M35-4Q63-40 52 10Q48 39 35 16')
    : path(coat,'M-41 8Q-48-51-36-36L-9-17M41 8Q48-51 36-36L9-17')
      + path('#e69179','M-36-8-37-28-22-15M36-8 37-28 22-15');
  return [
    oval(0,77,48,60,coat),ears,oval(0,6,45,32,coat),oval(0,59,28,31,belly),oval(0,21,21,16,belly),
    dot(-21,5,3.8,eye),dot(21,5,3.8,eye),oval(0,16,dog ? 8 : 5,dog ? 5 : 3,dog ? dark : '#ab6055'),
    line(dog ? eye : '#815049',1.7,'M-9 22q5 6 9-1 4 7 9 1'),
    dog ? '' : line(eye,1.6,'M-31 13l-21-3m21 9-21 3M31 13l21-3m-21 9 21 3'),
    dog ? line('#cb4f40',7,'M-35 36Q0 50 35 36') : '',
  ].join('');
}
const tabby = pet('#ea903e','#ffe5b9',dark) + line('#bb572a',4,'M-9-23l3 8m6-9v10m10-9-3 8');
const black = pet('#30313b','#434050','#ffd974');
const yellowDog = pet('#c5874e','#ffe9be',dark,true);
const kelp = pet('#30343a','#525351','#fff1d6',true);
const baby = [
  oval(0,78,61,77,'#ecb64e'),dot(0,0,53,cream),dot(0,0,41,'#ffce9e'),
  dot(-31,7,6,'#f6987f'),dot(28,7,6,'#f6987f'),line(dark,2.6,'M-23 0q6 7 12 0M8 0q6 7 12 0M-5 13q4 4 9 0'),
  path(hair,'M-15-38Q8-48 18-37 11-25-3-24L3-31Q-4-24-12-24Z'),
  dot(-40,-37,15,cream),dot(38,-36,15,cream),path('#f4cf76','M-57 40 53 102H-57Z')
].join('');
const steam = line('#fff8dd',3.2,'M-13-53q-8-12 0-24t0-22M4-53q-6-10 0-16t0-15');
const mug = steam + line('#fff2c8',9,'M22-34q41-4 20 23l-23 3') + path(cream,'M-37-41Q-37 9 0 9T37-41Z')
  + oval(0,-41,37,8,cream) + oval(0,-40,32,5,'#995e36') + oval(0,-41,19,3,'#edce99');
const glasses = line(dark,3,'M146 144l11 3m45 2q8-5 16 0m45-2 11-3') +
  `<g fill="#ffffff11" stroke="#49342e" stroke-width="3"><circle cx="180" cy="151" r="22"/><circle cx="240" cy="151" r="22"/></g>`;
const short = path(hair,'M144 157Q125 137 136 112Q119 91 146 81Q152 56 177 66Q222 34 253 60Q287 58 285 91Q302 124 276 153L267 114Q236 111 216 96Q203 116 162 120L151 156Z');
const bob = path(hair,'M137 155Q108 34 218 48Q301 55 282 157L267 144L255 111Q239 118 219 117L207 99L205 117L160 119L148 156Z');
const fringe = path(hair,'M139 158Q124 140 140 105Q137 53 204 55Q285 44 284 126L273 156L262 126Q225 120 215 90Q198 121 155 130L148 157Z');
const longHair = path(hair,'M121 136Q120 41 213 51Q298 51 298 140Q292 208 312 222Q265 254 181 235Q133 240 106 216Q129 182 121 136Z');
const pony = path(hair,'M163 90Q132 49 93 82Q75 99 74 132Q72 180 54 185Q105 206 124 150L143 104Z');
const cap = path('#335e56','M134 106Q126 53 182 41Q266 18 282 93Q248 84 225 88L148 113Z')
  + path('#244f46','M136 102Q206 73 287 91Q363 102 279 112Q206 95 136 102Z')
  + line('#508572',2,'M186 41Q221 43 229 86') + path('#f6dca9','M245 62l10-14 11 18-12-3Z');
const brim = path('#3e6751','M135 98 160 44Q179 34 214 44Q271 26 275 94Z')
  + path('#b07b42','M142 76Q248 61 276 88L279 102L135 99Z')
  + path('#315946','M103 105Q199 60 321 98Q335 112 282 118Q212 91 135 119Q87 120 103 105Z');
const beret = path('#aa473b','M126 105Q102 91 120 68Q160 24 231 32Q312 31 287 70Q169 73 126 105Z')
  + line('#883f38',8,'M179 41l-7-13') + path('#d96045','M117 87Q153 32 248 37Q283 37 293 54Q268 47 172 80Z');
const knit = path('#c4523c','M131 113Q121 37 211 39Q282 38 292 103Z') + dot(210,32,21,cream)
  + line('#f5ae73',4,'M150 78l8-12 9 7 8-14 10 9 9-13 12 12 10-10 10 11 14-7 7 13 10-4 6 13');
const goggles = path('#273c42','M137 95Q197 69 280 95L275 126Q253 139 221 115Q211 106 202 115Q165 144 137 120Z')
  + path('#71adb5','M146 100Q204 78 271 101L266 119Q246 123 225 109Q211 99 198 109Q167 128 147 115Z')
  + path('#c6e2d5','M154 99 179 93 160 117H151ZM230 93 246 96 234 108 224 103Z');
const visor = path(cream,'M137 108Q212 67 285 97Q354 108 264 121Q224 97 136 122Z') +
  line('#d16e4c',4,'M141 116Q217 84 274 112');
const grey = path('#77665a','M137 151Q107 137 125 109Q109 80 145 76Q152 48 177 56Q204 31 225 52Q254 41 265 70Q294 71 290 104Q309 130 277 151L264 128Q221 110 215 92Q198 121 158 124L144 154Z')
  + line('#b6a394',6,'M143 103q18-33 47-32m38 1q30 8 42 35');

// 轮廓和五官共用同一组坐标，帽子、衣服、景物和陪伴在身边的小动物各不相同。
function face(skin, smiling = false) {
  const peach = '#d87858';
  return [
    dot(141,153,15,skin),dot(279,153,15,skin),dot(141,154,8,peach),dot(279,154,8,peach),
    path(skin,'M142 139Q142 70 210 70T278 139Q282 213 210 213T142 139Z'),
    path('#ae502521','M146 126Q179 147 216 111Q236 135 275 139L271 94L159 90Z'),
    oval(164,171,13,7,'#e9795d80'),oval(256,171,13,7,'#e9795d80'),
    line('#5e362d',3.4,'M170 136q9-5 17-3M232 133q10-2 17 3'),
    smiling ? line(dark,4,'M172 155q8-10 16 0M231 155q8-10 16 0') :
      oval(181,152,4.4,6.7,dark)+oval(239,152,4.4,6.7,dark)+dot(182,149,1.4,cream)+dot(240,149,1.4,cream),
    path(peach,'M210 153l-6 13q0 4 10 2Z'),
    smiling ? path('#8a4130','M195 178Q208 202 225 178Q210 181 195 178') : line('#863b2c',3,'M198 180Q210 191 222 180')
  ].join('');
}
const apron = path(jade,'M142 234l14-6 15 41h80l14-41 13 6-10 35 12 58H139l12-58Z') +
  dot(164,276,4,gold)+dot(256,276,4,gold) + line('#b1c994',2,'M175 325v-30h70v30');
const straps = line('#36403a',17,'M146 235l32 89m91-89-29 89');
const scarf = path('#94392c','M147 225 208 265 280 221 222 298H175Z') +
  path('#e15a3e','M143 234Q222 233 272 209L285 240Q263 274 167 287Z');
const cabin = path('#945138','M-8 0h190l-30 36H-8Z') + path('#ed8856','M0 0h166L143 30H0Z') +
  path('#fff1ca','M9 0H34L28 30H2ZM58 0h23L70 30H49Zm46 0h23l-16 30H91Z');
const camera = line('#49402d',4,'M178 219l31 68 35-68') + path('#2c3431','M174 281h18l6-8h21l3 8h20v43h-68Z') +
  dot(208,304,21,'#566361')+dot(208,304,15,'#29373c')+dot(204,298,5,'#91acae')+dot(233,288,3,cream);
const flowers = use('leaves',209,346,1.05) + use('rose',201,282,1.3)+use('rose',247,304,.84)+use('rose',224,258,.9);
const props = {
  cafe: [water('#99d7d9','#439eaa') + cabin, '', '#e4ac7d', short+cap, '#fff4ce', apron,
    path('#a86543','M0 299h420v25H0z')+line('#cf8a55',6,'M0 299h420')+oval(105,303,52,8,'#824736')+
    `<g transform="translate(312 270) rotate(7)">${tabby}</g><g transform="translate(106 294)">${mug}</g>`],
  ranger: [woods, '', '#e7af7f',short+brim,'#dda249',straps+camera,
    `<g transform="translate(318 277) rotate(7)">${yellowDog}</g>`+use('leaves',24,368,1.2)],
  illustrator: [studio,longHair,'#fac797',bob+beret+glasses,'#f8e7c1',
    line('#377878',8,'M137 265h146m-157 21h168m-172 21h180'),
    `<g transform="translate(113 283) rotate(-9)">${black}</g><g transform="translate(320 257) rotate(6)">${tabby}${path(cream,'M-8 14 0-12 8 14Z')}</g>`],
  skier: [peaks, '', '#f0b482',short+knit+goggles,'#2e6770',straps+scarf,
    line(cream,3,'M209 291v32')+dot(251,270,6,gold)],
  diver: [water('#88d3db','#298e9c'),pony,'#dc996c',fringe+goggles,'#273f49',
    path('#409599','M135 229l47 96H152l-37-84m164-11-43 95h32l36-84')+line(gold,4,'M210 233v91'),
    line('#314952',12,'M277 125Q306 168 301 75V43')+line('#ec7942',14,'M301 58V40')+
    `<g transform="translate(303 273) rotate(8)">${kelp}</g>`+use('leaves',-6,362,1.25)],
  gardener: [garden,'','#f8c194',grey+glasses,'#b75c52',apron,flowers+use('rose',89,322,1.7)],
  runner: [lake,pony,'#e8aa7d',fringe+visor,'#e66542',
    path('#fff5d8','M147 228Q210 326 273 228L283 237Q219 350 138 236Z')+path('#ffe8c7','M168 291h84v34h-84Z'),
    line('#2c6567',6,'M185 301h13l-12 21m18-20 8-3v22m15-20h10l-14 15h18m-6-8v15')],
  newmom: [home,dot(249,56,39,hair),'#f9c39b',fringe,'#c45f48',
    path('#f9dcb1','M158 227Q151 265 208 259Q238 273 259 232L245 218Q209 256 173 218Z'),
    `<g transform="translate(290 254) rotate(16) scale(.93)">${baby}</g>`+path('#d17655','M106 318q34-35 143 6Z')],
};

export function mountPortraits() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width','0');
  svg.setAttribute('height','0');
  svg.setAttribute('aria-hidden','true');
  svg.id = 'portraits';
  const scenes = Object.entries(props).map(([key, [bg, back, skin, cut, shirt, detail, front]]) => {
    const body = path(shirt,'M83 330Q99 211 208 219Q321 211 337 330Z') +
      path(skin,'M188 194h44v29Q212 250 188 223Z') + path('#ac502b57','M188 199h43v18Q208 228 188 217Z');
    const smile = ['runner','gardener','diver'].includes(key);
    return `<g id="scene-${key}" stroke-linecap="round" stroke-linejoin="round">${bg + back + body + detail + face(skin,smile) + cut + front}</g>`;
  });
  svg.innerHTML = '<defs>' + symbols + scenes.join('') + '</defs>';
  document.body.append(svg);
}
