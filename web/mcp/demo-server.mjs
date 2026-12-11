#!/usr/bin/env node
// Runs the control page's demo machine with the cabinet's MCP endpoint, so an agent
// can be tried before the hardware exists. See ../MCP.md.
//
//   node web/mcp/demo-server.mjs [--level read|settings|full] [--open | --token TOKEN] [--port 8765] [--host 127.0.0.1]

import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { handleHttp, LEVELS, MAX_BODY } from './mcp.mjs';

function loadSim() {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const script = html.slice(html.indexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
  const simPart = script.slice(0, script.indexOf('/* ---------- link to the cabinet'));
  const storage = new Map();
  const timers = [];
  const context = {
    Math, Date, performance, console, setTimeout,
    setInterval: (f, ms) => { timers.push(setInterval(f, ms)); },
    matchMedia: () => ({ matches: false }),
    localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, String(v)) },
  };
  vm.createContext(context);
  vm.runInContext(`${simPart}\nglobalThis.api = { createSim, bus };`, context);
  return { ...context.api, stop: () => timers.forEach(clearInterval) };
}

const EVENT_TEXT = {
  coin: m => m.slot ? `Coin in, slot ${m.slot}` : 'Game comped',
  start: () => 'Game started',
  over: m => `Game over: ${m.score} points, ${m.tickets} tickets`,
  legend: m => `New top-10 score: ${m.score} (#${m.rank})`,
  log: m => m.text,
};

export async function startDemo({ port = 8765, host = '127.0.0.1', level = 'settings', auth = 'token', token = randomBytes(16).toString('hex') } = {}) {
  const { createSim, bus, stop } = loadSim();
  const remember = k => m => { v[k] = m; };
  const v = { events: [], fw: 'demo 0.1', hoopSeq: 0, ioSeq: 0, modeChanges: 0, comps: 0 };
  bus.on('coin', m => { if (m.slot === 0) v.comps++; if (v.state) v.state = { ...v.state, credits: m.credits }; });
  for (const t of ['hoop', 'io', 'sys']) bus.on(t, remember(t));
  bus.on('hoop', () => { v.hoopSeq++; });
  bus.on('io', () => { v.ioSeq++; });
  bus.on('state', m => { if (v.state && (v.state.mode === 'test') !== (m.mode === 'test')) v.modeChanges++; v.state = m; });
  bus.on('hello', m => Object.assign(v, { fw: m.fw, settings: m.settings, scores: m.scores, stats: m.stats }));
  bus.on('settings', m => { v.settings = m.settings; });
  bus.on('scores', m => { v.scores = m.scores; });
  bus.on('stats', m => { v.stats = m.stats; });
  for (const [t, text] of Object.entries(EVENT_TEXT)) bus.on(t, m => {
    v.events.push({ at: new Date().toISOString(), text: text(m) });
    if (v.events.length > 50) v.events.shift();
  });
  const sim = createSim();
  sim.send({ cmd: 'hello' });
  const until = async (test, ms) => {
    for (const end = Date.now() + ms; !test(); await new Promise(r => setTimeout(r, 20))) if (Date.now() > end) return false;
    return true;
  };
  const machine = { view: () => v, send: c => sim.send(c), log: text => bus.emit({ t: 'log', text, kind: 'agent' }), until };
  const agents = { level, auth, token };

  const server = createServer((req, res) => {
    const chunks = [];
    let size = 0;
    req.on('data', d => {
      size += d.length;
      if (size <= MAX_BODY) chunks.push(d);
      else if (!res.headersSent) res.writeHead(413, { 'Content-Type': 'application/json', Connection: 'close' }).end('{"error":"Request too large"}', () => req.destroy());
    });
    req.on('end', async () => {
      if (res.headersSent) return;
      try {
        const out = await handleHttp({ method: req.method, path: req.url.split('?')[0], headers: req.headers, body: Buffer.concat(chunks).toString('utf8') }, { machine, agents, version: v.fw });
        res.writeHead(out.status, out.headers).end(out.body);
      } catch {
        if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' }).end('{"error":"Internal error"}');
      }
    });
  });
  await until(() => v.settings && v.state && v.hoop && v.io && v.sys, 2000);
  await new Promise(r => server.listen(port, host, r));
  const shown = host === '0.0.0.0' || host === '::' ? 'localhost' : host.includes(':') ? `[${host}]` : host;
  return { url: `http://${shown}:${server.address().port}/mcp`, agents, machine, close: () => new Promise(r => { stop(); server.closeAllConnections(); server.close(r); }) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  const level = opt('--level') || 'settings';
  if (!LEVELS.includes(level) || level === 'off') { console.error('--level must be read, settings or full'); process.exit(2); }
  const demo = await startDemo({
    port: +(opt('--port') || 8765), host: opt('--host') || '127.0.0.1', level,
    auth: args.includes('--open') ? 'open' : 'token', token: opt('--token') || undefined,
  });
  const headers = demo.agents.auth === 'open' ? '' : ` --header "Authorization: Bearer ${demo.agents.token}"`;
  console.log(`Mini Dunxx demo machine, MCP at ${demo.url}`);
  console.log(`Access level: ${level}. ${demo.agents.auth === 'open' ? 'No token needed.' : `Token: ${demo.agents.token}`}`);
  console.log(`\nClaude Code: claude mcp add --transport http mini-dunxx ${demo.url}${headers}`);
  console.log('Other clients: an HTTP (streamable) MCP server at that URL' + (headers ? ', with the Authorization header above.' : '.'));
}
