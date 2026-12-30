// This is an illustration of the tested MCP exchange. No personal data or service calls.
const zh = document.documentElement.lang === 'zh-CN';
const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const language = new URLSearchParams();
if (['diver', 'cafe'].includes(params.get('world'))) language.set('world', params.get('world'));
language.set('lang', zh ? 'en' : 'zh');
byId('language').href = '?' + language + location.hash;

const steps = [
  ['planner', 'event_note', 'Record Saturday and the request to bring the camera.', '记下周六去海边拍照，还有带上爸爸的老相机这条要求。'],
  ['calendar', 'event_record_expression', 'Rain is forecast. Move the photo to Sunday and keep the camera.', '周六要下雨，改到周日。只改计划，带相机的要求保留。'],
  ['planner', 'VERSION_CONFLICT', 'The first assistant still has Saturday. Its outdated edit is rejected.', '第一个助手还拿着周六的旧版本。这次写入被拒绝。'],
];
const buttons = document.querySelectorAll('[data-step]');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const step = Number(button.dataset.step);
    for (const other of buttons) other.setAttribute('aria-pressed', String(button === other));
    const current = steps[step];
    byId('actor').textContent = current[0];
    byId('result').textContent = current[1];
    byId('explain').textContent = current[zh ? 3 : 2];
    byId('day').textContent = zh ? (step ? '周日去海边' : '周六去海边') : (step ? 'Sunday at the beach' : 'Saturday at the beach');
    document.querySelector('.record').toggleAttribute('data-ok', step < 2);
  });
}

const copy = byId('copy');
copy.addEventListener('click', async () => {
  const commands = byId('commands');
  try {
    await navigator.clipboard.writeText(commands.textContent);
    copy.textContent = zh ? '已复制' : 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(commands);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = zh ? '请手动复制' : 'Copy selection';
  }
  setTimeout(() => { copy.textContent = zh ? '复制命令' : 'Copy'; }, 2500);
});
