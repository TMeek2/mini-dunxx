import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sheets = readFileSync(new URL('perfboards.md', import.meta.url), 'utf8');

function copper(board) {
  const section = sheets.split(`#### ${board}\n`)[1].split('\n##')[0];
  const nets = new Map();
  for (const [, route] of section.matchAll(/^\| [^|]+ \| ([A-Z]\d+(?: → [A-Z]\d+)+) \|$/gm)) {
    const pads = route.split(' → ');
    const group = new Set(pads.flatMap(pad => [...(nets.get(pad) || [pad])]));
    for (const pad of group) nets.set(pad, group);
  }
  return pad => {
    assert.ok(nets.has(pad), `${board} has no link at ${pad}`);
    return nets.get(pad);
  };
}

for (const [board, commands] of [['B', 6], ['C1', 4]]) {
  test(`${board} commands reach independent HCT inputs without a short to either rail`, () => {
    const net = copper(board);
    const used = new Set([net('H15'), net('K6')]);
    assert.equal(used.size, 2);
    for (let row = 7; row < 7 + commands; row++) {
      const input = net(`H${row}`);
      assert.ok(input.has(`A${row}`), `H${row} missing signal`);
      assert.ok(!used.has(input), `H${row} shorted to a rail or another command`);
      used.add(input);
    }
  });
}

test('the four fused branches on F cannot feed one another or a return', () => {
  const net = copper('F');
  const feeds = ['F3', 'M3', 'O9', 'O17'].map(net);
  assert.equal(new Set(feeds).size, feeds.length);
  for (const pad of ['F9', 'M5', 'O11', 'O19']) {
    assert.ok(!feeds.includes(net(pad)), `return ${pad} shorted to a feed`);
  }
});
