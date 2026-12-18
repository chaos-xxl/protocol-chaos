// 控件和记录都在画布以外，和离线的 HTML 一起带走。存图时只导出画布。
export const style = `
body.fc { --ink: #243e38; --warm: #b44b2c; --soft: #716c62; --line: #77694527; --milk: #fffcf5;
  --gap: clamp(12px,2vw,28px); --aside: clamp(304px,28vw,374px); --shift: 0px; --sheet: 0px;
  font: 14px/1.55 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif; color: var(--ink);
  overflow:hidden; display:block; background:#efe9e1; }
.fc.fc-paper { background-color:#faf3e1; background-image:repeating-linear-gradient(152deg,transparent 0 2px,#bc90520b 2px 3px) }
.fc.fc-paper:not(.closeup) #fc-stage canvas {
  mask-image:linear-gradient(to right,transparent,#000 6%,#000 94%,transparent),linear-gradient(to bottom,transparent,#000 5%,#000 95%,transparent);
  mask-composite:intersect;
}
.fc.fc-paper .fc-modes button[aria-pressed="true"] { background:#f6dfb7; color:#723e2c }
.fc * { box-sizing:border-box }
.fc [hidden] { display:none !important }
.fc.open { --shift: calc(var(--aside) + var(--gap)); }
.fc #fc-stage { position:fixed; inset:0 var(--shift) var(--sheet) 0; display:grid; place-items:center; overflow:hidden }
.fc #fc-stage canvas { width:auto!important; height:auto!important; max-width:min(1100px,calc(100vw - var(--shift)))!important;
  max-height:min(920px,calc(100dvh - var(--sheet)))!important; cursor:grab; image-rendering:auto; touch-action:none; user-select:none }
.fc.closeup #fc-stage { inset:calc(var(--gap) + 62px) var(--shift) 0 var(--gap); padding-bottom:calc(var(--gap) + 53px) }
.fc.closeup #fc-stage canvas { border-radius:22px; max-width:min(1100px,calc(100vw - var(--shift) - var(--gap) * 2))!important;
  max-height:min(900px,calc(100dvh - var(--gap) * 2 - 124px))!important; box-shadow:0 1px 4px #4731210c; }
.fc:not(.closeup) #fc-stage canvas { mask-image:linear-gradient(to right,transparent,#000 3%,#000 97%,transparent) }
.fc .fc-ui { -webkit-tap-highlight-color:transparent; z-index:2; }
.fc button, .fc select { color:inherit; font:inherit; background:none; padding:0; border:0; cursor:pointer; letter-spacing:inherit }
.fc button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border-radius:100px; font-weight:550; }
.fc button:hover:not(:disabled) { background:#30645010 }
.fc button:disabled { opacity:0.4; cursor:default; }
.fc button:focus-visible, .fc select:focus-visible, .fc [tabindex]:focus-visible { outline:3px solid #b26a32; outline-offset:3px }
.fc svg { flex:none; width:19px; height:19px; stroke:currentColor; stroke-width:1.7; fill:none; stroke-linecap:round; stroke-linejoin:round }
.fc .fc-float { background:#fffcf5eb; border:1px solid #79613c20; box-shadow:0 6px 26px #65532a0a,0 2px 4px #65532a0d; backdrop-filter:blur(14px); }
.fc .fc-top { position:fixed; top:max(var(--gap),env(safe-area-inset-top)); left:var(--gap); right:var(--gap); display:flex; align-items:center; justify-content:space-between; pointer-events:none; gap:8px; }
.fc .fc-top>* { pointer-events:auto }
.fc .fc-brand { display:flex; align-items:center; gap:9px; min-width:0; padding:4px 0; }
.fc .fc-logo { width:29px; height:29px; stroke:none }
.fc .fc-brand strong { font-size:21px; font-weight:800; letter-spacing:1px; line-height:1.1 }
.fc .fc-brand small { color:var(--soft); font-size:11px; font-weight:500; letter-spacing:.02em }
.fc .fc-brand .fc-file { background:#e2eee6; color:#225444; padding:0 10px; height:35px; font-size:13px; white-space:nowrap; }
.fc.open:not(.closeup) .fc-brand .fc-file { display:none }
.fc .fc-brand .fc-file:hover { background:#d3e6d9; }
.fc .fc-samples { display:flex; flex-direction:column; line-height:1.2; border-left:1px solid #71614542; padding-left:14px; margin-left:5px; gap:3px; }
.fc .fc-select { display:flex; align-items:center; position:relative; font-size:14px; font-weight:650; gap:5px; cursor:pointer }
.fc .fc-select select { position:absolute; inset:0; width:100%; opacity:0 }
.fc .fc-select:focus-within { outline:2px solid currentColor; outline-offset:4px; }
.fc .fc-select svg { width:14px; height:14px }
.fc .fc-tools,.fc .fc-buttons,.fc .fc-modes { display:flex; align-items:center; border-radius:30px; gap:2px; padding:4px }
.fc .fc-tools { gap:10px; padding:0 }
.fc .fc-tools button,.fc .fc-buttons button { height:36px; min-width:36px; padding:0 8px; font-size:13px; }
.fc .fc-modes button { padding:0 13px; }
.fc .fc-modes button[aria-pressed="true"],.fc .fc-modes button[aria-pressed="true"]:hover { background:#e0ecdf; color:#164c3f }
.fc .fc-bottom { position:absolute; bottom:max(var(--gap),env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:10px; width:max-content; max-width:98%; }
.fc .fc-bottom>div { display:flex; align-items:center; gap:10px }
.fc .fc-hint { font-size:12px; color:#615f54; letter-spacing:.02em; text-shadow:0 0 4px #fffcf5; user-select:none }
.fc .fc-primary { background:#214c40; min-height:46px; padding:0 21px; color:#fff9eb; box-shadow:0 4px 12px #1b422726; font-weight:650; }
.fc .fc-primary:hover:not(:disabled) { background:#316453 }
.fc .fc-primary svg { color:#ffda80; width:21px; height:21px; }
.fc .fc-pin { position:absolute; left:0; top:0; width:40px; height:40px; margin:-20px; background:none!important; }
.fc .fc-pin::before { content:""; height:12px; width:12px; border:2.5px solid white; border-radius:50%; background:#df542f;
  box-shadow:0 1px 6px #51291b88,0 0 0 6px #fff8e651; transition:transform .15s; }
.fc .fc-pin:hover::before, .fc .fc-pin:focus-visible::before { transform:scale(1.35); }
.fc .fc-pin.landscape::before { background:#367e74 }
.fc .fc-tip, .fc .fc-toast { position:fixed; z-index:9; width:max-content; max-width:min(280px,88vw); border-radius:13px;
   background:#fffdf6f7; box-shadow:0 8px 26px #3d311e24; border:1px solid #79613c28; padding:10px 14px; pointer-events:none; overflow-wrap:anywhere }
.fc .fc-tip b { display:block; font-size:14px; }
.fc .fc-tip small { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; color:#706657; margin-top:3px; font-size:12px; }
.fc .fc-tip span { font-size:13px; color:#675e51; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden }
.fc .fc-toast { top:80px; left:50%; transform:translateX(-50%); color:#fff; background:#20463e; }
.fc #fc-panel { position:fixed; right:var(--gap); top:calc(72px + var(--gap)); bottom:var(--gap); width:var(--aside);
  background:var(--milk); border-radius:24px; border:1px solid #68431d24; box-shadow:0 10px 40px #6147280b; overflow:hidden;
  display:flex; flex-direction:column; }
.fc #fc-panel.focused { bottom:auto; top:50%; transform:translateY(-50%); max-height:calc(100dvh - 164px - var(--gap)); }
.fc .fc-head,.fc .fc-nav { display:flex; justify-content:space-between; align-items:center; flex:none; padding:14px 18px 0; }
.fc .fc-head { gap:4px }
.fc .fc-head button,.fc .fc-nav button { min-height:36px; padding:0 8px; font-size:13px; }
.fc .fc-head button:first-child { padding-left:3px }
.fc .fc-head button:last-child { margin-left:auto; }
.fc .fc-head .fc-kicker { margin:0 auto 0 7px; }
.fc .fc-nav { border-top:1px solid var(--line); padding:11px 14px; gap:6px }
.fc .fc-nav .fc-pager { color:var(--soft); font-variant-numeric:tabular-nums; font-size:12px }
.fc .fc-scroll { padding:8px 24px 22px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#c6bca9 transparent }
.fc .fc-scroll h2 { font:700 26px/1.3 'Songti SC','Noto Serif CJK SC',serif; margin:4px 0 10px; text-wrap:balance; overflow-wrap:anywhere }
.fc .fc-scroll h2:focus { outline:0 }
.fc .fc-scroll p { margin:0 0 12px; color:var(--soft); font-size:13px; line-height:1.7; overflow-wrap:anywhere }
.fc .fc-kicker { font-size:12px; letter-spacing:.07em; color:var(--warm); font-weight:700; margin:3px 0 7px; }
.fc .fc-search { display:flex; align-items:center; gap:8px; background:#efeae082; color:var(--soft); border:1px solid var(--line);
  padding:0 11px; min-height:42px; margin:14px 0 8px; border-radius:13px; }
.fc .fc-search:focus-within { border-color:#32786b; box-shadow:0 0 0 2px #32786b26 }
.fc .fc-search svg { width:17px; height:17px; }
.fc .fc-search input { flex:1; min-width:0; color:var(--ink); background:none; border:0; padding:7px 0; font:inherit; outline:0; }
.fc .fc-search input::placeholder { color:#736c60; }
.fc .fc-scroll p.fc-results { margin:12px 0 2px; }
@media (pointer:coarse) { .fc .fc-search input { font-size:16px } }
.fc .fc-scroll .fc-index { list-style:none; margin:8px -9px 0; padding:0 }
.fc .fc-index li+li { border-top:1px solid var(--line); }
.fc .fc-index button { display:flex; gap:12px; border-radius:12px; padding:12px 8px; width:100%; text-align:left; justify-content:flex-start }
.fc .fc-index button b { font-size:15px; font-weight:650; display:block; overflow-wrap:anywhere; }
.fc .fc-index button span { flex:1; min-width:0 }
.fc .fc-index button small { display:block; font-size:12px; color:var(--soft); line-height:1.5; font-weight:400; text-overflow:ellipsis; white-space:nowrap; overflow:hidden; margin-top:2px }
.fc .fc-index i { display:grid; place-items:center; flex:none; height:36px; width:36px; border-radius:50%; color:#8e4d2d; background:#f9ecd9 }
.fc .fc-index i.cool { background:#e2eee6; color:#286455 }
.fc .fc-index button>svg { height:16px; width:16px; color:#8d897c }
.fc .fc-record { padding:16px 0 1px; margin-top:16px; border-top:1px solid var(--line); }
.fc .fc-record h3 { font-size:16px; line-height:1.6; font-weight:600; margin:0 0 7px; text-wrap:pretty; overflow-wrap:anywhere }
.fc .fc-record p { font-size:15px; line-height:1.82; color:#574e42; margin:0 0 4px; white-space:pre-line }
.fc .fc-scroll .fc-link,.fc .fc-source .fc-link { min-height:36px; padding:0 11px; margin:12px 0 0; font-size:13px; background:#e5eee4; color:#225444; }
.fc .fc-source { margin-top:18px; padding:10px 13px; border-radius:14px; background:#f5efe3; color:#554831; }
.fc .fc-source p { margin:4px 0; font-size:12px }
.fc .fc-source button { font-size:13px; min-height:36px; color:#225444; }
@media(max-width:820px),(max-aspect-ratio:1/1) {
  .fc.open { --shift:0px; --sheet:min(43dvh,390px); }
  .fc.open #fc-stage { top:52px; }
  .fc.closeup #fc-stage { left:0; right:0; bottom:var(--sheet); padding-bottom:0 }
  .fc.closeup #fc-stage canvas { max-width:calc(100vw - 20px)!important; border-radius:18px; }
  .fc:not(.open) #fc-stage canvas { max-width:110vw!important; width:110vw!important; margin-left:-5vw; }
  .fc:not(.open) #fc-stage { display:flex; align-items:center; }
  .fc #fc-panel,.fc #fc-panel.focused { top:auto; bottom:0; left:0; width:100%; transform:none; height:var(--sheet); max-height:var(--sheet); border-radius:22px 22px 0 0;
    padding-bottom:env(safe-area-inset-bottom); }
  .fc.open #fc-stage canvas { max-height:calc(100dvh - var(--sheet) - 52px)!important }
  .fc .fc-scroll { padding:2px 21px 14px; }
  .fc .fc-head { padding:6px 12px 0; }
  .fc .fc-nav { padding:5px 12px; }
  .fc .fc-scroll h2 { font-size:23px; margin:3px 0 6px; }
  .fc .fc-record { padding-top:10px; margin-top:9px; }
  .fc .fc-scroll .fc-index { margin:4px -6px 0; }
  .fc.open .fc-bottom { left:auto; right:8px; bottom:7px; transform:none; }
  .fc.open .fc-bottom .fc-buttons { padding:2px }
  .fc.open .fc-bottom .fc-buttons button { min-width:33px; height:32px; }
}
@media(max-width:600px) {
  .fc .fc-top { gap:4px; }
  .fc .fc-tools,.fc .fc-brand { gap:5px }
  .fc .fc-brand strong { display:none }
  .fc .fc-brand .fc-file { font-size:12px; padding:0 7px; gap:4px }
  .fc .fc-brand .fc-file svg { width:15px }
  .fc .fc-logo { width:24px; height:24px }
  .fc .fc-tools button,.fc .fc-modes button { min-width:32px; min-height:33px; height:33px; padding:0 6px; font-size:12px }
  .fc .fc-tools .fc-buttons,.fc .fc-tools .fc-modes { padding:3px; gap:0 }
  .fc .fc-samples { padding-left:0; margin:0; border:0; gap:2px }
  .fc .fc-select { font-size:13px; gap:2px }
  .fc .fc-tools .fc-buttons button span { display:none }
  .fc .fc-hint { font-size:11px }
  .fc .fc-primary { padding:0 14px }
}
@media(max-height:520px) and (orientation:landscape) {
  .fc.open { --shift: min(42vw,320px); --sheet:0px; }
  .fc.open #fc-stage { top:0 }
  .fc.closeup #fc-stage { inset:53px var(--shift) 0 0 }
  .fc.closeup #fc-stage canvas { max-width:calc(100vw - var(--shift) - 22px)!important; max-height:calc(100dvh - 68px)!important; border-radius:14px; }
  .fc #fc-panel,.fc #fc-panel.focused { top:58px; bottom:5px; left:auto; right:6px; width:var(--shift); height:auto; max-height:none; transform:none; border-radius:16px; }
  .fc .fc-top { top:6px; }
  .fc .fc-head { padding:4px 10px 0 }
  .fc .fc-bottom { bottom:5px; }
  .fc .fc-nav { padding:2px 8px }
  .fc .fc-hint { display:none }
}
@media(prefers-reduced-motion:reduce) { .fc * { transition:none!important } }
`;
