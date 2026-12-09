import fs from 'fs';
import path from 'path';
import { getMoveDef } from '../moveDefs.js';
import { MOVE_TARGET } from '../targets.js';
import { PHYSICAL_TYPES_GEN1_3 } from '../../mechanics/util.js';

/**
 * The Gen 1–3 decomp move tables, and a field-by-field comparison of our move data with them.
 * Node only (reads files): used by decompMoves.test.js and battle-pr's per-generation move docs
 * (battle-pr src/engine/testing/genDocs).
 *
 *   Gen 1: pokered data/moves/moves.asm
 *   Gen 2: pokecrystal data/moves/moves.asm (+ effects_pointers.asm, effects.asm)
 *   Gen 3: pokeemerald src/data/battle_moves.h (+ data/battle_scripts_1.s)
 *
 * How our data represents what the decomps store differently:
 * - power: null for status moves (decomp 0) and variable / fixed-damage moves (decomp 1; Gen 2
 *   Sonic Boom and Dragon Rage keep their fixed damage in the power byte, we use FixedDamageAttr).
 * - accuracy: null for a move that never rolls accuracy. That is read from the decomps, not
 *   listed by hand: Gen 3 accuracy 0, or an effect script with no `accuracycheck` (or only the
 *   NO_ACC_CALC kinds); Gen 2 an effect script with no `checkhit`; Gen 1 the effects pokered's
 *   core runs without MoveHitTest (see GEN1_NO_ROLL_EFFECTS). Swift / Vital Throw always hit.
 * - category: Gen 1–3 split damaging moves by type; a move with power 0 in the decomp may be a
 *   status move or a damaging move with its own formula (Bide, Counter), so only damaging
 *   moves are checked.
 */

const FILES = {
  red: 'pokered/data/moves/moves.asm',
  crystal: 'pokecrystal/data/moves/moves.asm',
  crystalPointers: 'pokecrystal/data/moves/effects_pointers.asm',
  crystalEffects: 'pokecrystal/data/moves/effects.asm',
  crystalEffectIds: 'pokecrystal/constants/move_effect_constants.asm',
  emerald: 'pokeemerald/src/data/battle_moves.h',
  emeraldScripts: 'pokeemerald/data/battle_scripts_1.s',
};

/** Known differences, each with its reason. Key: `${gen}:${DECOMP_NAME}:${field}` → our value. */
const EXCEPTIONS = {
  // The dex has no '???' type in use (see movedex.test.js); Curse is kept Ghost. Its effect
  // depends on the user's type, not the move's, so nothing in Gen 2–3 battles reads it.
  '2:CURSE:type': 'GHOST',
  '3:CURSE:type': 'GHOST',
};

/** Moves with nothing to miss (the user, a side or the whole field). */
const NO_ACCURACY_TARGETS = new Set([
  MOVE_TARGET.USER, MOVE_TARGET.USER_SIDE, MOVE_TARGET.ENEMY_SIDE, MOVE_TARGET.BOTH_SIDES,
  MOVE_TARGET.USER_AND_ALLIES, MOVE_TARGET.ALL,
]);
/**
 * pokered: Swift skips MoveHitTest (core.asm); Transform and Conversion are ResidualEffects1
 * whose handlers only check for an invulnerable target (move_effects/transform.asm,
 * conversion.asm); Metronome and Mirror Move run another move.
 */
const GEN1_NO_ROLL_EFFECTS = new Set(['SWIFT_EFFECT', 'TRANSFORM_EFFECT', 'CONVERSION_EFFECT', 'METRONOME_EFFECT', 'MIRROR_MOVE_EFFECT']);
/** pokeemerald Cmd_accuracycheck skips the roll for these effects. */
const GEN3_ALWAYS_HIT_EFFECTS = new Set(['EFFECT_ALWAYS_HIT', 'EFFECT_VITAL_THROW']);
const STATIC_DAMAGE_EFFECTS = new Set(['EFFECT_STATIC_DAMAGE']);

const typeName = t => t.replace(/^TYPE_/, '').replace(/_TYPE$/, '');

// ─── Decomp readers ─────────────────────────────────────────────────────────

/** pokered / pokecrystal `move NAME, EFFECT, power, TYPE, accuracy, pp[, chance]`, in id order. */
function readAsm(read, key) {
  return read(key).split('\n')
    .filter(l => /^\tmove /.test(l))
    .map((l, i) => {
      const f = l.replace(/^\tmove /, '').split(';')[0].split(',').map(s => s.trim());
      return { id: i + 1, name: f[0], effect: f[1], power: Number(f[2]), type: typeName(f[3]), accuracy: Number(f[4]), pp: Number(f[5]) };
    });
}

/** pokeemerald gBattleMoves `[MOVE_X] = { .power = …, … }`, in id order from MOVE_NONE. */
function readEmerald(read) {
  const rows = [];
  let id = 0;
  for (const [, name, body] of read('emerald').matchAll(/\[MOVE_(\w+)\]\s*=\s*\{([^}]*)\}/g)) {
    const field = k => body.match(new RegExp(`\\.${k}\\s*=\\s*(\\w+)`))?.[1];
    if (name !== 'NONE') {
      rows.push({ id, name, effect: field('effect'), power: Number(field('power')), type: typeName(field('type')), accuracy: Number(field('accuracy')), pp: Number(field('pp')) });
    }
    id += 1;
  }
  return rows;
}

/** pokecrystal: the EFFECT_* constants whose effect script has no `checkhit`. */
function crystalNoRollEffects(read) {
  const ids = read('crystalEffectIds').split('\n').map(l => l.match(/^\tconst (EFFECT_\w+)/)?.[1]).filter(Boolean);
  const labels = read('crystalPointers').split('\n').map(l => l.match(/^\tdw (\w+)/)?.[1]).filter(Boolean);
  const scripts = {};
  let label = null;
  for (const line of read('crystalEffects').split('\n')) {
    const start = line.match(/^(\w+):/);
    if (start) { label = start[1]; scripts[label] = ''; } else if (label) scripts[label] += `${line}\n`;
  }
  return new Set(ids.filter((effect, i) => scripts[labels[i]] != null && !/\bcheckhit\b/.test(scripts[labels[i]])));
}

/**
 * pokeemerald: the EFFECT_* constants whose script never rolls accuracy (no `accuracycheck`, or
 * only NO_ACC_CALC / NO_ACC_CALC_CHECK_LOCK_ON), following `goto`s into shared scripts.
 */
function emeraldNoRollEffects(read) {
  const src = read('emeraldScripts');
  const scripts = {};
  let label = null;
  for (const line of src.split('\n')) {
    const start = line.match(/^(BattleScript_\w+)::/);
    if (start) { label = start[1]; scripts[label] = ''; } else if (label) scripts[label] += `${line}\n`;
  }
  const rolls = (name, depth = 0) => {
    const body = scripts[name] ?? '';
    const checks = [...body.matchAll(/accuracycheck\s+\w+,\s*(\w+)/g)].map(m => m[1]);
    if (checks.some(c => c === 'ACC_CURR_MOVE')) return true;
    if (checks.length || depth > 4) return false;
    const next = body.match(/\bgoto (BattleScript_\w+)/)?.[1];
    return next && next !== 'BattleScript_MoveEnd' ? rolls(next, depth + 1) : false;
  };
  const out = new Set();
  for (const [, script, effect] of src.matchAll(/\.4byte (BattleScript_\w+)\s+@ (EFFECT_\w+)/g)) {
    if (!rolls(script)) out.add(effect);
  }
  return out;
}

// ─── Comparison ─────────────────────────────────────────────────────────────

/** Every field of our Gen `gen` data that does not match the decomp `row`, as `field ours≠decomp` strings. */
function mismatches(decomp, gen, row) {
  const def = getMoveDef(row.id, gen);
  if (!def) return ['missing'];
  const out = [];
  const check = (field, ok, ours, theirs) => {
    const key = `${gen}:${row.name}:${field}`;
    if (key in EXCEPTIONS) {
      if (ours !== EXCEPTIONS[key]) out.push(`${field} exception is stale (${ours})`);
      return;
    }
    if (!ok) out.push(`${field} ${ours}≠${theirs}`);
  };

  check('type', def.type === row.type, def.type, row.type);
  check('pp', def.pp === row.pp, def.pp, row.pp);

  const variablePower = row.power === 1 || STATIC_DAMAGE_EFFECTS.has(row.effect);
  check('power', variablePower ? def.power == null : (def.power ?? 0) === row.power, def.power, row.power);

  const noRoll = row.accuracy === 0 || decomp[gen].noRoll.has(row.effect)
    || (gen === 1 && NO_ACCURACY_TARGETS.has(def.target));
  check('accuracy', def.accuracy === row.accuracy || (def.accuracy == null && noRoll), def.accuracy, row.accuracy);

  if (row.power > 0) {
    const category = PHYSICAL_TYPES_GEN1_3.has(def.type) ? 'PHYSICAL' : 'SPECIAL';
    check('category', def.category === category, def.category, category);
  }
  return out;
}

/**
 * @typedef {object} DecompMoveRow
 * @property {number} id
 * @property {string} name   - decomp constant name ('THUNDER')
 * @property {string} effect - decomp effect constant
 * @property {number} power
 * @property {string} type
 * @property {number} accuracy
 * @property {number} pp
 */

/**
 * Read the decomp move tables.
 * @param {string} decompsDir - the folder holding pokered/, pokecrystal/ and pokeemerald/
 * @returns {null|{rows: Record<number, DecompMoveRow[]>, mismatches: function(number, DecompMoveRow): string[]}}
 *   null when a decomp file is missing
 */
export function loadDecompMoves(decompsDir) {
  if (!Object.values(FILES).every(f => fs.existsSync(path.join(decompsDir, f)))) return null;
  const read = key => fs.readFileSync(path.join(decompsDir, FILES[key]), 'utf8');
  const decomp = {
    1: { rows: readAsm(read, 'red'), noRoll: GEN1_NO_ROLL_EFFECTS },
    2: { rows: readAsm(read, 'crystal'), noRoll: new Set([...crystalNoRollEffects(read), 'EFFECT_ALWAYS_HIT']) },
    3: { rows: readEmerald(read), noRoll: new Set([...emeraldNoRollEffects(read), ...GEN3_ALWAYS_HIT_EFFECTS]) },
  };
  return {
    rows: { 1: decomp[1].rows, 2: decomp[2].rows, 3: decomp[3].rows },
    mismatches: (gen, row) => mismatches(decomp, gen, row),
  };
}
