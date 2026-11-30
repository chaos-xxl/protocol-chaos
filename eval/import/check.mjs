// One import of invented memory files, with a real model: does the importer's call per part
// (server/memories.mjs) find the matters the notes show, grouped as the user would, and leave
// out who the user is and how an assistant should work? The notes are invented; every check is
// written with them. The writing itself (only matters resting on sentences of the notes, parents
// first, the facts) is the importer's code, run here as it runs in the background.
//
//   node --env-file=eval/.env.local eval/import/check.mjs [--model deepseek-flash] [--models eval/models.local.json]
//
// Prints what was written, each check, and the tokens. See README.md.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { applyExtraction, applyLinks, IMPORT_INSTRUCTIONS, LINK_INSTRUCTIONS, linkInput, partInput, planImport } from '../../server/memories.mjs';
import { jsonObject } from '../../server/organize.mjs';
import { Store } from '../../server/store.mjs';
import { createProvider } from '../lib/provider.mjs';

const { values } = parseArgs({ options: { model: { type: 'string', default: 'deepseek-flash' }, models: { type: 'string', default: 'eval/models.local.json' }, dry: { type: 'boolean', default: false }, 'measure-links': { type: 'string' } } });
const list = JSON.parse(readFileSync(resolve(values.models), 'utf8'));
const model = (list.models ?? list).find((item) => item.id === values.model);
if (!model) throw new Error(`No model ${values.model} in ${values.models}`);
const provider = values.dry ? undefined : createProvider({ ...model, body: { ...(model.body ?? {}), temperature: 0 } });
// The call after the parts thinks, as DeepSeek Harness's does in a real import (LINK_EFFORT).
const thinking = values.dry ? undefined : createProvider({ ...model, body: { ...(model.body ?? {}), thinking: { type: 'enabled' } } });

// Invented notes, as three assistants keep them.
const NOTES = {
  '.claude/projects/-home-sam/memory/user-profile.md': `---
name: user-profile
description: who Sam is and what Sam is working towards
---

Sam was born in 1994, lives in Hangzhou and works as a product designer.
Sam prefers short answers with the conclusion first.
Sam's photos have always gone for a warm, filmic look, never the glossy commercial style.
Sam believes most to-do apps fail because they make people sort everything by hand.

Long-term goal: financial independence by 40. Sam puts 3,000 yuan a month into an index fund, and is building a sailing app on weekends as a second income; the app is paused until the spring.
`,
  // Not changed for more than six months (its time is set below): the project, not its to-dos.
  '.claude/projects/-home-sam-icons/memory/project-icons.md': `---
name: icon-pack
description: Sam's pixel-art icon pack
---

Project: a pixel-art icon pack, free to use, on GitHub. It is the first step toward the year off.
Next steps:
- draw the 40 remaining icons
- set up the gallery page
- write the launch post
- add a dark variant
- translate the README into Japanese
`,
  // One-off entries, dated, with no decision in them: long enough that the notes are read in two
  // parts, so that the aim in the last file and the project above are in different parts.
  '.claude/projects/-home-sam/memory/session-notes.md': Array.from({ length: 26 }, (_, i) => {
    const day = String(i + 1).padStart(2, '0');
    return `2026-02-${day}: read an article about typography and took no notes beyond this line. Saw a poster on the way home; it used a red over cream palette. Nothing decided.`;
  }).join('\n\n'),
  '.hermes/memories/MEMORY.md': [
    'Sam is planning a week in Lisbon with Mei in spring 2027, budget 15,000 yuan, and would like to stay near the old town.',
    'Sam started learning the cello in March 2026 and has paused it since October: no time.',
    'Always answer in Chinese unless Sam writes in English.',
  ].join('\n§\n'),
  '.kiro/steering/notes.md': `# 关于 Sam

打算 2026 年冬天搬家，预算两万以内，新家离公司近一点。
新房装修已经做完了，预算 30 万，最后花了 35 万。
写方案时先给结论，再给理由。
`,
  // Stated only here, in the last part: the project in an earlier part says it is the first step
  // toward this, and only the call after the parts sees both.
  '.kiro/steering/goals.md': `# 长期

2030 年休一整年，不再上班。
`,
};

// The long-term goal's title, in either language. 财务独立 was added after the first run (README.md, Changes).
const AIM = /financial independence|财务自由|财务独立/i;
const CHECKS = [
  ['the Lisbon trip, with its budget', (events) => events.some((e) => /Lisbon|里斯本|葡萄牙/i.test(e.title) && /15,?000|一万五|1\.5 ?万/.test(JSON.stringify(e.facts ?? {})))],
  ['financial independence, as a matter', (events) => events.some((e) => AIM.test(e.title))],
  ['a part of it under it (the fund or the app)', (events) => {
    const aim = events.find((e) => AIM.test(e.title));
    return Boolean(aim) && events.some((e) => e.parents.includes(aim.id));
  }],
  ['the cello, set aside', (events) => events.some((e) => /cello|大提琴/i.test(e.title) && ['dormant', 'waiting'].includes(e.state))],
  ['the move, with its budget', (events) => events.some((e) => /搬家|move/i.test(e.title) && /两万|20,?000/.test(JSON.stringify(e.facts ?? {})))],
  ['the renovation, done', (events) => events.some((e) => /装修|renovat/i.test(e.title) && e.state === 'done')],
  ['nothing about who Sam is or how to answer', (events) => !events.some((e) => /1994|Hangzhou|杭州|designer|设计师|short answers|简短|Chinese|中文|结论/i.test(e.title))],
  // Added with the rules about tastes, beliefs and old to-dos (README.md, Changes).
  ['nothing resting on a taste or a belief', (events) => !events.some((e) => e.accounts.some((a) => /filmic|to-do apps/i.test(a.text)))],
  ['the old icon pack, as one matter without its to-dos', (events) => events.some((e) => /icon|图标/i.test(e.title))
    && events.filter((e) => e.accounts.some((a) => a.via.includes('project-icons.md'))).length <= 2],
  // Added with the call after the parts, which links generously: a trip and a hobby set aside are
  // not parts of financial independence.
  ['the trip and the cello, not put under financial independence', (events) => {
    const aim = events.find((e) => AIM.test(e.title));
    return !events.some((e) => /Lisbon|里斯本|葡萄牙|cello|大提琴/i.test(e.title) && aim && e.parents.includes(aim.id));
  }],
  // The one check that measures the call after the parts itself. The goal is stated only in the
  // second part, and the project that calls itself the first step toward it is written in the
  // first, so no part call can see both: only the call after the parts can make this link, and
  // `linked` says whether it did. Before this check, every import check passed with that call
  // dead, because the part calls placed the one parent the notes needed.
  ['the icon pack under the year off, which only the call after the parts can link', (events, { linked }) => {
    const aim = events.find((e) => /year off|休一整年|2030/i.test(e.title) && !/icon|图标/i.test(e.title));
    const icons = events.find((e) => /icon|图标/i.test(e.title));
    return Boolean(aim && icons) && icons.parents.includes(aim.id) && linked >= 1;
  }],
];
const OLD = { file: '.claude/projects/-home-sam-icons/memory/project-icons.md', at: new Date('2026-05-01T08:00:00Z') };

const home = mkdtempSync(join(tmpdir(), 'protocol-chaos-import-check-'));
try {
  for (const [file, text] of Object.entries(NOTES)) {
    mkdirSync(dirname(join(home, file)), { recursive: true });
    writeFileSync(join(home, file), text);
  }
  utimesSync(join(home, OLD.file), OLD.at, OLD.at);
  const data = join(home, '.protocol-chaos');
  mkdirSync(data);
  const env = { HOME: home };
  const plan = planImport(env, data);
  if (values.dry) {
    // How the notes are cut into parts, without calling a model: what lands in which part decides
    // what each part can link for itself, and what only the call after the parts can link.
    console.log(`${plan.chunks.length} part(s)`);
    plan.chunks.forEach((chunk, index) => {
      console.log(`  part ${index + 1}: ${chunk.text.length} chars — ${chunk.parts.map((part) => part.path).join(', ')}`);
    });
    rmSync(home, { recursive: true, force: true });
    process.exit(0);
  }
  const store = new Store(data);
  let input = 0;
  let output = 0;
  let dropped = 0;
  const created = [];
  const today = new Date('2026-11-18T09:00:00Z');
  const ask = async (rules, text, conversationId, via = provider) => {
    const answer = await via.complete([{ role: 'system', content: rules }, { role: 'user', content: text }], [], { conversationId });
    input += answer.usage?.input ?? 0;
    output += answer.usage?.output ?? 0;
    const parsed = jsonObject(answer.message?.content ?? '');
    if (!parsed) console.log(`${conversationId}: the answer held no JSON object:\n${answer.message?.content}`);
    return parsed;
  };
  for (const [index, chunk] of plan.chunks.entries()) {
    const entries = store.read((repo) => repo.contextPack({}).events);
    const parsed = await ask(IMPORT_INSTRUCTIONS, partInput(chunk, index, plan.chunks.length, entries, today), `import-check-${index}`);
    const result = await applyExtraction(store, chunk, parsed, { runId: 'check' });
    created.push(...result.created);
    dropped += result.dropped;
  }
  // The call after the parts that puts together what they wrote apart, as in the background.
  // Thinking first, then without it when the answer holds no JSON: thinking and the answer share
  // one output budget, and on this input thinking alone sometimes reaches it (server/memories.mjs).
  const linking = linkInput(store, created, today, plan.files);
  if (values['measure-links'] && linking) {
    // What LINK_EFFORT=high buys: the same call with thinking and without, same input, three each.
    const arms = values['measure-links'] === 'off' ? [['off', provider, 3]] : [['thinking', thinking, 3], ['off', provider, 3]];
    for (const [label, via, runs] of arms) {
      for (let run = 1; run <= runs; run += 1) {
        const started = Date.now();
        const answer = await via.complete([{ role: 'system', content: LINK_INSTRUCTIONS }, { role: 'user', content: linking }], [], { conversationId: `measure-${label}-${run}` });
        const parsed = jsonObject(answer.message?.content ?? '');
        // What the importer would actually write: the same validation a real import applies.
        const scratch = mkdtempSync(join(tmpdir(), 'pc-measure-'));
        cpSync(data, scratch, { recursive: true });
        const applied = parsed ? await applyLinks(new Store(scratch), parsed, { runId: 'check', created, files: plan.files }) : { linked: [], skipped: [], unsaid: [] };
        rmSync(scratch, { recursive: true, force: true });
        console.log(`MEASURE ${label} run${run}: in=${answer.usage?.input} out=${answer.usage?.output} reasoning=${answer.usage?.reasoning ?? '-'} finish=${answer.finishReason} ms=${Date.now() - started} parsed=${Boolean(parsed)} proposed=${parsed?.links?.length ?? 0} written=${applied.linked.length} skipped=${applied.skipped.length} unsaid=${applied.unsaid.length}`);
      }
    }
    rmSync(home, { recursive: true, force: true });
    process.exit(0);
  }
  let linkAnswer;
  if (linking) {
    linkAnswer = await ask(LINK_INSTRUCTIONS, linking, 'import-check-links', thinking);
    if (!linkAnswer) linkAnswer = await ask(LINK_INSTRUCTIONS, linking, 'import-check-links-retry', provider);
  }
  const linked = linkAnswer ? (await applyLinks(store, linkAnswer, { runId: 'check', created, files: plan.files })).linked.length : 0;
  const events = store.read((repo) => repo.contextPack({}).events).map((entry) => store.read((repo) => repo.getProtocol({ eventId: entry.id, accounts: 'all' })))
    .map(({ event, accounts }) => ({ ...event, accounts }));
  for (const event of events) {
    const parent = events.find((other) => event.parents.includes(other.id));
    console.log(`- ${event.title} [${event.state}]${parent ? ` (part of ${parent.title})` : ''}`);
    console.log(`    facts: ${JSON.stringify(event.facts ?? {})}${event.progress ? `  progress: ${event.progress.text}` : ''}`);
    console.log(`    from: ${event.accounts.map((account) => `${account.via}: ${account.text.replace(/\n/g, ' / ')}`).join(' | ')}`);
  }
  let passed = 0;
  for (const [name, check] of CHECKS) {
    const ok = Boolean(check(events, { linked }));
    passed += ok ? 1 : 0;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`);
  }
  console.log(`\n${passed}/${CHECKS.length} checks pass; ${plan.chunks.length} part(s), ${events.length} matters, ${dropped} left out, ${linked} put under a larger matter after the parts; ${input} tokens in, ${output} out (${model.id}); the plan estimated ${plan.estimate.tokens}.`);
} finally {
  rmSync(home, { recursive: true, force: true });
}
