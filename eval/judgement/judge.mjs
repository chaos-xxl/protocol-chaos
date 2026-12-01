// Blind judging of draft 0.3: a model that has not seen the expected answers reads
// PROTOCOL.md and answers one closed question per case. The answers are scored against
// cases.json, and every disagreement is published.
//
//   node eval/judgement/judge.mjs prompt --out /tmp/judge-prompt.txt
//   node eval/judgement/judge.mjs run --model deepseek-v4-pro --out answers.json
//   node eval/judgement/judge.mjs score answers.json
//   node eval/judgement/judge.mjs compare a.json b.json
//
// `run` needs the model in eval/models.local.json and its key in the environment.
// `prompt` writes the exact text to give any model, or a person, by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createProvider } from '../lib/provider.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const CASES = JSON.parse(readFileSync(join(HERE, 'cases.json'), 'utf8'));
const SPEC = readFileSync(join(ROOT, 'PROTOCOL.md'), 'utf8');

const SYSTEM = `You are answering questions about a specification. Answer only from the text you are given.
Do not use prior knowledge of other systems, and do not assume that a real implementation behaves as you would like.
Where the specification is silent or ambiguous, say so with the choice "unspecified" and explain in "why".`;

function questionText() {
  const lines = [
    'Below is a specification, then questions about it.',
    'For each question choose exactly one option from the list and say why in one or two sentences.',
    'Answer with one JSON array and nothing else:',
    '[{"id": "A1", "choice": "<one option, copied exactly>", "why": "<one or two sentences>"}]',
    '',
    'Specification:',
    '',
    SPEC,
    '',
    'Questions:',
    '',
  ];
  for (const testCase of CASES.cases) {
    const choices = CASES.sets[testCase.set];
    lines.push(`${testCase.id}. ${testCase.question}`);
    lines.push(`   Options: ${choices.map((choice) => `"${choice}"`).join(' | ')}`);
    lines.push('');
  }
  return lines.join('\n');
}

const MESSAGES = [{ role: 'system', content: SYSTEM }, { role: 'user', content: questionText() }];

function parseAnswers(text) {
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  if (start < 0 || end <= start) throw new Error('the answer holds no JSON array');
  const parsed = JSON.parse(text.slice(start, end + 1));
  if (!Array.isArray(parsed)) throw new Error('the answer is not a JSON array');
  return parsed.map((entry) => ({
    id: String(entry?.id ?? ''),
    choice: String(entry?.choice ?? ''),
    why: String(entry?.why ?? ''),
  }));
}

/** Scores one answer set; a case whose choice is not among its options counts as invalid. */
export function score(answers) {
  const byId = new Map(answers.map((answer) => [answer.id, answer]));
  const rows = CASES.cases.map((testCase) => {
    const given = byId.get(testCase.id);
    const options = CASES.sets[testCase.set];
    const valid = given !== undefined && options.includes(given.choice);
    return {
      id: testCase.id,
      set: testCase.set,
      question: testCase.question,
      options,
      expected: testCase.answer,
      note: testCase.note,
      given: given?.choice ?? '(no answer)',
      why: given?.why ?? '',
      agree: valid && given.choice === testCase.answer,
      valid,
    };
  });
  const agree = rows.filter((row) => row.agree).length;
  return { rows, agree, total: rows.length, invalid: rows.filter((row) => !row.valid).length };
}

function printScore(name, result) {
  const lines = [`${name}: ${result.agree}/${result.total} agree with the expected answer`];
  if (result.invalid) lines.push(`  ${result.invalid} answer(s) chose nothing that was offered`);
  const disagreements = result.rows.filter((row) => !row.agree);
  for (const row of disagreements) {
    lines.push('');
    lines.push(`  ${row.id}  expected: ${row.expected}`);
    lines.push(`       given:    ${row.given}`);
    if (row.why) lines.push(`       why:      ${row.why}`);
  }
  return lines.join('\n');
}

const args = process.argv.slice(2);
const command = args[0];
const option = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};
const write = (path, text) => {
  if (path) writeFileSync(path, text.endsWith('\n') ? text : `${text}\n`);
  else process.stdout.write(`${text}\n`);
};

if (command === 'prompt') {
  write(option('--out'), MESSAGES[1].content);
} else if (command === 'run') {
  const wanted = option('--model');
  if (!wanted) {
    console.error('run needs --model <id>, one from eval/models.local.json');
    process.exit(2);
  }
  const config = JSON.parse(readFileSync(join(ROOT, 'eval', 'models.local.json'), 'utf8'));
  const model = config.models.find((entry) => entry.id === wanted);
  if (!model) {
    console.error(`no model "${wanted}" in eval/models.local.json. It lists: ${config.models.map((entry) => entry.id).join(', ')}`);
    process.exit(2);
  }
  const provider = createProvider(model);
  const answer = await provider.complete(MESSAGES, []);
  const answers = parseAnswers(answer.message.content ?? '');
  write(option('--out'), JSON.stringify({ model: wanted, at: new Date().toISOString(), answers }, null, 2));
  if (!option('--out')) process.stderr.write(`${answers.length} answers\n`);
} else if (command === 'score') {
  const file = args[1];
  if (!file) {
    console.error('score needs the answers file');
    process.exit(2);
  }
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const result = score(Array.isArray(data) ? data : data.answers);
  const name = Array.isArray(data) ? file : (data.model ?? file);
  write(option('--out'), printScore(name, result));
  process.exitCode = result.agree === result.total ? 0 : 1;
} else if (command === 'compare') {
  const files = args.slice(1).filter((arg) => !arg.startsWith('--'));
  const loaded = files.map((file) => {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    return { name: Array.isArray(data) ? file : (data.model ?? file), answers: Array.isArray(data) ? data : data.answers };
  });
  const scored = loaded.map(({ name, answers }) => ({ name, ...score(answers) }));
  for (const entry of scored) process.stdout.write(`${printScore(entry.name, entry)}\n\n`);
  if (scored.length === 2) {
    const [a, b] = scored;
    const disagreements = a.rows.filter((row, index) => row.given !== b.rows[index].given);
    process.stdout.write(`The two judges disagree on ${disagreements.length} of ${a.total} cases:\n`);
    for (const row of disagreements) {
      const other = b.rows.find((candidate) => candidate.id === row.id);
      process.stdout.write(`  ${row.id}: ${row.given}  vs  ${other.given}\n`);
    }
  }
} else {
  process.stderr.write('Usage: judge.mjs prompt [--out FILE] | run --model ID [--out FILE] | score FILE | compare A B\n');
  process.exit(2);
}
