// 控件和记录都在画布以外，和离线的 HTML 一起带走。存图时只导出画布。
export const style = `
body.fc { --ink: #243e38; --warm: #b44b2c; --soft: #716c62; --line: #77694527; --milk: #fffcf5;
  --gap: clamp(12px,2vw,28px); --aside: clamp(304px,28vw,374px); --note:clamp(272px,24vw,382px); --edge:clamp(34px,5vw,116px); --paper:#efe9e1;
  font: 14px/1.55 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif; color: var(--ink);
  overflow:hidden; display:block; background:#efe9e1; }
.fc.fc-soft { --paper:#f5e5d3; background-color:var(--paper) }
.fc.fc-soft .fc-modes button[aria-pressed="true"] { background:#f5d4bc; color:#823819 }
.fc.fc-paper { --paper:#faf3e1; background-color:var(--paper) }
.fc.fc-paper .fc-modes button[aria-pressed="true"] { background:#f6dfb7; color:#723e2c }
.fc * { box-sizing:border-box }
.fc [hidden] { display:none !important }
.fc #fc-stage { position:fixed; inset:0; overflow:hidden }
.fc #fc-stage canvas { display:block; width:100%!important; height:100%!important; max-width:none!important; max-height:none!important;
  cursor:grab; image-rendering:auto; touch-action:none; user-select:none }
.fc #fc-stage::after,.fc #fc-stage::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .35s; }
.fc #fc-stage::before { z-index:1; background:radial-gradient(ellipse 410px 129px at 55px 20px,var(--paper) 5%,color-mix(in srgb,var(--paper) 85%,transparent) 43%,transparent); }
.fc #fc-stage::after { background:linear-gradient(to left, var(--paper) 0 calc(var(--edge) + var(--note) - 4px),
   color-mix(in srgb,var(--paper) 91%,transparent) calc(var(--edge) + var(--note) + 26px),transparent calc(var(--edge) + var(--note) + 23vw)); }
.fc.closeup #fc-stage::after,.fc.closeup #fc-stage::before { opacity:1 }
.fc svg.fc-leader { position:fixed; inset:0; z-index:1; width:100%; height:100%; pointer-events:none; color:#ad5638; stroke-width:1.3; }
.fc .fc-leader path:first-child { stroke:#fffcf2c7; stroke-width:3.3 }
.fc .fc-leader circle { fill:#d95732; stroke:#fff9ea; stroke-width:2 }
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
.fc[data-weather] { --clear:#efe9e1; --tint:var(--clear); --paper:color-mix(in srgb-linear,var(--tint) var(--amount,100%),var(--clear)); }
.fc.fc-paper[data-weather] { --clear:#faf3e1; }
.fc[data-weather=rain] { --tint:#b1c8d5 }
.fc[data-weather=cloud] { --tint:#d6dbde }
.fc[data-weather=wind] { --tint:#e2eadf }
.fc[data-weather=snow] { --tint:#c6d8eb }
.fc.fc-paper[data-weather=rain] { --tint:#d8e9ea }
.fc.fc-paper[data-weather=cloud] { --tint:#e9eede }
.fc.fc-paper[data-weather=wind] { --tint:#edf1de }
.fc.fc-paper[data-weather=snow] { --tint:#e0eaee }
.fc .fc-top { z-index:3 }
.fc .fc-sky { margin-left:10px; margin-right:auto; position:relative; display:flex; align-items:center;
  padding:4px; border-radius:26px; white-space:nowrap; font-size:13px; }
.fc.immersed .fc-sky { display:none }
.fc .fc-sky button { min-height:36px; padding:0 10px; gap:6px; }
.fc .fc-sky .fc-weather svg:last-child { width:13px; }
.fc .fc-weather[aria-expanded=true] { background:#e2ecdf; color:#195745 }
.fc .fc-skies [data-mode=sun] svg,.fc[data-weather=sun] .fc-weather svg:first-child { color:#bf701f }
.fc .fc-skies [data-mode=rain] svg,.fc[data-weather=rain] .fc-weather svg:first-child { color:#246b94 }
.fc .fc-skies [data-mode=snow] svg,.fc[data-weather=snow] .fc-weather svg:first-child { color:#4b7da0 }
.fc .fc-sky .fc-quick { color:#255d51; background:#deede5; padding-inline:12px; margin-left:3px; }
.fc[data-weather=sun] .fc-quick { color:#265e7d; background:#deecf1; }
.fc .fc-sky .fc-quick:hover:not(:disabled) { background:#c9e3df; color:#17473b }
.fc .fc-forecast { position:absolute; top:calc(100% + 9px); left:0; width:min(318px,100vw - 2 * var(--gap));
  border-radius:20px; padding:12px; box-shadow:0 8px 24px #54493320; background:#fffcf5f7; }
.fc .fc-skies,.fc .fc-spells,.fc .fc-strength { display:flex; align-items:center; gap:3px; }
.fc .fc-skies button { font-size:12px; flex:1; padding:9px 0 7px; gap:4px; border-radius:13px; flex-direction:column; }
.fc .fc-skies svg { width:24px; height:24px; }
.fc .fc-skies button[aria-pressed=true] { background:#dfebdf; color:#184838; font-weight:650 }
.fc .fc-strength { padding:9px 6px 2px; gap:9px; font-size:12px; }
.fc .fc-strength input { flex:1; min-width:0; height:30px; margin:0; cursor:pointer; accent-color:#24695a; }
.fc .fc-strength span:last-child { min-width:36px; text-align:right; font-variant-numeric:tabular-nums }
.fc .fc-spells { border-top:1px solid var(--line); margin-top:8px; padding-top:9px; gap:6px; }
.fc .fc-spells button { flex:1; background:#edf2e9; color:#29584d; font-size:12px; padding:0 5px; }
.fc .fc-spells .fc-compare { color:#82501a; background:#fff1d6; touch-action:none; user-select:none; -webkit-touch-callout:none; }
.fc .fc-spells .fc-compare[aria-pressed=true] { background:#ffdc91; }
.fc .blowing .fc-spells button:first-child,.fc:not([data-weather=sun]) .blowing .fc-quick { color:white; background:#24695a; }
@media(max-width:930px) {
  .fc .fc-sky { position:absolute; top:calc(100% + 8px); left:0; margin:0; font-size:12px; padding:3px; }
  .fc .fc-sky button { min-height:34px; }
  .fc .fc-sky .fc-quick { padding-inline:10px; }
  .fc.open .fc-sky .fc-quick,.fc.open .fc-weather span,.fc.open .fc-weather svg:last-child { display:none }
  .fc.open .fc-sky .fc-weather { padding-inline:7px; }
}
@media(max-width:360px) {
  .fc.open .fc-sky { left:-6px; }
}
@media(max-height:450px) {
  .fc .fc-forecast { top:0; left:calc(100% + 8px); max-width:calc(100vw - 2 * var(--gap) - 56px); }
  .fc .fc-sky .fc-quick,.fc .fc-weather span,.fc .fc-weather svg:last-child { display:none }
}
.fc .fc-bottom { position:absolute; bottom:max(var(--gap),env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:10px; width:max-content; max-width:98%; }
.fc .fc-bottom>div { display:flex; align-items:center; gap:10px }
.fc .fc-hint { font-weight:520; font-size:14px; color:#526a60; text-align:center; max-width:calc(100vw - 20px); letter-spacing:.02em; text-shadow:0 0 4px #fffcf5; user-select:none }
.fc button.fc-echo { padding:9px 16px; color:#713e26; background:#fff9ecf7; box-shadow:0 3px 16px #834c3021,0 0 0 1px #ae763624; font-size:14px; max-width:calc(100vw - 20px); white-space:normal; line-height:1.45 }
.fc button.fc-echo:hover { background:#ffedc8 }
.fc .fc-echo span+span { color:#bc4e2e;font-size:17px }
@keyframes echo-up{ from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:none} }
@keyframes echo-dot{ 0%{box-shadow:0 0 0 0 #fff9c8e0}100%{box-shadow:0 0 0 15px #fff9c800} }
@media(prefers-reduced-motion:no-preference){.fc button.fc-echo{animation:echo-up .38s ease-out both} .fc .fc-pin.fc-echo-pin::before { animation:echo-dot 1.15s ease-out 4 }}
@media(max-height:454px){.fc button.fc-echo{padding:4px 12px;font-size:12px;position:absolute;left:50%;width:max-content;transform:translateX(-50%);animation:none;bottom:46px}}
.fc .fc-primary { background:#214c40; min-height:46px; padding:0 21px; color:#fff9eb; box-shadow:0 4px 12px #1b422726; font-weight:650; }
.fc .fc-below { min-height:46px; padding:0 17px; color:#72452f; font-weight:630; border-radius:25px; background:#fff4dc }
.fc .fc-below svg { color:#aa5937 }
.fc .fc-below:hover:not(:disabled) { background:#ffebc7 }
.fc .fc-detail { color:var(--soft); line-height:1.85; margin:10px 0 0 }
.fc .fc-primary:hover:not(:disabled) { background:#316453 }
.fc .fc-primary svg { color:#ffda80; width:21px; height:21px; }
.fc .fc-pin { position:absolute; z-index:1; left:0; top:0; width:32px; height:32px; margin:-16px; background:none!important;
  touch-action:none; -webkit-tap-highlight-color:transparent; }
.fc .fc-pin::before { content:""; width:8px; height:8px; background:#de5b3e; border-radius:50%; border:2px solid #fffaf0f2;
  box-shadow:0 1px 4px #5b311651,0 0 0 4px #fff9e639; transition:transform .16s,box-shadow .16s; }
.fc .fc-pin:hover::before,.fc .fc-pin:focus-visible::before { transform:scale(1.32); box-shadow:0 2px 6px #51291b61,0 0 0 5px #fff8e65e; }
.fc .fc-pin:focus-visible { outline-offset:0 }
.fc .fc-pin[data-state=scenery]::before { width:7px; height:7px; background:#567e7547; border-color:#fffdf4; box-shadow:0 0 0 1px #29453d77,0 1px 4px #203f3844 }
.fc .fc-pin[data-state=waiting]::before { width:7px; height:7px; background:#ce8732; border-radius:3px; rotate:45deg }
.fc .fc-pin[data-state=context]::before { background:#ffefd7; box-shadow:0 0 0 2px #bb664b }
.fc .fc-edition { color:#5d685e; font-size:12px; font-weight:600; white-space:nowrap; padding:5px 9px; border-radius:20px; background:#fff9eeee }
.fc .fc-edition.mine { background:#e1ece2; color:#225343 }
.fc .fc-bottom .fc-hint.with-entry { display:flex; flex-direction:column; gap:5px; align-items:center; max-width:calc(100vw - 24px) }
.fc .fc-hint.with-entry>span { color:#534e43; font-size:12px; line-height:1.35 }
.fc .fc-entry { background:#fffaf0f7; padding:8px 13px; min-height:40px; max-width:min(490px,calc(100vw - 24px)); font-size:14px;
  color:#24473d; box-shadow:0 3px 14px #533f1c16,0 0 0 1px #955d2d21; gap:9px; line-height:1.5; }
.fc .fc-entry:not(.load)::before { content:""; flex:none; width:7px; height:7px; border-radius:50%; background:#d15d3f }
.fc .fc-entry small { white-space:nowrap; font-weight:500; color:#775b42; font-size:12px; max-width:35%; text-overflow:ellipsis; overflow:hidden }
.fc .fc-entry b { font-weight:650; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
.fc .fc-entry.load small { max-width:none }
.fc .fc-entry:hover:not(:disabled) { background:#fff3dc }
.fc .fc-entry svg { color:#b24e30; width:16px; height:16px }
.fc #fc-panel p.fc-context { font-size:13px; line-height:1.65; border-left:2px solid #bb744b66; padding-left:11px; margin:14px 0 4px; color:#665843 }
.fc .fc-index button[data-state=scenery] i { background:#edf0e8; color:#63776b }
.fc .fc-index button[data-state=waiting] i { background:#f8edd6; color:#9b6227 }
@media(max-width:700px){
  .fc .fc-entry { font-size:13px; padding-inline:11px; gap:6px; min-height:38px }
  .fc .fc-edition { font-size:11px; padding:5px 6px }
  .fc .fc-brand:has(.fc-edition) strong { display:none }
}
@media(max-width:415px){ .fc .fc-brand:has(.fc-edition) .fc-logo { display:none } }
@media(max-height:520px){ .fc .fc-hint.with-entry>span { display:none } .fc .fc-entry { min-height:32px; font-size:12px; padding-block:5px } }
.fc .fc-immerse svg { width:17px; height:17px; }
.fc.immersed #fc-stage::after,.fc.immersed #fc-stage::before { opacity:0; }
.fc.immersed .fc-brand,.fc.immersed #fc-panel,.fc.immersed .fc-bottom,.fc.immersed .fc-tools .fc-modes,
.fc.immersed .fc-tools button:not(.fc-immerse),.fc.immersed .fc-tip,.fc.immersed .fc-leader { display:none }
.fc.immersed .fc-top { justify-content:flex-end; }
.fc.immersed .fc-buttons { opacity:.42; transition:opacity .2s; }
.fc.immersed .fc-buttons:hover,.fc.immersed .fc-buttons:has(:focus-visible) { opacity:1; }
@media(pointer:coarse) { .fc .fc-pin { width:42px; height:42px; margin:-21px } }
@media(max-width:740px) {
  .fc .fc-tools .fc-buttons button span { display:none }
}
@media(max-width:359px) {
  .fc .fc-brand .fc-logo { display:none }
  .fc .fc-tools .fc-buttons button { min-width:29px; padding:0 4px; }
  .fc .fc-tools .fc-modes button { min-width:31px; padding:0 4px; }
  .fc .fc-brand .fc-file { height:32px; padding:0 3px; }
}
.fc .fc-tip, .fc .fc-toast { position:fixed; z-index:9; width:max-content; max-width:min(280px,88vw); border-radius:13px;
   background:#fffdf6f7; box-shadow:0 8px 26px #3d311e24; border:1px solid #79613c28; padding:10px 14px; pointer-events:none; overflow-wrap:anywhere }
.fc .fc-tip b { display:block; font-size:14px; }
.fc .fc-tip small { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; color:#706657; margin-top:3px; font-size:12px; }
.fc .fc-tip span { font-size:13px; color:#675e51; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden }
.fc .fc-toast { top:80px; left:50%; transform:translateX(-50%); color:#fff; background:#20463e; }
.fc #fc-panel { position:fixed; right:var(--gap); top:calc(72px + var(--gap)); bottom:var(--gap); width:var(--aside);
  background:var(--milk); border-radius:24px; border:1px solid #68431d24; box-shadow:0 10px 40px #6147280b; overflow:hidden;
  display:flex; flex-direction:column; }
.fc #fc-panel.focused { --portrait:0; left:auto; right:var(--edge); top:50%; bottom:auto; transform:translateY(-50%);
  width:var(--note); max-height:calc(100dvh - 136px - var(--gap)); height:auto; border:none; background:none; box-shadow:none; border-radius:0; }
.fc #fc-panel.focused .fc-head { padding:0 0 12px; color:#655e50; }
.fc #fc-panel.focused .fc-head button:first-child { padding-left:0; gap:3px; }
.fc #fc-panel.focused .fc-head button:last-child { padding-right:0; }
.fc #fc-panel.focused .fc-scroll { padding:0 6px 16px 0; }
.fc #fc-panel.focused .fc-kicker { font-size:12px; letter-spacing:.12em; margin:0 0 10px; }
.fc #fc-panel.focused h2 { font-size:clamp(26px,2.25vw,36px); margin:0 0 16px; }
.fc #fc-panel.focused .fc-record { border-top:0; padding:0; margin-top:14px; }
.fc #fc-panel.focused .fc-record + .fc-record { padding-top:16px; border-top:1px solid var(--line); }
.fc #fc-panel.focused .fc-nav { padding:10px 0 0; gap:0; color:#446357; }
.fc #fc-panel.focused .fc-nav button:first-child { padding-left:0 }
.fc #fc-panel.focused .fc-nav button:last-child { padding-right:0 }
.fc #fc-panel.focused .fc-scroll:focus-visible { outline-offset:-3px }
.fc #fc-panel.focused .fc-scroll.more { mask-image:linear-gradient(to top,transparent 0,#000 19px); }
.fc #fc-panel.focused .fc-more { font-size:11px; color:#985230; margin-left:auto; min-height:30px; padding:0 4px; }
.fc #fc-panel.focused .fc-head .fc-more:not([hidden]) + button { margin-left:6px }
.fc .fc-head,.fc .fc-nav { display:flex; justify-content:space-between; align-items:center; flex:none; padding:14px 18px 0; }
.fc .fc-head { gap:4px }
.fc .fc-head button,.fc .fc-nav button { min-height:36px; padding:0 8px; font-size:13px; }
.fc .fc-head button:first-child { padding-left:3px }
.fc .fc-head button:last-child { margin-left:auto; }
.fc .fc-head .fc-kicker { margin:0 auto 0 7px; }
.fc .fc-nav { border-top:1px solid var(--line); padding:11px 14px; gap:6px }
.fc .fc-nav .fc-return { min-width:0 }
.fc .fc-nav .fc-return span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
.fc .fc-nav .fc-return + button { flex:none }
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
.fc .fc-scroll .fc-link,.fc .fc-source .fc-link { min-height:36px; max-width:100%; white-space:normal; overflow-wrap:anywhere; padding:0 11px; margin:12px 0 0; font-size:13px; background:#e5eee4; color:#225444; }
.fc #fc-panel .fc-route { width:100%; border-radius:10px; text-align:left; gap:12px; padding-block:8px; color:var(--ink) }
.fc #fc-panel .fc-route span { flex:1; min-width:0 }
.fc #fc-panel .fc-route small { font-size:12px; font-weight:600; line-height:1.5; color:var(--warm); letter-spacing:.04em;
  display:block; white-space:nowrap; text-overflow:ellipsis; overflow:hidden }
.fc #fc-panel .fc-route b { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2;
  overflow:hidden; margin-top:4px; font-size:15px; line-height:1.5; font-weight:650; overflow-wrap:anywhere; text-wrap:balance; }
.fc .fc-route i { display:grid; place-items:center; width:34px; height:34px; border-radius:50%; flex:none; background:#285648; color:#fffbed; transition:transform .18s }
.fc .fc-route i svg { width:17px; height:17px; stroke-width:2.2 }
.fc #fc-panel .fc-route:hover i { transform:translateX(2px); background:#327562; }
.fc #fc-panel .fc-begin { padding:13px 14px; margin:14px 0 4px; background:#f4ecdc; border-radius:14px }
.fc #fc-panel .fc-begin:hover { background:#ede3ce }
.fc #fc-panel.focused .fc-nav.fc-connected { padding:6px 0 0; display:block }
.fc #fc-panel.focused .fc-follow { padding-inline:0 4px }
.fc #fc-panel.focused .fc-other { font-size:12px; min-height:28px; color:var(--soft); padding:0 2px; text-decoration:underline; text-underline-offset:3px }
.fc .fc-also { margin-top:13px; font-size:13px; color:#406557 }
.fc .fc-also summary { cursor:pointer; list-style:none; padding-block:4px }
.fc .fc-also summary::-webkit-details-marker { display:none }
.fc .fc-also summary::before { content:'＋'; margin-right:4px; font-size:14px }
.fc .fc-also[open] summary::before { content:'−'; padding-inline:2px }
.fc .fc-also button { display:block; width:100%; padding:9px 4px; border-top:1px dashed var(--line); border-radius:0; text-align:left; overflow-wrap:anywhere }
@media (max-width:900px),(max-height:630px) {
  .fc #fc-panel .fc-route b { font-size:13px; margin-top:1px; }
  .fc #fc-panel .fc-route small { font-size:11px; }
  .fc #fc-panel.focused .fc-nav.fc-connected,.fc #fc-panel.focused .fc-follow { padding-block:3px; }
  .fc #fc-panel.focused .fc-other { min-height:24px; }
  .fc .fc-route i { width:30px; height:30px }
  .fc .fc-also { margin-top:6px; font-size:12px }
}
.fc .fc-source { margin-top:18px; padding:10px 13px; border-radius:14px; background:#f5efe3; color:#554831; }
.fc .fc-source p { margin:4px 0; font-size:12px }
.fc .fc-source button { font-size:13px; min-height:36px; color:#225444; }
@media(max-width:1000px) {
  body.fc { --note:clamp(224px,29vw,287px); --edge:clamp(18px,3.6vw,36px); }
  .fc #fc-panel.focused .fc-record h3 { font-size:15px }
  .fc #fc-panel.focused .fc-record p { font-size:14px; line-height:1.65 }
}
@media (max-aspect-ratio: 10/11), (max-width: 640px) and (min-height: 521px) {
  .fc #fc-stage::after { background:linear-gradient(to bottom, var(--paper) 0 calc(var(--end,40vh) - 22px),
    color-mix(in srgb,var(--paper) 88%,transparent) calc(var(--end,40vh) + 8px),transparent calc(var(--end,40vh) + 15vh)); }
  .fc #fc-panel:not(.focused) { top:auto; bottom:0; left:0; width:100%; height:min(43dvh,432px); border-radius:22px 22px 0 0;
    padding-bottom:env(safe-area-inset-bottom); }
  .fc #fc-panel.focused { --portrait:1; right:clamp(18px,6vw,64px); width:min(72vw,404px); transform:none;
    max-height:calc(45dvh - 64px); top:clamp(74px,10dvh,124px); }
  .fc #fc-panel.focused .fc-head { padding-bottom:5px; }
  .fc #fc-panel.focused .fc-nav { padding-top:4px; }
  .fc #fc-panel.focused .fc-scroll { padding-bottom:8px; }
  .fc #fc-panel.focused .fc-kicker { font-size:11px; margin:0 0 4px; }
  .fc #fc-panel.focused h2 { font-size:clamp(21px,5.8vw,28px); margin-bottom:8px }
  .fc #fc-panel.focused .fc-record { margin-top:6px }
  .fc #fc-panel.focused .fc-record + .fc-record { margin-top:10px; padding-top:8px; }
  .fc #fc-panel.focused .fc-record h3 { margin-bottom:2px; font-size:14px; line-height:1.45; }
  .fc #fc-panel.focused .fc-record p { font-size:13px; line-height:1.55; }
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
  .fc .fc-primary,.fc .fc-below { padding:0 12px; font-size:13px; }
  .fc .fc-bottom>div { gap:6px }
  .fc .fc-bottom .fc-buttons button { padding:0 5px; min-width:32px; }
}
@media(max-height:520px) and (orientation:landscape) {
  body.fc { --note:min(37vw,270px); --edge:3vw; --aside:min(42vw,320px) }
  .fc #fc-panel:not(.focused) { top:58px; bottom:5px; left:auto; right:6px; width:var(--aside); height:auto; max-height:none; transform:none; border-radius:16px; }
  .fc #fc-panel.focused { top:56px; bottom:auto; max-height:calc(100dvh - 62px); transform:none; }
  .fc #fc-panel.focused .fc-head,.fc #fc-panel.focused .fc-nav { padding:0 }
  .fc #fc-panel.focused h2 { font-size:21px; margin-bottom:8px }
  .fc #fc-panel.focused .fc-kicker { font-size:11px; margin:0 0 4px }
  .fc #fc-panel.focused .fc-record { margin-top:6px }
  .fc #fc-panel.focused .fc-record h3 { margin-bottom:2px; font-size:14px; line-height:1.45; }
  .fc #fc-panel.focused .fc-record p { font-size:13px; line-height:1.55; }
  .fc .fc-top { top:6px; }
  .fc .fc-head { padding:4px 10px 0 }
  .fc .fc-bottom { bottom:5px; }
  .fc.open .fc-bottom { left:var(--gap); transform:none; }
  .fc .fc-nav { padding:2px 8px }
  .fc .fc-bottom > .fc-hint { display:none }
}
@media(max-height:670px) and (orientation:portrait) {
  .fc #fc-panel.focused { top:61px; max-height:calc(50dvh - 60px); }
  .fc #fc-panel.focused .fc-head { padding:0; }
  .fc #fc-panel.focused .fc-nav { padding:0; }
}
@media(max-width:400px) and (min-height:521px) {
  .fc #fc-panel.focused { width:75vw; right:5vw; }
  .fc #fc-panel.focused .fc-head button,.fc #fc-panel.focused .fc-nav button { min-height:32px; font-size:12px; gap:3px }
}
@media(max-width:360px) and (min-height:521px) {
  .fc #fc-panel.focused { width:79vw; max-height:calc(55dvh - 60px); }
  .fc #fc-panel.focused .fc-head button { padding-inline:4px }
  .fc #fc-panel.focused .fc-record h3 { font-size:13px }
  .fc #fc-panel.focused .fc-also { margin-top:3px }
  .fc #fc-panel.focused .fc-scroll { padding-bottom:4px }
  .fc .fc-also summary { padding-block:2px }
}
@media(min-width:375px) {
  .fc .fc-tools .fc-buttons .fc-immerse span { display:inline }
}
.fc.immersed .fc-tools .fc-buttons .fc-immerse span { display:inline }
@media (max-width:367px) {
  .fc .fc-below svg,.fc .fc-primary svg { display:none }
  .fc .fc-bottom .fc-buttons button { min-width:30px; padding:0 4px }
  .fc .fc-below,.fc .fc-primary { padding:0 10px }
}
html:lang(en) .fc .fc-brand strong { font-size:19px; letter-spacing:-.04em; }
@media(max-width:870px) {
  html:lang(en) .fc .fc-tools .fc-buttons button span { display:none }
  html:lang(en) .fc .fc-brand strong { display:none }
}
@media(max-width:520px) {
  html:lang(en) .fc .fc-hint { font-size:10px; letter-spacing:0 }
  html:lang(en) .fc .fc-samples small { font-size:10px }
  html:lang(en) .fc .fc-select { font-size:12px }
  html:lang(en) .fc .fc-head button,html:lang(en) .fc .fc-nav button { font-size:12px; padding-inline:3px; gap:2px }
  html:lang(en) .fc .fc-head button:first-child span { max-width:29vw; overflow:hidden; white-space:nowrap; text-overflow:ellipsis }
}
.fc .fc-list { padding:0 15px; min-height:42px; border-radius:32px; gap:6px }
@media (max-aspect-ratio: 10/11), (max-width:640px) and (min-height:521px) {
  .fc #fc-panel:not(.focused):has(.fc-write) { height:min(76dvh,570px) }
}
.fc .fc-write { display:flex; flex-direction:column; align-items:stretch; gap:12px }
.fc .fc-write input[type=text] { font:inherit; font-size:16px; color:var(--ink); width:100%; box-sizing:border-box; background:#f3eee3; border:1px solid var(--line); border-radius:12px; padding:14px 12px; margin:4px 0 6px }
.fc .fc-choice { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px }
.fc .fc-choice button { display:flex; justify-content:center; flex-direction:column; border-radius:12px; color:#465f56; gap:6px; min-height:64px; padding:5px 2px; background:#f1efe5; border:1px solid transparent; font-size:13px }
.fc .fc-choice svg { width:21px; height:21px }
.fc .fc-choice button[aria-pressed=true] { color:#176451; background:#daebdc; border-color:#76a48d; font-weight:650 }
.fc .fc-write .fc-confirm { border-radius:24px; padding:12px 16px; min-height:44px; background:#235e4e; color:#fff; justify-content:center; gap:8px; font-size:15px; font-weight:640 }
.fc .fc-confirm:disabled { opacity:.5; cursor:default }
.fc .fc-actions { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin:12px 0 }
.fc .fc-actions:empty { display:none }
.fc .fc-actions button { padding:7px 10px; border-radius:14px; gap:6px; background:#ece8dc; color:#3e574f; min-height:36px; font-size:13px }
.fc .fc-actions .fc-undo { color:#9d4728 }
.fc .fc-actions .fc-export { background:#d9e8db; color:#1c604e }
.fc .fc-scroll .fc-explain,.fc .fc-scroll .fc-private { font-size:13px; margin:0; line-height:1.55; color:#746c60 }
@media(max-width:640px), (max-height:690px) {
  .fc .fc-write { gap:9px }
  .fc .fc-write input[type=text] { padding:12px; margin-bottom:2px }
  .fc .fc-choice button { min-height:46px; flex-direction:row; gap:4px }
  .fc .fc-choice svg { width:17px; height:17px }
}
@media(max-height:570px) {
  .fc #fc-panel:has(.fc-write) .fc-head { min-height:48px; padding:4px 10px 0 }
  .fc #fc-panel:has(.fc-write) .fc-head .fc-kicker { visibility:hidden }
  .fc .fc-write .fc-confirm { position:absolute; left:16px; top:8px; min-height:38px; padding:6px 16px }
  .fc .fc-scroll:has(.fc-write) { padding:4px 16px 14px }
  .fc .fc-scroll:has(.fc-write) h2 { font-size:21px; margin-bottom:4px }
}
@media(max-width:430px) {
  .fc .fc-add { padding-inline:13px }
  .fc .fc-list { padding-inline:10px }
  .fc .fc-list svg { display:none }
}
@media(max-width:370px) {
  .fc .fc-add svg, .fc .fc-list span { display:none }
  .fc .fc-list svg { display:block }
  .fc .fc-list { padding-inline:7px }
}
@media(max-width:1110px) {
  .fc .fc-tools .fc-buttons button:not(.fc-immerse) span { display:none }
}
@media(max-width:495px) {
  .fc .fc-tools { gap:4px }
  .fc .fc-brand .fc-file span { display:none }
  .fc .fc-brand .fc-file { padding:0; width:32px; justify-content:center }
}
@media(max-width:379px) {
  .fc .fc-tools .fc-buttons button.fc-immerse span { display:none }
  .fc .fc-tools .fc-modes button { padding-inline:5px }
}
@media(prefers-reduced-motion:reduce) { .fc * { transition:none!important } }
`;
