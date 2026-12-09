import { movesForGen, LAST_MOVE_GEN } from './moveLists.js';
import { PHYSICAL_TYPES_GEN1_3, genNumber } from '../mechanics/util.js';
import { feature, dataFeatureKey } from '../mechanics/features.js';
import { getEffectAttrs } from './attrs/effectAttrs.js';

/**
 * @typedef {object} MoveDef
 * @property {number}   id
 * @property {string}   name
 * @property {string}   type
 * @property {string}   category       - Effective category for the generation (by type without the physicalSpecialSplit feature: Gen 1–3)
 * @property {number|null} power
 * @property {number|null} accuracy    - null = never misses
 * @property {number}   pp
 * @property {number}   priority
 * @property {string}   target         - MOVE_TARGET key
 * @property {string[]} flags          - MOVE_FLAG keys
 * @property {number}   critStage
 * @property {string|null} effect      - Battle effect name (pokeemerald vocabulary)
 * @property {number}   effectChance
 * @property {number}   [effectThreshold]
 * @property {object|null} multiHit
 * @property {object|null} multiTurn
 * @property {ReadonlyArray<object>|null} attrs - MoveAttr v2 list from the move's effect (null = effect not mapped yet)
 * @property {true|false|'partial'} implemented
 * @property {number}   generation
 * @property {object}   instance       - The underlying Move instance (legacy API)
 */

/**
 * Normalised lookup key for a move name: 'Vice Grip', 'vice-grip', 'VICE_GRIP' → 'vicegrip'.
 * @param {string} name
 */
export const normalizeMoveKey = name => String(name).toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Other names a move is known by (renames across games and in Pokémon Showdown) → the
 * normalised key of the name data uses.
 */
export const MOVE_NAME_ALIASES = Object.freeze({
  visegrip: 'vicegrip',
  hijumpkick: 'highjumpkick',
  faintattack: 'feintattack',
  smellingsalt: 'smellingsalts',
});

const indexes = new Map();
function indexFor(gen) {
  if (!indexes.has(gen)) {
    const byId = new Map();
    const byName = new Map();
    for (const m of movesForGen(gen)) {
      if (!m) continue;
      byId.set(m.id, m);
      byName.set(normalizeMoveKey(m.name), m);
    }
    indexes.set(gen, { byId, byName, defs: new Map() });
  }
  return indexes.get(gen);
}

/**
 * Battle definition of a move in a generation, read from that generation's Move instance
 * (moveLists.js: the moveTable.js row plus the generation's genOverrides.js entry).
 * Returns null when the move does not exist in that generation.
 *
 * @param {number|string} idOrName
 * @param {number|object} [generation=3]
 * @returns {MoveDef|null}
 */
export function getMoveDef(idOrName, generation = 3) {
  const gen = Math.max(1, Math.min(genNumber(generation), LAST_MOVE_GEN));
  const idx = indexFor(gen);
  let move;
  if (typeof idOrName === 'number') move = idx.byId.get(idOrName);
  else {
    const key = normalizeMoveKey(idOrName);
    move = idx.byName.get(key) ?? idx.byName.get(MOVE_NAME_ALIASES[key]);
  }
  if (!move) return null;
  // Battle features that change a def (battle-pr/docs/BattleFeatures.md) get their own cache.
  const fkey = dataFeatureKey(generation);
  const cacheKey = fkey === dataFeatureKey(gen) ? move.id : `${fkey}|${move.id}`;
  if (idx.defs.has(cacheKey)) return idx.defs.get(cacheKey);

  let type = move.type;
  // typeChart battle feature. 'modern': moves take their Gen 6 Fairy typing (Charm, Sweet Kiss,
  // Moonlight). 'gen1' / 'gen2': Fairy moves take their Gen 5 typing (Normal for moves new in Gen 6).
  const fairy = feature(generation, 'typeChart') === 'modern';
  if (fairy && type !== 'FAIRY' && gen < 6) {
    if (getMoveDef(move.id, 6)?.type === 'FAIRY') type = 'FAIRY';
  } else if (!fairy && type === 'FAIRY') {
    type = getMoveDef(move.id, 5)?.type ?? 'NORMAL';
  }
  let category = move.category;
  // The split with a Gen 1–3 list: the move's own category, from the Gen 4 list (those lists store it by type).
  if (gen <= 3 && category !== 'STATUS' && feature(generation, 'physicalSpecialSplit')) {
    category = getMoveDef(move.id, 4)?.category ?? category;
  }
  if (!feature(generation, 'physicalSpecialSplit') && category !== 'STATUS') {
    category = PHYSICAL_TYPES_GEN1_3.has(type) ? 'PHYSICAL' : 'SPECIAL';
  }

  const def = Object.freeze({
    id: move.id,
    name: move.name,
    type,
    category,
    power: move.power,
    accuracy: move.accuracy,
    pp: move.pp,
    priority: move.priority,
    target: move.target,
    flags: Object.freeze([...move.flags]),
    critStage: move.critStage,
    effect: move.effect,
    effectChance: move.effectChance,
    ...(move.effectThreshold !== null ? { effectThreshold: move.effectThreshold } : {}),
    multiHit: move.multiHit,
    multiTurn: move.multiTurn,
    attrs: getEffectAttrs(move, gen),
    implemented: move.implemented,
    generation: gen,
    instance: move,
  });
  idx.defs.set(cacheKey, def);
  return def;
}

/**
 * All move definitions for a generation, in id order.
 * @param {number|object} [generation=3]
 * @returns {MoveDef[]}
 */
export function getAllMoveDefs(generation = 3) {
  const gen = Math.max(1, Math.min(genNumber(generation), LAST_MOVE_GEN));
  return [...indexFor(gen).byId.keys()].sort((a, b) => a - b).map(id => getMoveDef(id, gen));
}
