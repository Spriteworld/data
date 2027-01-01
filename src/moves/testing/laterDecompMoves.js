import fs from 'fs';
import path from 'path';
import { getMoveDef } from '../moveDefs.js';
import { MOVE_TARGET as T } from '../targets.js';
import { normalizeMoveKey } from '../moveDefs.js';

/**
 * The Gen 4 and 5 decomp move files, and a field-by-field comparison of our move data with them
 * (Gens 1–3: decompMoves.js). Node only (reads files).
 *
 *   Gen 4: pokeplatinum res/moves/<move>/data.json
 *   Gen 5: pokebw2 res/moves/<move>/data.json
 *
 * How our data represents what the decomps store differently:
 * - power: null for status moves (decomp 0) and variable / fixed-damage moves (decomp 1).
 * - accuracy: null for a move that never rolls it (decomp 0, or above 100).
 * - effectChance: a guaranteed effect is 0 in one and 100 in the other, so those count as equal.
 * - target: the decomps have fewer kinds than we do (TARGETS).
 * - effect: the names differ, so what is compared is the grouping: see effectGroups.
 */

const DIRS = { 4: 'pokeplatinum/res/moves', 5: 'pokebw2/res/moves' };

/** Spellings the decomps keep from before Gen 6. */
const ALIASES = { visegrip: 'vice grip', hijumpkick: 'high jump kick', faintattack: 'feint attack', smellingsalt: 'smelling salts' };

/** Known differences, each with its reason. Key: `${move}:${field}` → our value. */
const EXCEPTIONS = {
  // The dex has no '???' type in use; Curse is kept Ghost (as in Gens 2–3). Gen 5 has it Ghost too.
  '4:curse:type': 'GHOST',
  // It turns into another move, whose category counts.
  '4:nature power:category': 'SPECIAL',
  '5:nature power:category': 'SPECIAL',
  // Our attrs hit twice / once per party member, and always crit, without the table's fields.
  '5:bonemerang:hits': '0-0',
  '5:beat up:hits': '0-0',
  '5:storm throw:critStage': 0,
  '5:frost breath:critStage': 0,
  // The decomps' label differs from who the move reaches.
  '4:conversion 2:target': T.NEAR_OTHER,
  '4:imprison:target': T.ENEMY_SIDE,
  '5:imprison:target': T.ENEMY_SIDE,
  '4:milk drink:target': T.USER_OR_NEAR_ALLY,
  '5:milk drink:target': T.USER_OR_NEAR_ALLY,
  '4:haze:target': T.USER,
  '5:haze:target': T.USER,
  '4:struggle:target': T.RANDOM_NEAR_ENEMY,
  '5:struggle:target': T.RANDOM_NEAR_ENEMY,
  '5:sleep talk:target': T.NEAR_ENEMY,
};

/** The decomps' target kinds → ours. */
const TARGETS = {
  RANGE_SINGLE_TARGET: [T.NEAR_OTHER, T.OTHER, T.CURSE],
  RANGE_ADJACENT_OPPONENTS: [T.ALL_NEAR_ENEMIES],
  RANGE_USER: [T.USER],
  RANGE_USER_OR_ALLY: [T.USER_OR_NEAR_ALLY],
  RANGE_USER_SIDE: [T.USER_SIDE, T.PARTY],
  RANGE_SINGLE_TARGET_SPECIAL: [T.USER, T.ATTACKER, T.NEAR_OTHER, T.NEAR_ENEMY],
  RANGE_ALL_ADJACENT: [T.ALL_NEAR_OTHERS],
  RANGE_FIELD: [T.BOTH_SIDES, T.ALL],
  RANGE_ALLY: [T.NEAR_ALLY],
  RANGE_RANDOM_OPPONENT: [T.RANDOM_NEAR_ENEMY],
  RANGE_SINGLE_TARGET_ME_FIRST: [T.NEAR_ENEMY],
  RANGE_OPPONENT_SIDE: [T.ENEMY_SIDE],
  MOVE_TARGET_SELECTED: [T.NEAR_OTHER, T.OTHER],
  MOVE_TARGET_ADJACENT_FOES: [T.ALL_NEAR_ENEMIES],
  MOVE_TARGET_USER: [T.USER],
  MOVE_TARGET_USER_OR_ALLY: [T.USER_OR_NEAR_ALLY],
  MOVE_TARGET_USER_PARTY: [T.PARTY],
  MOVE_TARGET_ALL_ADJACENT: [T.ALL_NEAR_OTHERS],
  MOVE_TARGET_DEPENDS: [T.ATTACKER, T.CURSE, T.NEAR_OTHER],
  MOVE_TARGET_FIELD: [T.BOTH_SIDES],
  MOVE_TARGET_ALL: [T.ALL],
  MOVE_TARGET_ALLY: [T.NEAR_ALLY],
  MOVE_TARGET_USER_SIDE: [T.USER_SIDE],
  MOVE_TARGET_FOE: [T.NEAR_ENEMY],
  MOVE_TARGET_RANDOM_FOE: [T.RANDOM_NEAR_ENEMY],
  MOVE_TARGET_FOE_SIDE: [T.ENEMY_SIDE],
};

/** Our flag → the decomp's name for it. The flags missing here aren't in that game's table. */
const FLAGS = {
  4: {
    CONTACT: 'MAKES_CONTACT', PROTECT: 'CAN_PROTECT', MIRROR_MOVE: 'CAN_MIRROR_MOVE',
    MAGIC_COAT: 'CAN_MAGIC_COAT', SNATCH: 'CAN_SNATCH', KINGS_ROCK: 'TRIGGERS_KINGS_ROCK',
  },
  5: {
    CONTACT: 'CONTACT', PROTECT: 'PROTECT', MIRROR_MOVE: 'MIRROR_MOVE', MAGIC_COAT: 'REFLECTABLE',
    SNATCH: 'SNATCH', SOUND: 'SOUND', PUNCH: 'PUNCH',
  },
};

/** One data.json, in our terms (Gen 4 `chance`, Gen 5 `chance` / `critStage` / `hits`). */
function readRow(json, gen) {
  const row = {
    name: json.name,
    type: json.type.replace('TYPE_', ''),
    category: (json.class ?? json.category).replace(/^(CLASS|MOVE_CATEGORY)_/, ''),
    power: json.power,
    accuracy: json.accuracy > 100 ? 0 : json.accuracy,
    pp: json.pp,
    priority: json.priority,
    target: json.range ?? json.target,
    flags: json.flags.map(f => f.replace('MOVE_FLAG_', '')),
    effect: (json.effect.type ?? json.effect).replace('BATTLE_EFFECT_', ''),
  };
  if (gen === 4) return { ...row, chance: json.effect.chance };
  return {
    ...row,
    chance: json.flinch_chance || json.inflicts.chance || Math.max(0, ...json.stat_changes.map(s => s.chance ?? 0)),
    critStage: json.crit_stage,
    hits: `${json.hits.min}-${json.hits.max}`,
  };
}

/**
 * Our effect names that do the same thing: the priority, crit stage and accuracy that set the
 * first ones apart are fields of their own (checked above), and the rest are per-move names.
 */
const SAME_EFFECT = {
  ALWAYS_HIT: 'HIT', HIGH_CRITICAL: 'HIT', QUICK_ATTACK: 'HIT', POISON_TAIL: 'POISON_HIT', THAW_HIT: 'BURN_HIT',
  MORNING_SUN: 'SYNTHESIS', MOONLIGHT: 'SYNTHESIS', SOFTBOILED: 'RESTORE_HP', BULLDOZE: 'SPEED_DOWN_HIT',
};

const defOf = (row, gen) => getMoveDef(ALIASES[normalizeMoveKey(row.name)] ?? row.name, gen);

/** Every field of our Gen `gen` data that does not match the decomp `row`, as `field ours≠decomp` strings. */
function mismatches(gen, row) {
  const def = defOf(row, gen);
  if (!def) return ['missing'];
  const out = [];
  const check = (field, ours, theirs, ok = ours === theirs) => {
    const key = `${gen}:${def.name}:${field}`;
    if (key in EXCEPTIONS) {
      if (ok || ours !== EXCEPTIONS[key]) out.push(`${field} exception is stale (${ours})`);
      return;
    }
    if (!ok) out.push(`${field} ${ours}≠${theirs}`);
  };
  check('type', def.type, row.type);
  check('category', def.category, row.category);
  check('power', def.power ?? 0, row.power === 1 ? 0 : row.power);
  check('accuracy', def.accuracy ?? 0, row.accuracy);
  check('pp', def.pp, row.pp);
  check('priority', def.priority ?? 0, row.priority);
  check('chance', def.effectChance ?? 0, row.chance, (def.effectChance ?? 0) % 100 === row.chance % 100);
  check('target', def.target, row.target, (TARGETS[row.target] ?? []).includes(def.target));
  for (const [ours, theirs] of Object.entries(FLAGS[gen])) check(`flag ${ours}`, def.flags.includes(ours), row.flags.includes(theirs));
  if (gen === 5) {
    check('critStage', def.critStage ?? 0, row.critStage);
    check('hits', def.multiHit ? `${def.multiHit.minHits}-${def.multiHit.maxHits}` : '0-0', row.hits);
  }
  return out;
}

/**
 * The effect names can't be compared, but the grouping can: moves the decomp gives one effect
 * should have one effect in ours too (status and damaging moves apart: Gen 5 names String Shot
 * and Electroweb alike).
 * @returns {Record<string, string[]>} decomp effect → our effects, where there is more than one
 */
function effectGroups(gen, rows) {
  const groups = {};
  for (const row of rows) {
    const def = defOf(row, gen);
    const effect = SAME_EFFECT[def?.effect] ?? def?.effect ?? 'none';
    const group = (groups[`${row.effect}${row.category === 'STATUS' ? ' (status)' : ''}`] ??= {});
    (group[effect] ??= []).push(def?.name ?? row.name);
  }
  return Object.fromEntries(Object.entries(groups)
    .filter(([, ours]) => Object.keys(ours).length > 1)
    .map(([effect, ours]) => [effect, Object.entries(ours).map(([e, names]) => `${e}: ${names.sort().join(', ')}`).sort()]));
}

/**
 * Read a Gen 4 or 5 decomp's move files.
 * @param {string} decompsDir - the folder holding pokeplatinum/ and pokebw2/
 * @param {4|5} gen
 * @returns {null|{rows: object[], mismatches: function(object): string[], effectGroups: function(): Record<string, string[]>}}
 *   null when the decomp is missing
 */
export function loadLaterDecompMoves(decompsDir, gen) {
  const dir = path.join(decompsDir, DIRS[gen]);
  if (!fs.existsSync(dir)) return null;
  const rows = fs.readdirSync(dir)
    .filter(d => !/^(-|none$)/i.test(d) && fs.existsSync(path.join(dir, d, 'data.json')))
    .map(d => readRow(JSON.parse(fs.readFileSync(path.join(dir, d, 'data.json'), 'utf8')), gen));
  if (!rows.length) return null;
  return { rows, mismatches: row => mismatches(gen, row), effectGroups: () => effectGroups(gen, rows) };
}
