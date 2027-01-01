#!/usr/bin/env node
/**
 * Writes move battle data into the move tables (src/moves/moveTable.js, src/moves/genOverrides.js).
 *
 *   node scripts/gen-moves.mjs [decompsDir] [pokerogueDir]
 *
 * decompsDir defaults to decomps/ (git submodules), pokerogueDir to ../../pokerogue.dev.xlink.cybershade.org.
 *
 * Model: each moveTable.js row holds the move's LATEST-generation values; GEN_OVERRIDES[gen][id]
 * in genOverrides.js holds only the fields that differ in that generation (against the row).
 *
 * Generated fields: target, flags, priority, critStage, effect, effectChance,
 * effectThreshold. Everything else in the two files is hand-maintained, and kept.
 *   - moveTable.js: each row's generated fields are set to the base values.
 *   - genOverrides.js gen 1–3: each entry's generated fields are replaced by the
 *     difference from the base; hand fields (type, category, power, accuracy, pp) are kept.
 *   - gen 4–8 overrides are not touched: they are hand-maintained (moves/decompMoves.test.js checks
 *     Gens 4 and 5 against pokeplatinum and pokebw2).
 * Both files are re-emitted in one canonical format (scripts/lib/moveFile.mjs).
 *
 * Sources:
 *   Base (latest gen) — PokeRogue src/data/moves/move.ts: target, priority,
 *           effectChance, critStage (HighCritAttr), flags (contact, protect,
 *           sound, punch, bite, pulse, slice, ballbomb, powder, dance, wind,
 *           magic coat = reflectable, ignore substitute).
 *           MIRROR_MOVE / SNATCH / KINGS_ROCK flags and `effect` come from
 *           pokeemerald (PokeRogue has no such data). `effect` uses the
 *           pokeemerald effect vocabulary; moves added after Gen 3 keep their row's.
 *   Gen 3 — pokeemerald src/data/battle_moves.h (effect, target, priority, flags,
 *           secondaryEffectChance) + src/battle_util.c sSoundMovesTable.
 *   Gen 2 — pokecrystal data/moves/moves.asm (effect, effect chance),
 *           data/moves/effects_priorities.asm, data/moves/critical_hit_moves.asm.
 *   Gen 1 — pokered data/moves/moves.asm, data/battle/critical_hit_moves.asm;
 *           effect chances and priorities from engine/battle/{effects,core}.asm.
 *   Gen 1/2 effect names are mapped onto the pokeemerald vocabulary (each
 *   decomp effect → the pokeemerald effect most of its moves have), so an
 *   effect override only appears where the behaviour really differs.
 *   Gen 1/2 have no target or flag data; they borrow the Gen 3 target and the
 *   CONTACT / PROTECT (+ SOUND in Gen 2) flags, so those are diffed too.
 *   OTHER (reaches any battler, not only adjacent ones: triples) — PokeRogue has no
 *           such target, so ANY_TARGET lists Pokémon Showdown's `target: "any"` moves
 *           (data/moves.ts). pokeemerald's MOVE_TARGET_SELECTED doesn't tell the two
 *           apart, so an older generation never overrides OTHER with NEAR_OTHER.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadMoveTable, loadGenOverrides, writeMoveTable, writeGenOverrides, compactRow } from './lib/moveFile.mjs';

/** Whether a table row's move exists in a generation (same rule as src/moves/moveLists.js). */
const moveInGen = (row, gen) => row.gen <= gen && !(row.removedIn <= gen);

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const decomps = path.resolve(process.argv[2] ?? path.join(root, 'decomps'));
const pokerogue = path.resolve(process.argv[3] ?? path.join(root, '..', '..', 'pokerogue.dev.xlink.cybershade.org'));

const read = p => fs.readFileSync(path.join(decomps, p), 'utf8');


// ─── Gen 3 ──────────────────────────────────────────────────────────────────
const TARGET_MAP = {
  MOVE_TARGET_SELECTED: 'NEAR_OTHER',
  MOVE_TARGET_DEPENDS: 'ATTACKER',
  MOVE_TARGET_USER_OR_SELECTED: 'CURSE',
  MOVE_TARGET_RANDOM: 'RANDOM_NEAR_ENEMY',
  MOVE_TARGET_BOTH: 'ALL_NEAR_ENEMIES',
  MOVE_TARGET_USER: 'USER',
  MOVE_TARGET_FOES_AND_ALLY: 'ALL_NEAR_OTHERS',
  MOVE_TARGET_OPPONENTS_FIELD: 'ENEMY_SIDE',
};
const FLAG_MAP = {
  FLAG_MAKES_CONTACT: 'CONTACT',
  FLAG_PROTECT_AFFECTED: 'PROTECT',
  FLAG_MAGIC_COAT_AFFECTED: 'MAGIC_COAT',
  FLAG_SNATCH_AFFECTED: 'SNATCH',
  FLAG_MIRROR_MOVE_AFFECTED: 'MIRROR_MOVE',
  FLAG_KINGS_ROCK_AFFECTED: 'KINGS_ROCK',
};
const HIGH_CRIT_EFFECTS_G3 = new Set(['HIGH_CRITICAL', 'SKY_ATTACK', 'BLAZE_KICK', 'POISON_TAIL']);

function parseGen3() {
  const src = read('pokeemerald/src/data/battle_moves.h');
  const sound = new Set(
    (read('pokeemerald/src/battle_util.c').match(/sSoundMovesTable\[\] =\s*\{([^}]*)\}/)[1])
      .match(/MOVE_[A-Z0-9_]+/g),
  );
  const rows = [];
  const re = /\[(MOVE_[A-Z0-9_]+)\]\s*=\s*\{([^}]*)\}/g;
  let m;
  let id = 0;
  while ((m = re.exec(src))) {
    const [, constName, body] = m;
    const field = k => (body.match(new RegExp(`\\.${k}\\s*=\\s*([^,\\n]+)`)) ?? [])[1]?.trim();
    const effect = field('effect').replace(/^EFFECT_/, '');
    const flagsRaw = field('flags');
    const flags = flagsRaw === '0' ? [] : flagsRaw.split('|').map(f => FLAG_MAP[f.trim()]).filter(Boolean);
    if (sound.has(constName)) flags.push('SOUND');
    rows.push({
      id: id++,
      const: constName.replace(/^MOVE_/, ''),
      effect,
      target: TARGET_MAP[field('target')],
      priority: Number(field('priority')),
      effectChance: Number(field('secondaryEffectChance')),
      critStage: HIGH_CRIT_EFFECTS_G3.has(effect) ? 1 : 0,
      flags,
    });
  }
  return rows.filter(r => r.id > 0);
}

// ─── Gen 2 ──────────────────────────────────────────────────────────────────
function parseGen2(gen3ById) {
  const moves = read('pokecrystal/data/moves/moves.asm');
  const prio = Object.fromEntries(
    [...read('pokecrystal/data/moves/effects_priorities.asm').matchAll(/db (EFFECT_[A-Z_]+),\s*(\d+)/g)]
      .map(([, e, p]) => [e.replace(/^EFFECT_/, ''), Number(p) - 1]), // crystal's neutral priority is 1
  );
  const crit = new Set(
    [...read('pokecrystal/data/moves/critical_hit_moves.asm').matchAll(/db ([A-Z_]+)/g)].map(x => x[1]),
  );
  const rows = [];
  let id = 1;
  for (const [, c, e, , , , , chance] of moves.matchAll(
    /^\tmove ([A-Z0-9_]+),\s*(EFFECT_[A-Z0-9_]+),\s*(\d+),\s*([A-Z_]+),\s*(\d+),\s*(\d+),\s*(\d+)/gm,
  )) {
    const effect = e.replace(/^EFFECT_/, '');
    const g3 = gen3ById.get(id);
    rows.push({
      id,
      const: c,
      effect,
      target: g3?.target ?? 'NEAR_OTHER',
      priority: prio[effect] ?? 0,
      effectChance: Number(chance),
      effectThreshold: Math.floor((Number(chance) * 255) / 100), // `percent` macro; hit if rand(256) < it
      critStage: crit.has(c) ? 1 : 0,
      flags: (g3?.flags ?? []).filter(f => f === 'CONTACT' || f === 'PROTECT' || f === 'SOUND'),
    });
    id++;
  }
  return rows;
}

// ─── Gen 1 ──────────────────────────────────────────────────────────────────
// pokered encodes secondary-effect chances in the effect itself
// (engine/battle/effects.asm). [percent, threshold out of 256]; hit if rand(256) < threshold.
const GEN1_EFFECT_CHANCE = {
  POISON_SIDE_EFFECT1: [20, 52], POISON_SIDE_EFFECT2: [40, 103], TWINEEDLE_EFFECT: [20, 52],
  BURN_SIDE_EFFECT1: [10, 26], BURN_SIDE_EFFECT2: [30, 77],
  FREEZE_SIDE_EFFECT1: [10, 26], FREEZE_SIDE_EFFECT2: [30, 77],
  PARALYZE_SIDE_EFFECT1: [10, 26], PARALYZE_SIDE_EFFECT2: [30, 77],
  FLINCH_SIDE_EFFECT1: [10, 26], FLINCH_SIDE_EFFECT2: [30, 77],
  ATTACK_DOWN_SIDE_EFFECT: [33, 85], DEFENSE_DOWN_SIDE_EFFECT: [33, 85],
  SPEED_DOWN_SIDE_EFFECT: [33, 85], SPECIAL_DOWN_SIDE_EFFECT: [33, 85],
  CONFUSION_SIDE_EFFECT: [10, 25],
};
// Priority is hard-coded by move in pokered engine/battle/core.asm.
const GEN1_PRIORITY = { QUICK_ATTACK: 1, COUNTER: -1 };
// Gen 1 moves whose target is not the Gen 3 one: pokered ConversionEffect copies the foe's types.
const GEN1_TARGET = { CONVERSION: 'NEAR_OTHER' };

function parseGen1(gen3ById) {
  const src = read('pokered/data/moves/moves.asm');
  const crit = new Set(
    [...read('pokered/data/battle/critical_hit_moves.asm').matchAll(/db ([A-Z_]+)/g)].map(x => x[1]),
  );
  const rows = [];
  let id = 1;
  for (const [, c, effect] of src.matchAll(/^\tmove ([A-Z0-9_]+),\s*([A-Z0-9_]+),/gm)) {
    const g3 = gen3ById.get(id);
    const [effectChance, effectThreshold] = GEN1_EFFECT_CHANCE[effect] ?? [0, 0];
    rows.push({
      id,
      const: c,
      effect,
      target: GEN1_TARGET[c] ?? g3?.target ?? 'NEAR_OTHER',
      priority: GEN1_PRIORITY[c] ?? 0,
      effectChance,
      effectThreshold,
      critStage: crit.has(c) ? 1 : 0,
      flags: (g3?.flags ?? []).filter(f => f === 'CONTACT' || f === 'PROTECT'),
    });
    id++;
  }
  return rows;
}


// ─── Base: PokeRogue (latest gen) ───────────────────────────────────────────
const PR_FLAG_METHODS = {
  soundBased: 'SOUND', punchingMove: 'PUNCH', bitingMove: 'BITE', pulseMove: 'PULSE',
  slicingMove: 'SLICE', ballBombMove: 'BALLBOMB', powderMove: 'POWDER', danceMove: 'DANCE',
  windMove: 'WIND', reflectable: 'MAGIC_COAT', ignoresSubstitute: 'IGNORE_SUBSTITUTE',
};
/** Flags only pokeemerald knows; carried into the base unchanged. */
const EMERALD_ONLY_FLAGS = ['MIRROR_MOVE', 'SNATCH', 'KINGS_ROCK'];
const FLAG_ORDER = ['CONTACT', 'PROTECT', 'MAGIC_COAT', 'SNATCH', 'MIRROR_MOVE', 'KINGS_ROCK', 'SOUND',
  'PUNCH', 'BITE', 'BALLBOMB', 'POWDER', 'PULSE', 'DANCE', 'WIND', 'SLICE', 'IGNORE_SUBSTITUTE'];
const sortFlags = flags => [...new Set(flags)].sort((a, b) => FLAG_ORDER.indexOf(a) - FLAG_ORDER.indexOf(b));

function parsePokeRogue() {
  // Strip block comments: PokeRogue comments out the Max / G-Max moves in both files.
  const prRead = p => fs.readFileSync(path.join(pokerogue, p), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const ids = new Map();
  let n = 0;
  for (const [, name] of prRead('src/enums/move-id.ts').matchAll(/^\s{2}([A-Z0-9_]+),/gm)) ids.set(name, n++);
  const src = prRead('src/data/moves/move.ts');
  const startRe = /^\s+new (AttackMove|StatusMove|SelfStatusMove|ChargingAttackMove|ChargingSelfStatusMove)\(MoveId\.([A-Z0-9_]+),([^)]*)\)/gm;
  const starts = [...src.matchAll(startRe)];
  const out = new Map();
  starts.forEach((m, i) => {
    const [, kind, name, rest] = m;
    const chunk = src.slice(m.index, starts[i + 1]?.index ?? src.length);
    const args = rest.split(',').map(s => s.trim());
    const attack = kind.includes('Attack');
    // AttackMove: type, category, power, acc, pp, chance, priority, gen; StatusMove: type, acc, pp, chance, priority, gen
    const [chance, priority] = attack ? [args[5], args[6]] : [args[3], args[4]];
    const category = attack ? args[1].replace('MoveCategory.', '') : 'STATUS';
    let target = kind.includes('SelfStatus') ? 'USER' : 'NEAR_OTHER';
    const flags = new Set();
    if (target === 'USER') flags.add('IGNORE_PROTECT');
    if (category === 'PHYSICAL') flags.add('CONTACT');
    for (const [, method, arg] of chunk.matchAll(/^\s+\.(\w+)\(([^)]*)\)/gm)) {
      if (method === 'target') target = arg.replace('MoveTarget.', '').trim();
      else if (method === 'makesContact') { if (arg.trim() === 'false') flags.delete('CONTACT'); else flags.add('CONTACT'); }
      else if (method === 'ignoresProtect') flags.add('IGNORE_PROTECT');
      else if (PR_FLAG_METHODS[method]) flags.add(PR_FLAG_METHODS[method]);
    }
    const critStage = /^\s+\.attr\(HighCritAttr\b/m.test(chunk) ? 1 : 0;
    const finalFlags = [...flags].filter(f => f !== 'IGNORE_PROTECT');
    if (!flags.has('IGNORE_PROTECT')) finalFlags.push('PROTECT');
    const id = ids.get(name);
    if (id === undefined) throw new Error(`PokeRogue MoveId.${name} not in enum`);
    out.set(id, {
      target,
      priority: Number(priority),
      effectChance: Math.max(0, Number(chance)),
      critStage,
      flags: finalFlags,
    });
  });
  return out;
}

// ─── Merge ──────────────────────────────────────────────────────────────────
const g3 = parseGen3();
const g3ById = new Map(g3.map(r => [r.id, r]));
const g2ById = new Map(parseGen2(g3ById).map(r => [r.id, r]));
const g1ById = new Map(parseGen1(g3ById).map(r => [r.id, r]));
const pr = parsePokeRogue();

/** Moves that reach any battler in a triple (Showdown `target: "any"`), by move id. */
const ANY_TARGET = new Set([
  16, 17, 19, 64, 65, 143, 177, 332, 340, 352, // Gust … Water Pulse (Gen 1–3)
  365, 396, 399, 403, 406, 413, 448, 505, 507, 512, 542, 560, 613, 620,
]);

/** Base (latest gen) value per move id. */
function baseFor(id, row = null) {
  const p = pr.get(id);
  const e = g3ById.get(id);
  if (!p) throw new Error(`move ${id} missing from PokeRogue`);
  return {
    target: ANY_TARGET.has(id) && p.target === 'NEAR_OTHER' ? 'OTHER' : p.target,
    flags: sortFlags([...p.flags, ...(e?.flags ?? row?.flags ?? []).filter(f => EMERALD_ONLY_FLAGS.includes(f))]),
    priority: p.priority,
    critStage: p.critStage,
    // Moves added after Gen 3 keep the effect, effect chance and Emerald-style flags of their row (hand-maintained).
    effect: e?.effect ?? row?.effect ?? null,
    effectChance: e ? p.effectChance : row?.effectChance ?? p.effectChance,
    effectThreshold: null,
  };
}

/** decomp effect name → most common pokeemerald effect among its moves. */
function effectMap(byId) {
  const votes = new Map();
  for (const [id, r] of byId) {
    const target = g3ById.get(id)?.effect;
    if (!target) continue;
    if (!votes.has(r.effect)) votes.set(r.effect, new Map());
    const v = votes.get(r.effect);
    v.set(target, (v.get(target) ?? 0) + 1);
  }
  const map = new Map();
  for (const [eff, v] of votes) map.set(eff, [...v].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0]);
  return map;
}
const g1Effects = effectMap(g1ById);
const g2Effects = effectMap(g2ById);

/** Gen value per move id, or null; only the fields that gen's decomp knows. */
function genValue(gen, id) {
  if (gen === 3) {
    const r = g3ById.get(id);
    if (!r) return null;
    return {
      target: r.target, flags: r.flags, priority: r.priority, critStage: r.critStage,
      effect: r.effect, effectChance: r.effectChance, effectThreshold: null,
    };
  }
  const r = (gen === 1 ? g1ById : g2ById).get(id);
  if (!r) return null;
  return {
    target: r.target, flags: r.flags, priority: r.priority, critStage: r.critStage,
    effect: (gen === 1 ? g1Effects : g2Effects).get(r.effect) ?? r.effect,
    effectChance: r.effectChance, effectThreshold: r.effectThreshold || null,
  };
}

/**
 * Flags each gen's data decides; other base flags pass through unchanged.
 * Gen 1/2 borrow CONTACT/PROTECT (and SOUND for Gen 2) from Gen 3.
 */
const TRACKED = {
  1: new Set(['CONTACT', 'PROTECT']),
  2: new Set(['CONTACT', 'PROTECT', 'SOUND']),
  3: new Set(['CONTACT', 'PROTECT', 'MAGIC_COAT', 'SNATCH', 'MIRROR_MOVE', 'KINGS_ROCK', 'SOUND']),
};

function diff(gen, base, val) {
  const out = {};
  if (!val) return out;
  for (const k of Object.keys(val)) {
    let v = val[k];
    if (k === 'flags') v = sortFlags([...base.flags.filter(f => !TRACKED[gen].has(f)), ...v]);
    if (k === 'target' && v === 'NEAR_OTHER' && base.target === 'OTHER') continue; // see ANY_TARGET
    if (JSON.stringify(v) !== JSON.stringify(base[k])) out[k] = v;
  }
  return out;
}

// ─── Write ──────────────────────────────────────────────────────────────────
const GEN_KEYS = ['target', 'flags', 'priority', 'critStage', 'effect', 'effectChance', 'effectThreshold'];

// Table: each row's generated keys become the base values (writeMoveTable drops defaults).
const table = loadMoveTable();
let rowCount = 0;
for (const row of table) {
  if (!pr.has(row.id)) throw new Error(`move ${row.id} (${row.name}) missing from PokeRogue`);
  const before = JSON.stringify(compactRow(row));
  Object.assign(row, baseFor(row.id, row));
  if (JSON.stringify(compactRow(row)) !== before) rowCount++;
}
writeMoveTable(table);
console.log(`moveTable.js: ${rowCount} rows updated (${table.length} moves)`);

// Gen 1–3 overrides: generated keys are replaced, hand keys (type, category, power, accuracy, pp) kept.
const overrides = loadGenOverrides();
for (const gen of [1, 2, 3]) {
  const byId = overrides[gen] ?? (overrides[gen] = {});
  let count = 0;
  for (const row of table.filter(r => moveInGen(r, gen))) {
    const hand = Object.fromEntries(Object.entries(byId[row.id] ?? {}).filter(([k]) => !GEN_KEYS.includes(k)));
    const generated = diff(gen, baseFor(row.id, row), genValue(gen, row.id));
    if (Object.keys(generated).length) count++;
    const entry = { ...hand, ...generated };
    if (Object.keys(entry).length) byId[row.id] = entry; else delete byId[row.id];
  }
  console.log(`gen ${gen}: ${count} moves with generated overrides`);
}
writeGenOverrides(overrides, new Map(table.map(r => [r.id, r.name])));
