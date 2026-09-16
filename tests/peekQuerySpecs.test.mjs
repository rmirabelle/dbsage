import test from 'node:test';
import assert from 'node:assert/strict';
import { peekQuerySpecs } from '../src/lib/integratedPeek.ts';

const peek = (id, children) => ({ id, title: id, sourceColumn: 'id', target: { table: id, column: 'user_id' }, childPeekAll: children ?? null });

test('solo off includes every open peek at each level', () => {
  const state = { height: 1, activeId: 'a', peeks: [peek('a', { height: 1, activeId: 'x', solo: true, peeks: [peek('x'), peek('y')] }), peek('b')] };
  const specs = peekQuerySpecs(state);
  assert.deepEqual(specs.map((s) => s.title), ['a', 'b']);
  assert.deepEqual(specs[0].children.map((s) => s.title), ['x']);
});

test('solo on includes only the active peek', () => {
  const state = { height: 1, activeId: 'b', solo: true, peeks: [peek('a'), peek('b')] };
  assert.deepEqual(peekQuerySpecs(state).map((s) => s.title), ['b']);
});
