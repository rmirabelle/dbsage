import type { ColumnFilter, FilterOp } from "../types";

/** Clicking the active filter clears it; clicking the other sets it. Only
 * enabling WITH (has related rows) also selects the relation's peek — WITHOUT
 * has nothing to show, and clearing never opens a peek. */
export function toggleRelationFilter(
  current: FilterOp | null,
  clicked: FilterOp,
  setFilter: (op: FilterOp | null) => void,
  selectRelation?: () => void,
) {
  if (current === clicked) {
    setFilter(null);
    return;
  }
  setFilter(clicked);
  if (clicked === "hasrelated") selectRelation?.();
}

/** Replace one filter slot in a filter list. A relation filter (WITH /
 * WITHOUT) has its own slot per relation, so several relation filters can
 * stack on one source column; a plain header filter has one slot per column.
 * Clearing with neither a filter nor a relation empties the whole column. */
export function replaceFilterSlot(
  filters: ColumnFilter[],
  column: string,
  filter: ColumnFilter | null,
  relation?: { table: string; column: string } | null,
): ColumnFilter[] {
  const rel = relation ?? filter?.relation ?? null;
  const rest = filters.filter((f) => {
    if (f.column !== column) return true;
    if (rel) return f.relation?.table !== rel.table || f.relation?.column !== rel.column;
    if (filter) return !!f.relation;
    return false;
  });
  return filter ? [...rest, filter] : rest;
}
