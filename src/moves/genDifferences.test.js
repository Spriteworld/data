import { getMoveDef } from './moveDefs.js';
import { GEN_DIFFERENCES } from './genDifferences.js';

const listed = name => GEN_DIFFERENCES.some(d => d.moves.some(m => m.toLowerCase() === String(name).toLowerCase()));
import { SIDE_CONDITION } from '../sideConditions.js';
import {
  BideAttr, ChargeAttr, ConversionAttr, CounterAttr, CrashOnMissAttr, DisableAttr, FixedDamageAttr,
  HealAttr, HiddenPowerAttr, OhkoAttr, PayDayAttr, ProtectAttr, RageAttr, RampageAttr, RechargeAttr,
  RestAttr, SideConditionAttr, SpiteAttr, TrapAttr, targetAsleep,
} from './attrs/index.js';

/**
 * The registry in genDifferences.js must list every Gen 1–3 move that behaves differently
 * between the generations it exists in. Two ways a move can differ:
 * - its def differs: the attrs (class + settings) or priority getMoveDef returns per gen. The
 *   `effect` name is ignored (pokered, pokecrystal and pokeemerald name the same effect
 *   differently), as are target and flags (written from the decomps by scripts/gen-moves.mjs).
 * - an attr it uses branches on the generation inside apply(), and the move exists on both
 *   sides of the branch. Those attrs are listed in GEN_BRANCHING below with the generations
 *   their behaviour changes at; add an attr there when you give it a generation branch.
 */
const GEN_BRANCHING = [
  { is: a => a instanceof BideAttr, from: [3] },
  { is: a => a instanceof ChargeAttr && (a.sunSkips || a.boostDefense), from: [2] },
  { is: a => a instanceof ConversionAttr, from: [2] },
  { is: a => a instanceof CounterAttr, from: [2, 3] },
  { is: a => a instanceof CrashOnMissAttr, from: [2, 3] },
  { is: a => a instanceof DisableAttr, from: [2, 3] },
  { is: a => a instanceof FixedDamageAttr && a.mode === 'psywave', from: [3] },
  { is: a => a instanceof HealAttr && a.fraction === 'weather', from: [3] },
  { is: a => a instanceof HiddenPowerAttr, from: [3] },
  { is: a => a instanceof OhkoAttr, from: [2, 3] },
  { is: a => a instanceof PayDayAttr, from: [3] },
  { is: a => a instanceof ProtectAttr, from: [3] },
  { is: a => a instanceof RageAttr, from: [2] },
  { is: a => a instanceof RampageAttr, from: [2] },
  { is: a => a instanceof RechargeAttr, from: [2] },
  { is: a => a instanceof RestAttr, from: [2] },
  { is: a => a instanceof SideConditionAttr && a.condition === SIDE_CONDITION.SPIKES, from: [3] },
  { is: a => a instanceof SpiteAttr, from: [3] },
  { is: a => a instanceof TrapAttr, from: [2] },
  { is: a => a === targetAsleep, from: [3] },
];

/** The rule era a generation falls in, given the generations an attr's behaviour changes at. */
const era = (gen, from) => from.filter(f => gen >= f).length;

const GENS = [1, 2, 3];
const LAST_GEN3_MOVE = 354;

/** An attr as `Class{settings}`, without per-instance noise (functions, empty values). */
function attrSignature(a) {
  const fields = Object.entries(a)
    .filter(([k, v]) => k !== 'triggers' && typeof v !== 'function' && v != null && v !== false
      && !(Array.isArray(v) && !v.length))
    .map(([k, v]) => [k, typeof v === 'number' ? Number(v.toFixed(4)) : v]);
  return `${a.constructor.name}${JSON.stringify(Object.fromEntries(fields))}`;
}

const signature = def => `${def.priority ?? 0}|${(def.attrs ?? []).map(attrSignature).join(' ')}`;

/** Every Gen 1–3 move, with its def in each generation it exists in. */
const moves = Array.from({ length: LAST_GEN3_MOVE }, (_, i) => i + 1).map(id => ({
  id,
  defs: GENS.map(g => [g, getMoveDef(id, g)]).filter(([, d]) => d),
}));

describe('GEN_DIFFERENCES', () => {
  test('every move whose def differs between generations is listed', () => {
    const missing = moves
      .filter(({ defs }) => new Set(defs.map(([, d]) => signature(d))).size > 1)
      .map(({ defs }) => defs[0][1].name)
      .filter(name => !listed(name));
    expect(missing).toEqual([]);
  });

  test('every move a generation-branching attr changes is listed', () => {
    const branches = ({ defs }) => GEN_BRANCHING.some(({ is, from }) => defs.some(([, d]) => (d.attrs ?? []).some(is))
      && new Set(defs.map(([g]) => era(g, from))).size > 1);
    const missing = moves
      .filter(branches)
      .map(({ defs }) => defs[0][1].name)
      .filter(name => !listed(name));
    expect(missing).toEqual([]);
  });

  test.each(GEN_DIFFERENCES.map(d => [d.moves.join(', '), d]))('%s: names resolve in every listed generation', (_, entry) => {
    expect(entry.gens.length).toBeGreaterThan(1);
    // Each move exists in at least two of the listed generations.
    const tooFew = entry.moves.filter(name => entry.gens.filter(g => getMoveDef(name, g)).length < 2);
    expect(tooFew).toEqual([]);
    for (const g of entry.gens) {
      expect(typeof entry.rules[g]).toBe('string');
      expect(getMoveDef(entry.moves[0], g)).toBeTruthy();
    }
  });

  test('a move is listed only once', () => {
    const names = GEN_DIFFERENCES.flatMap(d => d.moves.map(m => m.toLowerCase()));
    expect(names.length).toBe(new Set(names).size);
  });
});
