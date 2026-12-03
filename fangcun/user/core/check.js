// 用户的模型写的物件文件，读进来之前先查一遍：只许画积木，不许碰文件、网络、时间和随机数。
// 这是一道粗筛，不是沙箱：物件文件只来自用户自己的助手，不从网上下载别人写的。
const FORBIDDEN = [
  [/\bimport\b/, 'import（物件只能用传进来的 b）'],
  [/\brequire\s*\(/, 'require'],
  [/\bprocess\b/, 'process'],
  [/\bglobalThis\b|\b(?:window|document|self|navigator|location)\s*[.[]/, '全局对象'],
  [/\bfetch\b|\bXMLHttpRequest\b|\bWebSocket\b|\bWorker\b/, '网络'],
  [/\beval\b|\bFunction\s*\(/, 'eval / Function'],
  [/\bMath\.random\b/, 'Math.random（用传进来的 rand，世界才每次一样）'],
  [/\bDate\b|\bperformance\b|\bsetTimeout\b|\bsetInterval\b/, '时间'],
  [/\bb\.(custom|mats|matIds|P|N|M|O|stack)\b/, '积木的内部字段'],
];

export function checkItemSource(src) {
  const problems = [];
  if (src.length > 40000) problems.push(`文件太大（${src.length} 字符，上限 40000）`);
  if (!/export\s+default\s+function/.test(src)) problems.push('没有 export default function build(b, { rand })');
  if (!/export\s+const\s+meta\s*=/.test(src)) problems.push('没有 export const meta = { footprint: [宽, 深] }');
  const code = src.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g, "''");
  for (const [re, why] of FORBIDDEN) if (re.test(code)) problems.push(`不允许：${why}`);
  return problems;
}
