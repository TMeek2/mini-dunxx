import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { request } from 'node:http';
import { connect } from 'node:net';
import { startDemo } from '../mcp/demo-server.mjs';
import { SETTING_LIMITS } from '../mcp/mcp.mjs';

const servers = [];
after(() => Promise.all(servers.map(s => s.close())));
const wait = ms => new Promise(r => setTimeout(r, ms));

async function demo(opts) {
  const s = await startDemo({ port: 0, token: 'secret-token-123', ...opts });
  servers.push(s);
  let id = 0;
  const post = (body, headers = {}) => fetch(s.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer secret-token-123', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const rpc = async (method, params) => (await (await post({ jsonrpc: '2.0', id: ++id, method, params })).json());
  const call = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;
  return { ...s, post, rpc, call };
}

test('initialize answers with a supported protocol version', async () => {
  const d = await demo({ level: 'read' });
  const r = await d.rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } });
  assert.equal(r.result.protocolVersion, '2025-06-18');
  assert.equal(r.result.serverInfo.name, 'mini-dunxx');
  const old = await d.rpc('initialize', { protocolVersion: '1999-01-01' });
  assert.equal(old.result.protocolVersion, '2025-11-25');
  const note = await d.post({ jsonrpc: '2.0', method: 'notifications/initialized' });
  assert.equal(note.status, 202);
});

test('each access level lists only its own tools', async () => {
  const names = async level => (await (await demo({ level })).rpc('tools/list')).result.tools.map(t => t.name);
  const read = await names('read'), settings = await names('settings'), full = await names('full');
  assert.deepEqual(read, ['get_status', 'get_settings', 'get_scores', 'get_stats', 'get_recent_events', 'get_system']);
  assert.ok(settings.includes('update_settings') && !settings.includes('jog_hoop'));
  assert.ok(full.includes('jog_hoop') && full.includes('pulse_output'));
  assert.ok(read.every(n => settings.includes(n)) && settings.every(n => full.includes(n)));
});

test('a tool above the access level is refused', async () => {
  const d = await demo({ level: 'read' });
  const r = await d.call('update_settings', { gameLen: 45 });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /needs the "settings" access level/);
  await wait(150);
  assert.equal((await d.call('get_settings', {})).structuredContent.settings.gameLen, 30);
});

test('the token is required unless access is open', async () => {
  const d = await demo({ level: 'read' });
  const body = { jsonrpc: '2.0', id: 1, method: 'tools/list' };
  assert.equal((await d.post(body, { Authorization: '' })).status, 401);
  assert.equal((await d.post(body, { Authorization: 'Bearer wrong-token-1234' })).status, 401);
  assert.equal((await d.post(body)).status, 200);
  const open = await demo({ level: 'read', auth: 'open' });
  assert.equal((await open.post(body, { Authorization: '' })).status, 200);
});

test('access off refuses everything', async () => {
  const d = await demo({ level: 'off' });
  assert.equal((await d.post({ jsonrpc: '2.0', id: 1, method: 'tools/list' })).status, 403);
});

test('requests from a web page on another site are refused', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  const body = { jsonrpc: '2.0', id: 1, method: 'tools/list' };
  assert.equal((await d.post(body, { Origin: 'http://evil.example' })).status, 403);
  assert.equal((await d.post(body, { Origin: new URL(d.url).origin })).status, 200);
  assert.equal((await fetch(d.url)).status, 405);
});

test('a site that rebinds its own name to the cabinet is refused, even when the token is off', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  const { port } = new URL(d.url);
  const send = host => new Promise((resolve, reject) => {
    const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const req = request({ host: '127.0.0.1', port, path: '/mcp', method: 'POST', headers: { Host: host, Origin: `http://${host}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, res => { res.resume(); resolve(res.statusCode); });
    req.on('error', reject);
    req.end(body);
  });
  assert.equal(await send(`evil.example:${port}`), 403);
  for (const host of [`127.0.0.1:${port}`, `localhost:${port}`, `dunxx.local:${port}`, `192.168.1.77`]) assert.equal(await send(host), 200, host);
});

test('update_settings checks values and saves the change', async () => {
  const d = await demo({ level: 'settings' });
  await wait(150);
  for (const [args, msg] of [
    [{ gameLen: 500 }, /15 to 90/], [{ gameLen: 30.5 }, /whole number/], [{ bogus: 1 }, /unknown argument/],
    [{}, /at least one/], [{ curve: [1, 2, 3] }, /list of 5/], [{ minTix: 9, maxTix: 5 }, /can't be above/],
    [{ gameLen: 47 }, /multiple of 5/], [JSON.parse('{"constructor":1}'), /unknown argument/], [JSON.parse('{"__proto__":{"gameLen":9}}'), /unknown argument/], [{ toString: 'x' }, /unknown argument/],
  ]) {
    const r = await d.call('update_settings', args);
    assert.equal(r.isError, true, JSON.stringify(args));
    assert.match(r.content[0].text, msg);
  }
  const r = await d.call('update_settings', { gameLen: 45, freePlay: true });
  assert.ok(!r.isError);
  await wait(150);
  const s = (await d.call('get_settings', {})).structuredContent.settings;
  assert.equal(s.gameLen, 45);
  assert.equal(s.freePlay, true);
  assert.equal(s.ptsPerBasket, 2, 'other settings kept');
  const events = (await d.call('get_recent_events', { limit: 50 })).structuredContent.events.map(e => e.text);
  assert.ok(events.includes('Agent changed gameLen, freePlay'));
});

test('hardware tools need test mode, then move the hoop and stop it', async () => {
  const d = await demo({ level: 'full' });
  await wait(150);
  const refused = await d.call('jog_hoop', { speed: 60, ms: 200 });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /not in test mode/);
  assert.equal((await d.call('jog_hoop', { speed: 60, ms: 3000 })).isError, true, 'over 2 s is refused');
  await d.call('set_test_mode', { on: true });
  await wait(250);
  assert.equal((await d.call('get_status', {})).structuredContent.mode, 'test');
  const before = (await d.call('get_status', {})).structuredContent.hoop.position;
  const r = await d.call('jog_hoop', { speed: -80, ms: 300 });
  assert.ok(!r.isError);
  await wait(150);
  const stopped = (await d.call('get_status', {})).structuredContent.hoop.position;
  assert.notEqual(stopped, before, 'hoop did not move');
  await wait(400);
  assert.equal((await d.call('get_status', {})).structuredContent.hoop.position, stopped, 'hoop kept moving after the jog ended');
});

test('setting limits match the control page', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const script = html.slice(html.indexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
  const top = script.slice(0, script.indexOf('const INPUTS'));
  const ctx = { matchMedia: () => ({ matches: false }) };
  vm.createContext(ctx);
  vm.runInContext(`${top}\nglobalThis.RULES_ = RULES;`, ctx);
  for (const r of ctx.RULES_.filter(r => r.type !== 'toggle')) assert.deepEqual(SETTING_LIMITS[r.k], [r.min, r.max, r.step || 1], r.k);
});

test('changes wait for the machine, so back-to-back and parallel saves both stick', async () => {
  const d = await demo({ level: 'full' });
  await d.call('update_settings', { gameLen: 45 });
  await d.call('update_settings', { volume: 25 });
  await Promise.all([d.call('update_settings', { chaos: 50 }), d.call('update_settings', { edgePause: 40 })]);
  const s = (await d.call('get_settings', {})).structuredContent.settings;
  assert.deepEqual([s.gameLen, s.volume, s.chaos, s.edgePause], [45, 25, 50, 40]);
  assert.ok(!(await d.call('set_test_mode', { on: true })).isError);
  assert.ok(!(await d.call('set_start_lamp', { on: true })).isError, 'test mode was not on when set_test_mode returned');
});

test('an agent jog stops when the owner leaves test mode or lowers access, and only reports stopped once it is', async () => {
  const d = await demo({ level: 'full' });
  await d.call('set_test_mode', { on: true });
  const done = await d.call('jog_hoop', { speed: 60, ms: 200 });
  assert.ok(!done.isError);
  assert.equal((await d.call('get_status', {})).structuredContent.hoop.speed, 0, 'reported stopped while the motor ran');

  const jog = d.call('jog_hoop', { speed: 80, ms: 2000 });
  await wait(300);
  d.machine.send({ cmd: 'test', on: false });
  const cut = await jog;
  assert.equal(cut.isError, true);
  assert.match(cut.content[0].text, /Stopped early/);
  d.machine.send({ cmd: 'test', on: true });
  await wait(400);
  assert.equal((await d.call('get_status', {})).structuredContent.hoop.speed, 0, 'motor came back on after test mode returned');

  const jog2 = d.call('jog_hoop', { speed: 80, ms: 2000 });
  await wait(300);
  d.agents.level = 'settings';
  assert.match((await jog2).content[0].text, /Stopped early/);
});

test('a tools/call sent as a notification does nothing', async () => {
  const d = await demo({ level: 'settings' });
  const before = (await d.call('get_status', {})).structuredContent.credits;
  const r = await d.post({ jsonrpc: '2.0', method: 'tools/call', params: { name: 'comp_credit', arguments: {} } });
  assert.equal(r.status, 202);
  await wait(200);
  assert.equal((await d.call('get_status', {})).structuredContent.credits, before);
});

test('bodies over 16 KB are refused, even split across chunks, and bad requests do not crash the server', async () => {
  const d = await demo({ level: 'read', auth: 'open' });
  const { port } = new URL(d.url);
  const raw = (head, ...parts) => new Promise(resolve => {
    const sock = connect(+port, '127.0.0.1', () => { sock.write(head); for (const p of parts) sock.write(p); });
    let out = '';
    sock.on('data', c => { out += c; });
    sock.on('close', () => resolve(out.split(' ')[1]));
    sock.on('error', () => resolve(out.split(' ')[1]));
    setTimeout(() => sock.end(), 300);
  });
  const ok = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
  const pad = ' '.repeat(20000);
  assert.equal(await raw(`POST /mcp HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\nContent-Type: application/json\r\nContent-Length: ${ok.length + pad.length}\r\n\r\n`, ok, pad), '413');
  assert.equal(await raw(`POST http://[bad]/mcp HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\nContent-Length: 2\r\n\r\n{}`), '404');
  assert.equal((await d.post({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, { Host: `LOCALHOST:${port}` })).status, 200, 'server died');
});

test('queued changes are dropped once the owner turns access off or makes a new token', async () => {
  const d = await demo({ level: 'full' });
  await d.call('set_test_mode', { on: true });
  const jog = d.call('jog_hoop', { speed: 80, ms: 1500 });
  await wait(50);
  const queued = [d.call('update_settings', { gameLen: 90 }), d.call('comp_credit', {}), d.call('pulse_output', { output: 'tixMotor' })];
  await wait(200);
  d.agents.level = 'off';
  const results = await Promise.all([jog, ...queued]);
  assert.deepEqual(results.map(r => !!r.isError), [true, true, true, true]);
  await wait(150);
  assert.equal(d.machine.view().settings.gameLen, 30);
  assert.equal(d.machine.view().state.credits, 0);

  const e = await demo({ level: 'full' });
  await e.call('set_test_mode', { on: true });
  const jog2 = e.call('jog_hoop', { speed: 80, ms: 600 });
  await wait(50);
  const later = e.call('update_settings', { gameLen: 90 });
  await wait(100);
  e.agents.token = 'a-brand-new-token-456';
  await jog2;
  assert.equal((await later).isError, true);
});

test('a jog at the 50 ms minimum only reports stopped once the motor has stopped', async () => {
  const d = await demo({ level: 'full' });
  await d.call('set_test_mode', { on: true });
  for (let i = 0; i < 3; i++) {
    const r = await d.call('jog_hoop', { speed: 100, ms: 50 });
    assert.ok(!r.isError);
    let fastest = 0;
    for (let t = 0; t < 8; t++) { await wait(15); fastest = Math.max(fastest, d.machine.view().hoop.speed); }
    assert.equal(fastest, 0, `motor ran after jog ${i} reported stopped`);
  }
});

test('leaving and quickly re-entering test mode still ends an agent jog', async () => {
  const d = await demo({ level: 'full' });
  await d.call('set_test_mode', { on: true });
  const jog = d.call('jog_hoop', { speed: 80, ms: 1500 });
  await wait(200);
  d.machine.send({ cmd: 'test', on: false });
  await wait(50);
  d.machine.send({ cmd: 'test', on: true });
  assert.match((await jog).content[0].text, /Stopped early/);
  await wait(300);
  assert.equal(d.machine.view().hoop.speed, 0);
});

test('credits, the lamp and pulses are confirmed before the tool answers', async () => {
  const d = await demo({ level: 'full' });
  await d.call('comp_credit', {});
  assert.equal((await d.call('get_status', {})).structuredContent.credits, 1);
  await d.call('set_test_mode', { on: true });
  assert.ok(!(await d.call('set_start_lamp', { on: true })).isError);
  assert.equal((await d.call('get_status', {})).structuredContent.outputs.startLamp, true);
  assert.ok(!(await d.call('pulse_output', { output: 'tixCounter' })).isError);
});

test('https origins, lowercase bearer and client responses', async () => {
  const d = await demo({ level: 'read' });
  const body = { jsonrpc: '2.0', id: 1, method: 'ping' };
  assert.equal((await d.post(body, { Origin: new URL(d.url).origin.replace('http:', 'https:') })).status, 403);
  assert.equal((await d.post(body, { Authorization: 'bearer secret-token-123' })).status, 200);
  assert.equal((await d.post({ jsonrpc: '2.0', id: 7, result: {} })).status, 202);
});

test('a running jog ends when the token changes, or when the token is switched on for an agent without one', async () => {
  const cases = [
    { auth: 'token', headers: {}, change: a => { a.token = 'another-token-789'; } },
    { auth: 'open', headers: { Authorization: '' }, change: a => { a.auth = 'token'; } },
  ];
  for (const { auth, headers, change } of cases) {
    const d = await demo({ level: 'full', auth });
    const call = async (name, args) => (await (await d.post({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }, headers)).json()).result;
    await call('set_test_mode', { on: true });
    const t0 = Date.now();
    const jog = call('jog_hoop', { speed: 80, ms: 1500 });
    await wait(200);
    change(d.agents);
    const r = await jog;
    assert.match(r.content[0].text, /Stopped early/, auth);
    assert.ok(Date.now() - t0 < 800, 'jog ran on after access changed');
  }
});

test('a jog cut in its last tick says so right away', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  await d.call('set_test_mode', { on: true });
  const t0 = Date.now();
  const jog = d.call('jog_hoop', { speed: 80, ms: 100 });
  await wait(20);
  d.machine.send({ cmd: 'test', on: false });
  const r = await jog;
  assert.match(r.content[0].text, /Stopped early/);
  assert.ok(Date.now() - t0 < 600);
});

test('the lamp is confirmed from a report after the command, not one from before test mode', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  await d.call('comp_credit', {});
  await wait(120);
  await d.call('set_test_mode', { on: true });
  assert.ok(!(await d.call('set_start_lamp', { on: true })).isError);
  for (let i = 0; i < 4; i++) { assert.equal((await d.call('get_status', {})).structuredContent.outputs.startLamp, true); await wait(15); }
});

test('a comped credit is confirmed even when a game starts and uses it', async () => {
  const d = await demo({ level: 'settings', auth: 'open' });
  await d.call('comp_credit', {});
  await wait(1500);
  const r = await d.call('comp_credit', {});
  assert.ok(!r.isError, r.content[0].text);
});

test('back-to-back ticket pulses each wait for their own pulse', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  await d.call('set_test_mode', { on: true });
  let edges = 0, high = false;
  const timer = setInterval(() => { const on = !!(d.machine.view().io.out & 2); if (on && !high) edges++; high = on; }, 10);
  assert.ok(!(await d.call('pulse_output', { output: 'tixMotor' })).isError);
  assert.ok(!(await d.call('pulse_output', { output: 'tixMotor' })).isError);
  await wait(700);
  clearInterval(timer);
  assert.equal(edges, 2);
});

test('a ticket pulse waiting for the previous one is dropped if access changes meanwhile', async () => {
  for (const change of [a => { a.level = 'off'; }, a => { a.level = 'settings'; }, a => { a.token = 'rotated-token-000'; }]) {
    const d = await demo({ level: 'full' });
    await d.call('set_test_mode', { on: true });
    let edges = 0, high = false;
    const timer = setInterval(() => { const on = !!(d.machine.view().io.out & 2); if (on && !high) edges++; high = on; }, 10);
    await d.call('pulse_output', { output: 'tixMotor' });
    const second = d.call('pulse_output', { output: 'tixMotor' });
    await wait(50);
    change(d.agents);
    const r = await second;
    await wait(700);
    clearInterval(timer);
    assert.equal(r.isError, true);
    assert.equal(edges, 1, 'a second ticket was paid after access changed');
  }
});

test('leaving test mode while a jog confirms its stop is reported at once, not as a runaway motor', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  await d.call('set_test_mode', { on: true });
  const t0 = Date.now();
  const jog = d.call('jog_hoop', { speed: 80, ms: 100 });
  await wait(115);
  d.machine.send({ cmd: 'test', on: false });
  const r = await jog;
  assert.match(r.content[0].text, /Stopped early/);
  assert.ok(Date.now() - t0 < 600);
});

test('when access changes after a pulse or lamp command was sent, the reply says it was sent, not stopped', async () => {
  const d = await demo({ level: 'full', auth: 'open' });
  await d.call('set_test_mode', { on: true });
  const realSend = d.machine.send;
  d.machine.send = c => { realSend(c); if (c.cmd === 'pulse' || c.cmd === 'lamp') setTimeout(() => { d.agents.level = 'settings'; }, 45); };
  const pulse = await d.call('pulse_output', { output: 'tixMotor' });
  assert.match(pulse.content[0].text, /Sent, but/);
  d.agents.level = 'full';
  const lamp = await d.call('set_start_lamp', { on: true });
  assert.match(lamp.content[0].text, /Sent, but/);
  d.machine.send = realSend;
  const events = (await d.call('get_recent_events', { limit: 50 })).structuredContent.events.map(e => e.text);
  assert.ok(events.includes('Agent pulsed tixMotor (not confirmed)'));
});
