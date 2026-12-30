// A real MCP exchange with a temporary repository and two fictional assistants.
// Run from the checkout after npm ci. No model, assistant settings or personal data.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { Grants } from '../server/grants.mjs';

const option = process.argv.slice(2);
if (option.length > 1 || (option.length && option[0] !== '--openworld')) {
  throw new Error('Usage: node examples/reschedule.mjs [--openworld]');
}
const first = '周六去海边给爸妈拍张合影，记得带上爸爸的老相机。';
const change = '周六要下雨，改到周日。';
const title = '给爸妈拍一张海边合影';
const constraint = '带上爸爸的老相机';
const home = mkdtempSync(join(tmpdir(), 'protocol-chaos-demo-'));
const data = join(home, 'demo');
const server = fileURLToPath(new URL('../server/index.mjs', import.meta.url));

async function session(id, work) {
  const client = new Client({ name: id, version: '1' });
  const actor = { kind: 'agent', id };
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [server, '--data', data, '--client', id, '--tools', 'writer'],
    env: { HOME: home, PROTOCOL_CHAOS_DATA: data },
  });
  try {
    await client.connect(transport);
    const call = async (name, args = {}) => {
      const result = await client.callTool({ name, arguments: args });
      const body = JSON.parse(result.content[0].text);
      if (result.isError) throw Object.assign(new Error(body.message), { code: body.code });
      return body;
    };
    return await work({ call, actor });
  } finally {
    await client.close();
  }
}

async function replay() {
  const grants = new Grants(data);
  for (const id of ['planner', 'calendar']) grants.addImplicit(id, ['read', 'write']);
  return session('planner', async ({ call, actor }) => {
    assert.equal((await call('context_pack')).events.length, 0);
    const note = await call('event_note', { title, actor, accountSource: 'user', text: first });
    const { eventId } = note;
    const before = await call('event_record_expression', {
      actor, eventId, accountId: note.accountId, text: first, expectedVersion: note.version,
      set: { facts: { plan: '周六去海边', constraint } },
    });

    // The other client reads the same Event and changes only the plan.
    const revised = await session('calendar', async ({ call, actor }) => {
      const { event } = await call('event_get_protocol', { eventId });
      assert.equal(event.facts.plan, '周六去海边');
      assert.equal(event.version, before.version);
      return call('event_record_expression', {
        actor, eventId, accountSource: 'user', text: change, expectedVersion: event.version,
        set: { facts: { plan: '周日去海边' } },
      });
    });

    // The first client still holds its old version. The rejected write adds no words.
    await assert.rejects(call('event_record_expression', {
      actor, eventId, accountSource: 'user', text: first, expectedVersion: before.version,
      set: { facts: { plan: '周六去海边' } },
    }), { code: 'VERSION_CONFLICT' });

    // A new conversation starts from the directory and reads the surviving evidence.
    return session('calendar', async ({ call }) => {
      const directory = await call('context_pack');
      assert.deepEqual(directory.events.map(e => e.id), [eventId]);
      const { event, accounts } = await call('event_get_protocol', { eventId, accounts: 'all' });
      assert.equal(event.version, revised.version);
      assert.equal(event.title, title);
      assert.equal(event.facts.plan, '周日去海边');
      assert.equal(event.facts.constraint, constraint);
      assert.deepEqual(accounts.map(a => a.text), [first, change]);
      return event;
    });
  });
}

try {
  const event = await replay();
  if (option[0] === '--openworld') {
    // Only these four fields are approved for this fictional photo. Never dump a repository.
    const note = {
      id: 'photo-1', title: event.title, item: 'camera',
      caption: event.facts.plan + '，' + event.facts.constraint + '。',
    };
    console.log(JSON.stringify({ notes: [note] }, null, 2));
  } else {
    console.log('1  Planner   Saturday at the beach. Bring Dad’s old camera.');
    console.log('2  Calendar  Move the photo to Sunday. Change only the plan.');
    console.log('3  Planner   VERSION_CONFLICT on the stale Saturday write.');
    console.log('4  Reopen    Sunday, same camera, both original messages preserved.');
    console.log('             ' + event.facts.plan + '，' + event.facts.constraint + '。');
  }
} finally {
  rmSync(home, { recursive: true, force: true });
}
