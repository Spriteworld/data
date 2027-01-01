import Move from './Move.js';
import { MOVE_TABLE } from './moveTable.js';
import { GEN_OVERRIDES } from './genOverrides.js';

/**
 * Move lists per generation, built from the move table (moveTable.js: one row per move, latest-gen
 * values) and the per-generation differences (genOverrides.js). Each list holds Move instances in id
 * order, and the same call returns the same array. Battle code reads moves through moveDefs.js
 * (`getMoveDef`); these lists are the legacy `Moves.getMovesByGameId` / `getAllMoves` shape.
 */

/** Highest generation with a move list (later generations use it). */
export const LAST_MOVE_GEN = 9;

/** Whether a table row's move exists in a generation (`gen` introduced it, `removedIn` dropped it, `returnedIn` brought it back). */
export const moveInGen = (row, gen) => row.gen <= gen && (!(row.removedIn <= gen) || row.returnedIn <= gen);

const clampGen = gen => Math.max(1, Math.min(Number.isFinite(Number(gen)) ? Number(gen) : 3, LAST_MOVE_GEN));

const lists = new Map();

/**
 * The moves of a generation (1–9; higher numbers give Gen 9's), as Move instances in id order.
 * @param {number} gen
 * @returns {Move[]}
 */
export function movesForGen(gen) {
  const g = clampGen(gen);
  if (!lists.has(g)) {
    const overrides = GEN_OVERRIDES[g] ?? {};
    lists.set(g, MOVE_TABLE.filter(row => moveInGen(row, g)).map(row => {
      const values = { ...row, ...overrides[row.id] };
      return new Move({ ...values, flags: [...(values.flags ?? [])] });
    }));
  }
  return lists.get(g);
}

let all = null;

/**
 * Every implemented move, each with the values of the last generation that has it (a move Gen 8
 * dropped keeps its Gen 7 values, one Gen 9 dropped its Gen 8 ones), in id order.
 * @returns {Move[]}
 */
export function allMoves() {
  if (!all) {
    const byId = new Map();
    for (let g = 1; g <= LAST_MOVE_GEN; g++) for (const m of movesForGen(g)) byId.set(m.id, m);
    all = [...byId.values()].filter(m => m.implemented !== false).sort((a, b) => a.id - b.id);
  }
  return all;
}
