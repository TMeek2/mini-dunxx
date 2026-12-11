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
