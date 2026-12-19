#!/usr/bin/env node
// 不用 Gradle、外部仓库或网络。Android SDK、JDK 和项目已有的网页构建工具足够。
// 每次构建仅签一份本机试用包。签名在临时目录里产生，交付后不留密钥。
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { vector } from '../badge.mjs';
import { buildWorld } from '../../user/core/world.js';
import { firstWorld } from '../../user/core/first.js';
import { renderA } from '../../user/a/render.js';
import { encodePng } from '../../user/a/png.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
if (!sdk || !process.env.JAVA_HOME || !process.argv[2]) throw new Error('请设置 ANDROID_HOME 和 JAVA_HOME，并提供输出目录。');
const tools = path.resolve(sdk, 'build-tools', process.env.FC_BUILD_TOOLS || '36.1.0');
const platform = path.resolve(sdk, 'platforms/android-36/android.jar');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'harbor-droid-')), out = path.resolve(process.argv[2]);
const run = (file, args, env) => execFileSync(file, args, { cwd: work, stdio: 'inherit', env: env || process.env });
const android = name => path.join(tools, name);
const jdk = name => path.resolve(process.env.JAVA_HOME, 'bin', name);
const local = file => path.join(work, file);

try {
  for (const d of ['assets', 'classes', 'dex', 'java', 'res/drawable-nodpi']) fs.mkdirSync(local(d), { recursive: true });
  run(process.execPath, [path.join(here, '../build.mjs'), local('assets')]);
  fs.cpSync(path.join(here, 'res'), local('res'), { recursive: true });
  fs.writeFileSync(local('res/drawable/badge.xml'), vector());
  // 组件选择器只显示预置海湾，和本人在应用里选择的风景无关。
  const { scene, occluders } = buildWorld(firstWorld([]));
  const W = 480, H = 400, ids = new Int32Array(W * H);
  const { pixels } = renderA(scene, occluders, { W, H, S: 13.6, triangleIds: ids });
  for (let i = 0; i < ids.length; i++) if (ids[i] < 0 || scene.materials[scene.mat[ids[i]]].bg) pixels[i] = 0;
  fs.writeFileSync(local('res/drawable-nodpi/preview.png'), encodePng(pixels, W, H));
  run(android('aapt2'), ['compile', '--dir', 'res', '-o', 'resources.zip']);
  run(android('aapt2'), ['link', '-o', 'base.apk', '-I', platform, '--manifest', path.join(here, 'AndroidManifest.xml'),
    '--java', 'java', '-A', 'assets', 'resources.zip']);
  const src = fs.readdirSync(here).filter(name => name.endsWith('.java')).map(name => path.join(here, name));
  run(jdk('javac'), ['-encoding', 'UTF-8', '-source', '8', '-target', '8', '-Xlint:-options', '-bootclasspath',
    [android('core-lambda-stubs.jar'), platform].join(path.delimiter), '-d', 'classes', 'java/dev/fangcun/corner/R.java', ...src]);
  run(jdk('jar'), ['cf', 'classes.jar', '-C', 'classes', '.']);
  run(android('d8'), ['--min-api', '26', '--release', '--lib', platform, '--output', 'dex', 'classes.jar']);
  run(jdk('jar'), ['uf', 'base.apk', '-C', 'dex', 'classes.dex']);
  run(android('zipalign'), ['-f', '4', 'base.apk', 'aligned.apk']);
  const env = { ...process.env, FC_TEMP: randomBytes(24).toString('hex') };
  run(jdk('keytool'), ['-genkeypair', '-alias', 'local', '-storetype', 'PKCS12', '-keyalg', 'RSA', '-keysize', '2048',
    '-validity', '730', '-keystore', 'preview.p12', '-storepass:env', 'FC_TEMP', '-dname', 'CN=Fangcun Local Preview'], env);
  run(android('apksigner'), ['sign', '--ks', 'preview.p12', '--ks-pass', 'env:FC_TEMP', '--out', 'OpenWorld.apk', 'aligned.apk'], env);
  run(android('apksigner'), ['verify', '--verbose', 'OpenWorld.apk']);
  run(android('zipalign'), ['-c', '4', 'OpenWorld.apk']);
  fs.mkdirSync(out, { recursive: true });
  for (const name of ['LICENSE', 'NOTICE']) fs.copyFileSync(local('assets/' + name), path.join(out, name));
  fs.copyFileSync(local('OpenWorld.apk'), path.join(out, 'OpenWorld.apk'));
  console.log('Android 试用包', fs.statSync(local('OpenWorld.apk')).size, '字节。');
} finally { fs.rmSync(work, { recursive: true, force: true }); }
