// 方寸查看器：资产在本机私人目录，不进仓库。
import { defineConfig } from 'vite';
import os from 'node:os';
import path from 'node:path';

const build = process.env.FANGCUN_BUILD || path.join(os.homedir(), '.protocol-chaos', 'fangcun', 'build');

export default defineConfig({
  publicDir: build,
  server: { host: '127.0.0.1', port: 5173, open: false },
  preview: { host: '127.0.0.1', port: 4173 },
  build: { target: 'es2022' },
});
