import test from 'node:test';
import assert from 'node:assert/strict';
import { toggleRelationFilter } from '../src/lib/relationFilterToggle.ts';
import { selectIntegratedPeek } from '../src/lib/integratedPeek.ts';

for (const op of ['hasrelated', 'norelated']) {
  test(`clearing ${op} keeps its peek closed and preserves the active relation`, () => {
    const target = { id: 'documents', sourceColumn: 'id', target: { table: 'documents', column: 'pcr_id', value: '42' } };
    let workspace = { height: 240, activeId: 'user', peeks: [{ ...target, id: 'user' }], hiddenPeeks: [target] };
    const original = workspace;
    let filter = op;
    toggleRelationFilter(op, op, (next) => { filter = next; }, () => { workspace = selectIntegratedPeek(workspace, target); });
    assert.equal(filter, null);
    assert.equal(workspace, original);
  });
  test(`enabling ${op} selects the relation only for WITH`, () => {
    let selected = 0;
    let filter = null;
    toggleRelationFilter(null, op, (next) => { filter = next; }, () => selected++);
    assert.equal(filter, op);
    assert.equal(selected, op === 'hasrelated' ? 1 : 0);
  });
}

import { replaceFilterSlot } from '../src/lib/relationFilterToggle.ts';

const rel = (table, op = 'hasrelated') => ({ column: 'id', op, value: '', relation: { table, column: 'user_id' } });

test('relation filters on one column stack per relation', () => {
  let filters = replaceFilterSlot([], 'id', rel('orders'), rel('orders').relation);
  filters = replaceFilterSlot(filters, 'id', rel('notes', 'norelated'), rel('notes').relation);
  assert.equal(filters.length, 2);
  filters = replaceFilterSlot(filters, 'id', rel('orders', 'norelated'), rel('orders').relation);
  assert.deepEqual(filters.map((f) => [f.relation.table, f.op]), [['notes', 'norelated'], ['orders', 'norelated']]);
  filters = replaceFilterSlot(filters, 'id', null, rel('orders').relation);
  assert.deepEqual(filters.map((f) => f.relation.table), ['notes']);
});

test('a plain filter keeps relation filters; clearing without a relation empties the column', () => {
  const plain = { column: 'id', op: 'equals', value: '7' };
  let filters = replaceFilterSlot([rel('orders')], 'id', plain);
  assert.equal(filters.length, 2);
  filters = replaceFilterSlot(filters, 'id', { ...plain, value: '8' });
  assert.deepEqual(filters.map((f) => f.value), ['', '8']);
  assert.deepEqual(replaceFilterSlot(filters, 'id', null), []);
});
