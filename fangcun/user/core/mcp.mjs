// 一个只读工具，标准输入输出每行一个 JSON-RPC 消息。不监听端口，不连接任何助手。
import { once } from 'node:events';
import { setImmediate as turn } from 'node:timers/promises';
import { viewTool } from './viewTool.mjs';

const modern = '2026-07-28';
const legacy = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const versions = [modern, ...legacy];
const namespace = 'io.modelcontextprotocol/';
const serverInfo = { name: 'fangcun-preview', version: '1.0.0' };
const capabilities = { tools: {} };
const object = x => !!x && typeof x === 'object' && !Array.isArray(x);
const maxLine = 65536;

export async function serve(args, input = process.stdin, output = process.stdout) {
  const { tool, call } = viewTool(args);
  const jobs = new Map();
  let state = 'start';
  const send = (id, payload) => output.write(JSON.stringify({ jsonrpc: '2.0', id, ...payload }) + '\n');
  const error = (id, code, message, data) => send(id, { error: { code, message, data } });

  function message(line) {
    if (line === null) return error(null, -32600, '请求过长。');
    let q;
    try { q = JSON.parse(line); } catch { return error(null, -32700, '无法读取 JSON。'); }
    if (!object(q) || q.jsonrpc !== '2.0' || typeof q.method !== 'string')
      return error(null, -32600, '无效的请求。');
    const { id, method, params = {} } = q;
    if (id === undefined) {
      if (method === 'notifications/initialized' && state === 'asked') state = 'ready';
      if (method === 'notifications/cancelled') {
        const job = jobs.get(params?.requestId);
        if (job) job.cancelled = true;
      }
      return;
    }
    if ((!Number.isSafeInteger(id) && typeof id !== 'string') || jobs.has(id))
      return error(null, -32600, '无效或重复的编号。');
    const invalid = () => error(id, -32602, '请检查请求参数。');
    if (!object(params)) return invalid();

    // 旧客户端先握手。新版每次声明能力，不能依赖先前的连接状态。
    const requested = params._meta?.[namespace + 'protocolVersion'];
    if (method === 'initialize' && requested === undefined) {
      if (typeof params.protocolVersion !== 'string' || !object(params.capabilities) || !object(params.clientInfo)) return invalid();
      state = 'asked';
      const protocolVersion = legacy.includes(params.protocolVersion) ? params.protocolVersion : legacy[0];
      return send(id, { result: { protocolVersion, capabilities, serverInfo } });
    }
    const current = requested !== undefined;
    if (current) {
      if (typeof requested !== 'string' || !object(params._meta[namespace + 'clientCapabilities'])) return invalid();
      if (requested !== modern) return error(id, -32022, 'Unsupported protocol version', { supported: versions, requested });
    } else if (method !== 'ping' && state !== 'ready') return invalid();
    const reply = result => send(id, { result: current ? {
      resultType: 'complete', _meta: { [namespace + 'serverInfo']: serverInfo }, ...result,
    } : result });
    if (method === 'ping') return reply({});
    if (method === 'server/discover' && current) return reply({ supportedVersions: versions, capabilities });
    if (method === 'tools/list') return params.cursor === undefined ? reply({ tools: [tool] }) : invalid();
    if (method !== 'tools/call') return error(id, -32601, '没有这个方法。');
    const options = params.arguments === undefined ? {} : params.arguments;
    if (params.name !== tool.name || !object(options)) return invalid();
    if (jobs.size >= 8) return error(id, -32603, '请等已有的小图画完再试。');
    const job = {};
    jobs.set(id, job);
    job.done = (async () => {
      try {
        await turn();
        if (job.cancelled) return;
        const result = await call(options);
        await turn();
        if (!job.cancelled) reply(result);
      } catch {
        if (!job.cancelled) error(id, -32603, '没有画出小图。请核对方寸安装包和选定的小岛。');
      } finally { jobs.delete(id); }
    })();
  }

  // 任意分包，越界的行只拒绝一次。下一行仍可继续调用。
  let held = '';
  input.setEncoding('utf8');
  for await (const chunk of input) {
    let start = 0;
    while (start < chunk.length) {
      const end = chunk.indexOf('\n', start);
      const part = chunk.slice(start, end < 0 ? chunk.length : end);
      held = held === null || held.length + part.length > maxLine ? null : held + part;
      if (end < 0) break;
      message(held); held = '';
      start = end + 1;
      if (output.writableNeedDrain) await once(output, 'drain');
    }
  }
  if (held !== '') message(held);
  await Promise.all(Array.from(jobs.values(), job => job.done));
  if (output.writableNeedDrain) await once(output, 'drain');
}
