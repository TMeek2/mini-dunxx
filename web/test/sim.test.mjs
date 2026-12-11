import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.slice(html.indexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const simPart = script.slice(0, script.indexOf('/* ---------- link to the cabinet'));

function seededMath(seed) {
  const m = Object.create(Math);
  let a = seed >>> 0;
  m.random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return m;
}

function loadSim(seed = 1) {
  let now = 0;
  const timers = [];
  const storage = new Map();
  const context = {
    Math: seededMath(seed),
    performance: { now: () => now },
    matchMedia: () => ({ matches: false }),
    localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, String(v)) },
    setInterval: (f, ms) => timers.push({ f, ms, at: now + ms, repeat: true }),
    setTimeout: (f, ms) => timers.push({ f, ms, at: now + ms, repeat: false }),
    console,
  };
  vm.createContext(context);
  vm.runInContext(`${simPart}\nglobalThis.api = { createSim, bus, curveAt, DEFAULTS };`, context);
  const run = ms => {
    const end = now + ms;
    while (timers.length) {
      timers.sort((a, b) => a.at - b.at);
      if (timers[0].at > end) break;
      const t = timers.shift();
      now = t.at;
      t.f();
      if (t.repeat) { t.at = now + t.ms; timers.push(t); }
    }
    now = end;
  };
  return { api: context.api, run, storage };
}

test('the page script parses', () => {
  assert.doesNotThrow(() => new vm.Script(script));
});

test('speed curve hits its points and stays in range', () => {
  const { api } = loadSim();
  const curve = [25, 35, 50, 70, 95];
  assert.equal(api.curveAt(curve, 0), 25);
  assert.equal(api.curveAt(curve, 0.5), 50);
  assert.equal(api.curveAt(curve, 1), 95);
  for (let f = 0; f <= 1; f += 0.01) {
    const v = api.curveAt([0, 100, 0, 100, 0], f);
    assert.ok(v >= 0 && v <= 100, `curveAt(${f}) = ${v}`);
  }
});

for (const seed of [1, 2, 3, 4, 5]) test(`demo machine plays games and speaks the protocol (seed ${seed})`, () => {
  const { api, run } = loadSim(seed);
  const seen = {};
  const problems = [];
  let legends = 0;
  let named = 0;
  let sim;
  const types = ['hello', 'state', 'hoop', 'io', 'coin', 'start', 'basket', 'over', 'tix', 'legend', 'scores', 'lines', 'stats', 'sys', 'settings'];
  for (const t of types) {
    api.bus.on(t, m => {
      seen[t] = (seen[t] || 0) + 1;
      if (t === 'hoop' && !(m.pos >= 0 && m.pos <= 1)) problems.push(`hoop pos ${m.pos}`);
      if (t === 'state' && !(m.time >= 0)) problems.push(`state time ${m.time}`);
      if (t === 'over' && !(m.tickets >= api.DEFAULTS.minTix)) problems.push(`tickets ${m.tickets}`);
      if (t === 'legend') { legends++; if (legends % 2) sim.send({ cmd: 'initials', name: 'abc' }); }
      if (t === 'scores' && m.newName) {
        named++;
        if (!/^[A-Z0-9!?]{3}$/.test(m.newName)) problems.push(`name ${m.newName}`);
        if (m.scores.length > 10) problems.push('more than 10 scores');
      }
    });
  }
  sim = api.createSim();
  sim.send({ cmd: 'hello' });
  run(600_000);

  assert.deepEqual(problems, []);
  assert.equal(seen.hello, 1);
  for (const t of ['state', 'hoop', 'io', 'coin', 'start', 'basket', 'over', 'tix', 'lines', 'stats', 'sys']) {
    assert.ok(seen[t] > 0, `never sent ${t}`);
  }
  assert.ok(seen.over >= 8, `only ${seen.over} games in 10 minutes`);
  assert.ok(seen.basket > seen.over, 'games had no baskets');
  assert.ok(legends > 0, 'no score ever made the top 10');
  assert.ok(named >= legends - 1, `${legends - named} top-10 prompts were never resolved`);
});

test('test mode pauses the game and jogs the hoop', () => {
  const { api, run } = loadSim();
  let state;
  let pos;
  api.bus.on('state', m => { state = m; });
  api.bus.on('hoop', m => { pos = m.pos; });
  const sim = api.createSim();
  sim.send({ cmd: 'test', on: true });
  run(500);
  assert.equal(state.mode, 'test');
  const before = pos;
  sim.send({ cmd: 'jog', speed: 100 });
  run(150);
  assert.ok(pos !== before, 'hoop did not move while jogging');
  sim.send({ cmd: 'jog', speed: 0 });
  run(80);
  const stopped = pos;
  run(80);
  assert.equal(pos, stopped, 'hoop kept moving after jog 0, before the 300 ms timeout could stop it');
});

test('jog stops on its own when commands stop arriving', () => {
  const { api, run } = loadSim();
  let pos;
  api.bus.on('hoop', m => { pos = m.pos; });
  const sim = api.createSim();
  sim.send({ cmd: 'test', on: true });
  run(500);
  sim.send({ cmd: 'jog', speed: 30 });
  run(400);
  const afterTimeout = pos;
  run(1000);
  assert.equal(pos, afterTimeout, 'hoop kept moving with no jog commands for over 300 ms');
});

test('settings save is acknowledged and kept', () => {
  const { api, run, storage } = loadSim();
  let ack;
  api.bus.on('settings', m => { ack = m.settings; });
  const sim = api.createSim();
  sim.send({ cmd: 'settings', settings: { gameLen: 45, freePlay: true } });
  run(100);
  assert.equal(ack.gameLen, 45);
  assert.equal(ack.freePlay, true);
  assert.equal(JSON.parse(storage.get('dunxx:settings')).gameLen, 45);
});

test('agent access starts off and changes only through the agents commands', () => {
  const { api, run, storage } = loadSim();
  let hello, agents;
  api.bus.on('hello', m => { hello = m.agents; });
  api.bus.on('agents', m => { agents = m.agents; });
  const sim = api.createSim();
  sim.send({ cmd: 'hello' });
  run(100);
  assert.equal(hello.level, 'off');
  assert.equal(hello.auth, 'token');
  assert.match(hello.token, /^[0-9a-f]{32}$/);
  sim.send({ cmd: 'agents', level: 'everything', auth: 'nope' });
  run(100);
  assert.deepEqual(agents, hello, 'unknown values were accepted');
  sim.send({ cmd: 'agents', level: 'settings', auth: 'open' });
  run(100);
  assert.equal(agents.level, 'settings');
  assert.equal(agents.auth, 'open');
  sim.send({ cmd: 'agentsToken' });
  run(100);
  assert.notEqual(agents.token, hello.token);
  assert.equal(JSON.parse(storage.get('dunxx:agents')).token, agents.token);
});
