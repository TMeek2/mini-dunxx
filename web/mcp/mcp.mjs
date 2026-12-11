// The cabinet's MCP endpoint, written once in JavaScript so the demo server and the
// tests run it, and the firmware has a reference to follow. See ../MCP.md.

export const LEVELS = ['off', 'read', 'settings', 'full'];
export const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
export const MAX_BODY = 16 * 1024;
const MAX_JOG_MS = 2000;

const INPUT_BITS = ['coin1', 'coin2', 'start', 'ticketSense', 'basket', 're1', 're2', 're3'];
const OUTPUT_BITS = ['startLamp', 'ticketMotor', 'ticketCounter', 'coinCounter'];
const OUTPUT_CHANNELS = ['lamp', 'tixMotor', 'tixCounter', 'coinCounter'];
export const LIGHT_CUES = ['Attract', 'Game on', 'Basket flash', 'On fire', 'Last 10', 'Game over'];

// [min, max, step], matching the page's RULES; a test keeps them in step.
export const SETTING_LIMITS = {
  gameLen: [15, 90, 5], ptsPerBasket: [1, 5, 1], ptsPerTicket: [1, 20, 1], minTix: [0, 10, 1], maxTix: [5, 100, 5],
  coinsPerGame: [1, 4, 1], streakWindow: [2, 8, 1], volume: [0, 30, 1], chaos: [0, 100, 1], edgePause: [0, 100, 1],
};

const int = (min, max, description) => ({ type: 'integer', minimum: min, maximum: max, description });
const step = (min, max, by) => by > 1 ? { ...int(min, max), multipleOf: by } : int(min, max);
const none = { type: 'object', properties: {}, additionalProperties: false };

const TOOLS = [
  { name: 'get_status', level: 'read', description: 'What the machine is doing right now: mode, score, time left, credits, high score, today\'s totals, where the hoop is, and which inputs and outputs are on.', inputSchema: none },
  { name: 'get_settings', level: 'read', description: 'The house rules and hoop speed routine, with the allowed range for each number.', inputSchema: none },
  { name: 'get_scores', level: 'read', description: 'The top 10 high scores with initials and dates.', inputSchema: none },
  { name: 'get_stats', level: 'read', description: 'Lifetime totals since the new controller went in: games, baskets, tickets, coins and feet the hoop has traveled.', inputSchema: none },
  { name: 'get_recent_events', level: 'read', description: 'The latest events, newest last: coins, games, baskets, tickets, saves and errors.', inputSchema: { type: 'object', properties: { limit: int(1, 50, 'How many events, default 20') }, additionalProperties: false } },
  { name: 'get_system', level: 'read', description: 'Firmware version, uptime, Wi-Fi signal, free memory and IP address.', inputSchema: none },
  {
    name: 'update_settings', level: 'settings',
    description: 'Change some house rules or the hoop routine. Send only the keys to change; the rest stay. Saved to flash and shown on every open control page.',
    inputSchema: {
      type: 'object', additionalProperties: false, minProperties: 1,
      properties: {
        ...Object.fromEntries(Object.entries(SETTING_LIMITS).map(([k, [a, b, by]]) => [k, step(a, b, by)])),
        freePlay: { type: 'boolean', description: 'No coins needed' },
        curve: { type: 'array', items: int(0, 100), minItems: 5, maxItems: 5, description: 'Hoop speed in % at the start, 1/4, 1/2, 3/4 and end of a game' },
        preset: { type: 'string', maxLength: 24, description: 'Name shown for the hoop routine' },
      },
    },
  },
  { name: 'comp_credit', level: 'settings', description: 'Give one free game\'s worth of credits.', inputSchema: none },
  { name: 'play_sound', level: 'settings', description: 'Play a sound track: 1 swish, 2 buzzer, 3 crowd roar, 4 coin drop, 5 3-2-1, 6 on fire, 7 game over, 8 attract tune.', inputSchema: { type: 'object', properties: { track: int(1, 8) }, required: ['track'], additionalProperties: false } },
  { name: 'light_cue', level: 'settings', description: 'Run a light cue on the cabinet lights.', inputSchema: { type: 'object', properties: { cue: { type: 'string', enum: LIGHT_CUES } }, required: ['cue'], additionalProperties: false } },
  { name: 'set_test_mode', level: 'full', description: 'Turn test mode on or off. Test mode stops the game so the parts can be driven by hand.', inputSchema: { type: 'object', properties: { on: { type: 'boolean' } }, required: ['on'], additionalProperties: false } },
  { name: 'jog_hoop', level: 'full', description: 'Test mode only. Run the hoop motor for a short time, then stop. Negative speed moves left. Keep hands clear of the hoop.', inputSchema: { type: 'object', properties: { speed: int(-100, 100, 'Motor duty, -100 to 100'), ms: int(50, MAX_JOG_MS, 'How long to run, at most 2000 ms') }, required: ['speed', 'ms'], additionalProperties: false } },
  { name: 'set_start_lamp', level: 'full', description: 'Test mode only. Turn the start button lamp on or off.', inputSchema: { type: 'object', properties: { on: { type: 'boolean' } }, required: ['on'], additionalProperties: false } },
  { name: 'pulse_output', level: 'full', description: 'Test mode only. Pay one ticket, or click the ticket or coin counter once.', inputSchema: { type: 'object', properties: { output: { type: 'string', enum: ['tixMotor', 'tixCounter', 'coinCounter'] } }, required: ['output'], additionalProperties: false } },
];

const rank = level => LEVELS.indexOf(level);
export const toolsFor = level => TOOLS.filter(t => rank(t.level) <= rank(level));
const describe = ({ name, description, inputSchema }) => ({ name, description, inputSchema });

const bits = (n, names) => Object.fromEntries(names.map((k, i) => [k, !!(n >> i & 1)]));

function checkArgs(tool, args) {
  const s = tool.inputSchema;
  if (args === null || typeof args !== 'object' || Array.isArray(args)) return 'arguments must be an object';
  for (const k of Object.keys(args)) if (!Object.hasOwn(s.properties, k)) return `unknown argument "${k}"`;
  for (const k of s.required || []) if (!Object.hasOwn(args, k)) return `missing "${k}"`;
  if (s.minProperties && Object.keys(args).length < s.minProperties) return 'send at least one setting';
  for (const [k, v] of Object.entries(args)) {
    const p = s.properties[k];
    const bad = valueProblem(p, v);
    if (bad) return `"${k}" ${bad}`;
  }
  return null;
}

function valueProblem(p, v) {
  if (p.type === 'integer') {
    if (!Number.isInteger(v)) return 'must be a whole number';
    if (v < p.minimum || v > p.maximum) return `must be ${p.minimum} to ${p.maximum}`;
    if (p.multipleOf && v % p.multipleOf) return `must be a multiple of ${p.multipleOf}`;
  } else if (p.type === 'boolean') {
    if (typeof v !== 'boolean') return 'must be true or false';
  } else if (p.type === 'string') {
    if (typeof v !== 'string') return 'must be text';
    if (p.enum && !p.enum.includes(v)) return `must be one of: ${p.enum.join(', ')}`;
    if (p.maxLength && v.length > p.maxLength) return `must be at most ${p.maxLength} characters`;
  } else if (p.type === 'array') {
    if (!Array.isArray(v) || v.length < p.minItems || v.length > p.maxItems) return `must be a list of ${p.minItems} numbers`;
    for (const x of v) { const b = valueProblem(p.items, x); if (b) return `items ${b}`; }
  }
  return null;
}

const ok = data => ({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data });
const fail = text => ({ content: [{ type: 'text', text }], isError: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const CHANGES = new Set(['update_settings', 'comp_credit', 'set_test_mode', 'jog_hoop', 'set_start_lamp', 'pulse_output']);

// Changes run one at a time, so two agents (or one agent calling in parallel) can't interleave.
function serial(machine, fn) {
  const next = (machine.chain || Promise.resolve()).then(fn);
  machine.chain = next.catch(() => {});
  return next;
}

// machine: { view() -> latest snapshot, send(cmd), log(text) -> Play by Play line,
//            until(test, ms) -> true once test() holds, false after ms }
// level() -> the access level right now, which the owner can lower at any time.
async function run(machine, name, args, level, stillAllowed = () => true) {
  const v = machine.view();
  const inTest = v.state?.mode === 'test';
  if (CHANGES.has(name) && !v.settings) return fail('The machine is still starting up. Try again in a second.');
  const needTest = () => fail('The machine is not in test mode. Call set_test_mode with on: true first; it stops the game.');
  // Hardware runs only while nothing has changed since the call started: still in the same
  // test mode session, still at the Everything level, and the caller's access still valid.
  const changes = v.modeChanges;
  const hardwareOk = () => machine.view().modeChanges === changes && machine.view().state?.mode === 'test' && level() === 'full' && stillAllowed();
  const stoppedEarly = () => fail('Stopped early: test mode ended or agent access changed.');
  const sentUnconfirmed = what => { machine.log(`Agent ${what} (not confirmed)`); return fail('Sent, but test mode ended or agent access changed before the machine confirmed it. Check get_status before trying again.'); };
  switch (name) {
    case 'get_status': return ok({
      mode: v.state?.mode, score: v.state?.score, timeLeft: v.state?.time, gameLength: v.state?.len,
      credits: v.state?.credits, freePlay: v.state?.freePlay, highScore: v.state?.hi, today: v.state?.today,
      hoop: v.hoop && { position: v.hoop.pos, direction: v.hoop.dir > 0 ? 'right' : 'left', speed: v.hoop.speed },
      inputs: v.io ? bits(v.io.in, INPUT_BITS) : null, outputs: v.io ? bits(v.io.out, OUTPUT_BITS) : null,
    });
    case 'get_settings': return ok({ settings: v.settings, limits: SETTING_LIMITS });
    case 'get_scores': return ok({ scores: v.scores });
    case 'get_stats': return ok({ lifetime: v.stats, today: v.state?.today });
    case 'get_recent_events': return ok({ events: v.events.slice(-(args.limit || 20)) });
    case 'get_system': return ok({ firmware: v.fw, uptimeSeconds: v.sys?.up, wifiRssi: v.sys?.rssi, freeHeap: v.sys?.heap, ip: v.sys?.ip });
    case 'update_settings': {
      if (args.minTix !== undefined || args.maxTix !== undefined) {
        const lo = args.minTix ?? v.settings.minTix, hi = args.maxTix ?? v.settings.maxTix;
        if (lo > hi) return fail(`minTix (${lo}) can't be above maxTix (${hi}).`);
      }
      const settings = { ...v.settings, ...args };
      machine.send({ cmd: 'settings', settings });
      if (!await machine.until(() => Object.entries(args).every(([k, x]) => same(machine.view().settings?.[k], x)), 2000)) return fail('The machine didn\'t confirm the change. Check get_settings before trying again.');
      machine.log(`Agent changed ${Object.keys(args).join(', ')}`);
      return ok({ saved: args, settings: machine.view().settings });
    }
    case 'comp_credit': {
      const before = v.comps;
      machine.send({ cmd: 'credit' });
      if (!await machine.until(() => machine.view().comps > before, 2000)) return fail('The machine didn\'t confirm the credit. Check get_status before trying again.');
      machine.log('Agent comped a game');
      return ok({ done: true, credits: machine.view().state?.credits });
    }
    case 'play_sound': machine.send({ cmd: 'sound', track: args.track }); machine.log(`Agent played sound ${args.track}`); return ok({ done: true });
    case 'light_cue': machine.send({ cmd: 'light', preset: args.cue }); machine.log(`Agent ran light cue ${args.cue}`); return ok({ done: true });
    case 'set_test_mode': {
      machine.send({ cmd: 'test', on: args.on });
      if (!await machine.until(() => (machine.view().state?.mode === 'test') === args.on, 2000)) return fail('The machine didn\'t confirm the test mode change. Check get_status.');
      machine.log(`Agent turned test mode ${args.on ? 'on' : 'off'}`);
      return ok({ testMode: args.on });
    }
    case 'jog_hoop': {
      if (!inTest) return needTest();
      const end = Date.now() + args.ms;
      while (Date.now() < end && hardwareOk()) {
        machine.send({ cmd: 'jog', speed: args.speed });
        await wait(Math.min(100, end - Date.now()));
      }
      const seq = machine.view().hoopSeq;
      machine.send({ cmd: 'jog', speed: 0 });
      const ranFor = args.ms - Math.max(0, end - Date.now());
      if (!hardwareOk()) { machine.log(`Agent jog at ${args.speed}% stopped early after ${ranFor} ms`); return stoppedEarly(); }
      const stopped = await machine.until(() => !hardwareOk() || (machine.view().hoopSeq >= seq + 2 && machine.view().hoop?.speed === 0), 1000);
      machine.log(`Agent jogged the hoop at ${args.speed}% for ${args.ms} ms`);
      if (!hardwareOk()) return stoppedEarly();
      if (!stopped) return fail('Sent stop, but the machine still reports the motor running. Check get_status.');
      return ok({ stopped: true, position: machine.view().hoop?.pos });
    }
    case 'set_start_lamp': {
      if (!inTest) return needTest();
      if (!hardwareOk()) return stoppedEarly();
      const seq = v.ioSeq;
      machine.send({ cmd: 'lamp', on: args.on });
      const confirmed = await machine.until(() => !hardwareOk() || (machine.view().ioSeq >= seq + 2 && !!(machine.view().io.out & 1) === args.on), 2000);
      if (!hardwareOk()) return sentUnconfirmed(`turned the start lamp ${args.on ? 'on' : 'off'}`);
      if (!confirmed) return fail('The machine didn\'t confirm the lamp change. Check get_status.');
      machine.log(`Agent turned the start lamp ${args.on ? 'on' : 'off'}`);
      return ok({ lamp: args.on });
    }
    case 'pulse_output': {
      if (!inTest) return needTest();
      const bit = 1 << OUTPUT_CHANNELS.indexOf(args.output);
      // Wait for any earlier pulse on this output to finish, so the one confirmed is the one sent.
      const idle = await machine.until(() => !hardwareOk() || !(machine.view().io?.out & bit), 2000);
      if (!hardwareOk()) return stoppedEarly();
      if (!idle) return fail('That output is still busy. Try again in a moment.');
      const seq = machine.view().ioSeq;
      machine.send({ cmd: 'pulse', ch: args.output });
      const confirmed = await machine.until(() => !hardwareOk() || (machine.view().ioSeq > seq && machine.view().io.out & bit), 2000);
      if (!hardwareOk()) return sentUnconfirmed(`pulsed ${args.output}`);
      if (!confirmed) return fail('The machine didn\'t confirm the pulse. Check get_status before trying again.');
      machine.log(`Agent pulsed ${args.output}`);
      return ok({ done: true });
    }
  }
  return fail(`Unknown tool ${name}`);
}

const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

// One JSON-RPC message in, one response out (null for a notification).
export async function handleMessage(msg, { machine, level, getLevel = () => level, stillAllowed = () => true, version }) {
  // A response from the client (the server never asks it anything) gets no answer either.
  if (msg && msg.jsonrpc === '2.0' && msg.method === undefined && Object.hasOwn(msg, 'id') && (Object.hasOwn(msg, 'result') || Object.hasOwn(msg, 'error'))) return null;
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return rpcError(msg?.id, -32600, 'Invalid request');
  // A notification never gets an answer, so nothing that changes the machine runs from one.
  if (!Object.hasOwn(msg, 'id')) return null;
  const reply = result => ({ jsonrpc: '2.0', id: msg.id, result });
  const p = msg.params || {};
  switch (msg.method) {
    case 'initialize': {
      const asked = p.protocolVersion;
      return reply({
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'mini-dunxx', title: 'Mini Dunxx cabinet', version },
        instructions: `A kids' arcade basketball machine. Access level: ${level}. Read tools are safe any time. Settings changes apply right away, including to a game in progress. Hardware tools need test mode, which stops the game; people may be playing, so check get_status first.`,
      });
    }
    case 'ping': return reply({});
    case 'tools/list': return reply({ tools: toolsFor(level).map(describe) });
    case 'tools/call': {
      const tool = TOOLS.find(t => t.name === p.name);
      if (!tool) return rpcError(msg.id, -32602, `Unknown tool ${p.name}`);
      if (rank(tool.level) > rank(level)) return reply(fail(`${p.name} needs the "${tool.level}" access level; this machine allows "${level}". The owner can raise it in the control page's Garage tab.`));
      const args = p.arguments ?? {};
      const bad = checkArgs(tool, args);
      if (bad) return reply(fail(`Not done: ${bad}.`));
      const go = () => stillAllowed() && rank(tool.level) <= rank(getLevel())
        ? run(machine, tool.name, args, getLevel, stillAllowed)
        : fail('Not done: agent access was changed while this call was waiting.');
      return reply(await (CHANGES.has(tool.name) ? serial(machine, go) : go()));
    }
  }
  return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
}

// Checks every HTTP request before any JSON-RPC runs. Returns { status, headers, body } to send back.
export async function handleHttp({ method, path, headers, body }, { machine, agents, version }) {
  const json = (status, data, extra = {}) => ({ status, headers: { 'Content-Type': 'application/json', ...extra }, body: data === null ? '' : JSON.stringify(data) });
  if (path !== '/mcp') return json(404, { error: 'Not found' });
  if (method !== 'POST') return json(405, { error: 'Use POST' }, { Allow: 'POST' });
  const host = hostOf(headers.host);
  if (!localHost(host)) return json(403, { error: 'Use the cabinet\'s IP address or its .local name' });
  if (Object.hasOwn(headers, 'origin')) {
    let from;
    try { const u = new URL(headers.origin); from = u.protocol === 'http:' ? hostOf(u.host) : null; } catch { from = null; }
    if (from !== host) return json(403, { error: 'Requests from web pages on other sites are refused' });
  }
  if (agents.level === 'off') return json(403, { error: 'Agent access is off. Turn it on in the control page\'s Garage tab.' });
  const presented = /^Bearer (.+)$/i.exec(headers.authorization || '')?.[1];
  if (agents.auth !== 'open') {
    if (!presented || !sameToken(presented, agents.token)) return json(401, { error: 'Missing or wrong token. Copy it from the control page\'s Garage tab.' }, { 'WWW-Authenticate': 'Bearer realm="mini-dunxx"' });
  }
  if (Buffer.byteLength(body || '') > MAX_BODY) return json(413, { error: 'Request too large' });
  let msg;
  try { msg = JSON.parse(body); } catch { return json(400, rpcError(null, -32700, 'Parse error')); }
  if (Array.isArray(msg)) return json(400, rpcError(null, -32600, 'Batches are not supported'));
  const stillAllowed = () => agents.level !== 'off' && (agents.auth === 'open' || sameToken(presented || '', agents.token));
  const out = await handleMessage(msg, { machine, level: agents.level, getLevel: () => agents.level, stillAllowed, version });
  return out ? json(200, out) : { status: 202, headers: {}, body: '' };
}

// A web page that rebinds its own domain to the cabinet sends that domain as Host,
// so only names a home network uses are accepted: IP addresses, localhost and .local.
const hostOf = h => String(h || '').toLowerCase().replace(/:80$/, '');
function localHost(host) {
  const name = host.replace(/:\d+$/, '');
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(name) || /^\[[0-9a-f:.]+\]$/.test(name) || name === 'localhost' || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.local$/.test(name);
}

function sameToken(a, b) {
  if (typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
