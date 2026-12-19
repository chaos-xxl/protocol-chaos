// 小窗只接走画布，文字、图注和搜索留在原页面。
export const lodgeStyle = `
html.harbor,html.harbor body { background:transparent!important; margin:0; overflow:hidden }
html.harbor body > :not(#raft),body.fc.away > :not(#fc-return){display:none!important}
html.pip,html.pip body { margin:0; overflow:hidden; background:#efe9e1 }
#raft { position:fixed; inset:0; display:block; overflow:hidden; color:#24483e;
  font:13px/1.3 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif; user-select:none; -webkit-user-select:none; touch-action:none }
#raft canvas { width:100%!important; height:calc(100% - 28px)!important; display:block; cursor:grab; touch-action:none }
#raft nav { position:absolute; left:50%; bottom:4px; transform:translateX(-50%); display:flex; align-items:center; padding:3px; gap:1px;
  white-space:nowrap; border:1px solid #76634420; border-radius:22px; background:#fff9eef5; box-shadow:0 1px 4px #1e282813; transition:opacity .22s }
#raft nav button { cursor:pointer; border:none; border-radius:20px; background:transparent; padding:6px 9px; color:inherit;
  font:550 12px/1.3 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif }
#raft nav button:focus-visible { outline:2px solid #ab4833 }
#raft nav button:hover { background:#e8e3d5 }
#raft nav button[data-job=open] { background:#265244; color:white }
#raft nav button[data-job=hide] { font-size:15px; padding:2px 8px }
#raft:not(:hover):not(:focus-within):not(.enter):not(.pop) nav { opacity:0; pointer-events:none }
#raft.gesture canvas { cursor:grabbing }
#raft.pop canvas { cursor:pointer }
.fc #fc-return { position:fixed; inset:0; z-index:40; display:grid; align-content:center; justify-items:center; text-align:center;
  gap:16px; background:#efe9e1 }
.fc #fc-return b { font:700 25px 'Songti SC',serif }
.fc #fc-return button { padding:10px 25px; background:#224e43; color:white }
.fc #fc-desk-menu { position:fixed; inset:auto max(14px,var(--gap)) auto auto; top:calc(54px + var(--gap)); padding:12px;
  width:min(300px,calc(100vw - 28px)); border-radius:20px; z-index:10; color:#24483e; background:#fffaf1fa;
  max-height:calc(100dvh - 92px); overflow:auto; box-shadow:0 8px 36px #31200b21 }
.fc #fc-desk-menu button { justify-content:flex-start; width:100%; border-radius:13px; padding:12px; font-size:14px; gap:10px }
.fc #fc-desk-menu button:first-child { background:#deebde; color:#194c3d }
.fc #fc-desk-menu button:hover { background:#eae5d7 }
.fc #fc-desk-menu p { text-align:left; color:#6c665b; font-size:13px; margin:9px 12px 4px; line-height:1.6 }
.fc .fc-tools button.fc-desk[aria-expanded=true] { color:#194c3d; background:#deebde }
@media(max-width:1130px) { .fc .fc-tools button.fc-desk span { display:none } }
@media(max-width:940px) { .fc:has(.fc-desk) .fc-tools .fc-buttons button:not(.fc-immerse) span { display:none } }
@media(max-width:400px) {
  .fc:has(.fc-desk) .fc-tools .fc-buttons button.fc-immerse span { display:none }
  .fc:has(.fc-desk) .fc-tools { gap:4px }
}
@media(min-width:380px) {
  html:not([lang=en]) .fc .fc-tools .fc-buttons button.fc-my-island span { display:inline }
}
@media(min-width:460px) { .fc .fc-tools .fc-buttons button.fc-my-island span { display:inline } }
@media(max-width:230px){ #raft nav button { font-size:11px; padding:5px 6px } }
@media(prefers-reduced-motion:reduce){ #raft nav { transition:none } }
`;
