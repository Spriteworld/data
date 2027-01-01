import { genNumber } from './util.js';

/**
 * Battle features: single rules a world can change without changing the generation
 * (pokeemerald-expansion's B_* config defines). Each has a default per generation, so a
 * battle with no overrides is the plain generation. See battle/docs/BattleFeatures.md.
 *
 * The features are the only switch for what they cover: code reads the feature, never the
 * generation, so any value works in any generation (abilities in Gen 2, the modern type chart in Gen 1).
 *
 * @typedef {object} BattleFeature
 * @property {Array<boolean|number|string>} [values] - The values it takes (a list feature)
 * @property {[number, number]} [range] - Or, for a number feature, the lowest and highest value it takes
 * @property {function(number): (boolean|number|string)} default
 * @property {string} description
 */

/** @type {Object.<string, BattleFeature>} */
export const BATTLE_FEATURES = Object.freeze({
  physicalSpecialSplit: {
    values: [true, false], default: gen => gen >= 4,
    description: 'Physical or special by the move\'s category instead of its type',
  },
  critStages: {
    values: ['gen1', 'gen2', 'gen3', 'gen6', 'gen7'],
    default: gen => (gen >= 7 ? 'gen7' : gen === 6 ? 'gen6' : gen >= 3 ? 'gen3' : `gen${Math.max(gen, 1)}`),
    description: 'Critical-hit chance: gen1 by base Speed; gen2, gen3, gen6, gen7 by stage tables',
  },
  typeChart: {
    values: ['gen1', 'gen2', 'modern'],
    default: gen => (gen >= 6 ? 'modern' : gen >= 2 ? 'gen2' : 'gen1'),
    description: 'gen1: the Gen 1 chart; gen2: the Gen 2–5 chart (Steel, Dark); modern: the Gen 6+ chart with Fairy and Fairy typings',
  },
  abilities: {
    values: [true, false], default: gen => gen >= 3,
    description: 'Pokémon have abilities',
  },
  heldItems: {
    values: [true, false], default: gen => gen >= 2,
    description: 'Held items work in battle',
  },
  terastallization: {
    values: [true, false], default: gen => gen >= 9,
    description: 'Terastallization: once a battle, a Pokémon with a Tera type can change into it as it chooses a move '
      + '(its types become the Tera type; Stellar keeps them), with Tera STAB and the 60-power floor (mechanics/tera.js)',
  },
  retargetFaintedTargets: {
    values: [true, false], default: () => true,
    description: 'A one-target move whose target fainted: true hits another foe, false fails',
  },
  criticalCapture: {
    values: [true, false], default: gen => gen >= 5,
    description: 'Critical captures',
  },
  catchExp: {
    values: [true, false], default: gen => gen >= 6,
    description: 'EXP for catching a Pokémon',
  },
  expShare: {
    values: ['hold-item', 'key-item', 'toggle', 'always-on'],
    default: gen => (gen >= 8 ? 'always-on' : gen >= 6 ? 'key-item' : 'hold-item'),
    description: 'Exp. Share: hold-item (held, splits the EXP); key-item (party-wide while the key item is in the bag and switched on); toggle (party-wide while switched on, no item); always-on (party-wide)',
  },
  badgeBoosts: {
    values: ['gen1', 'gen2', 'gen3', 'none'],
    default: gen => (gen >= 4 ? 'none' : `gen${Math.max(gen, 1)}`),
    description: 'Badge stat boosts for the player\'s Pokémon (from player.badges): gen1 / gen2 ×9/8 on the staged stat, gen3 ×1.1, each with its own badge-to-stat table; none: off',
  },
  pickupTable: {
    values: ['emerald', 'frlg'],
    default: () => 'emerald',
    description: 'Items Pickup finds after a win: emerald (by level, with rare rolls) or frlg (berries, one table)',
  },
  blackoutMoney: {
    values: ['half', 'badges'],
    default: gen => (gen >= 4 ? 'badges' : 'half'),
    description: 'Money lost on a blackout (charged by the game): half (half the money; Gen 1–3, RSE) or badges (highest level × the badge-count table; FRLG, Gen 4+)',
  },
  canTrainerMonBeShiny: {
    values: [true, false], default: () => false,
    description: 'Trainer Pokémon can be shiny at the normal odds (the games never allow it: pokeemerald OT_ID_RANDOM_NO_SHINY). A team entry marked shiny is shiny either way',
  },
  shinyRate: {
    values: [8192, 4096, 1365, 512],
    default: gen => (gen >= 6 ? 4096 : 8192),
    description: 'A Pokémon is shiny 1 time in this many (Gen 3+; Gen 2 works it out from the DVs): 8192 (Gen 3–5), 4096 (Gen 6+), 1365 (Shiny Charm, Gen 6+), 512 (Shiny Charm and Masuda method, Gen 6+)',
  },
  // ─── useModern*: true = the modern rule; false = the generation's own (the last older rule from the modern gen on)
  useModernCritMultiplier: {
    values: [true, false], default: gen => gen >= 6,
    description: 'A critical hit does ×1.5 instead of ×2',
  },
  useModernSpreadMultiplier: {
    values: [true, false], default: gen => gen >= 4,
    description: 'A spread move with two or more defenders up does ×0.75 instead of ×0.5',
  },
  useModernBurnDamage: {
    values: [true, false], default: gen => gen >= 7,
    description: 'Burn does 1/16 a turn instead of 1/8',
  },
  useModernParalysisSpeed: {
    values: [true, false], default: gen => gen >= 7,
    description: 'Paralysis halves Speed instead of quartering it',
  },
  useModernSleepTurns: {
    values: [true, false], default: gen => gen >= 5,
    description: 'Sleep lasts 1–3 turns (else the generation\'s own; Gen 4\'s 1–4 from Gen 5 on)',
  },
  useModernConfusionSelfHit: {
    values: [true, false], default: gen => gen >= 7,
    description: 'Confusion self-hit chance 1/3 instead of 1/2',
  },
  useModernAbilityWeather: {
    values: [true, false], default: gen => gen >= 6,
    description: 'Drizzle / Drought / Sand Stream weather lasts 5 turns instead of until replaced',
  },
  useModernSandstormSpDef: {
    values: [true, false], default: gen => gen >= 4,
    description: 'Rock types get Sp. Def ×1.5 in a sandstorm (Gen 4+; pokeemerald-expansion B_SANDSTORM_SPDEF_BOOST)',
  },
  useModernBlizzard: {
    values: [true, false], default: gen => gen >= 4,
    description: 'Blizzard never misses in hail or snow (Gen 4+; pokeemerald-expansion B_BLIZZARD_HAIL)',
  },
  iceWeather: {
    values: ['HAIL', 'SNOW'], default: gen => (gen >= 9 ? 'SNOW' : 'HAIL'),
    description: 'The weather Snow Warning and the Hail move set: hail, or Gen 9 snow (no damage, Ice types Def ×1.5; '
      + 'pokeemerald-expansion B_SNOW_WARNING / B_PREFERRED_ICE_WEATHER)',
  },
  useModernMultiHitOdds: {
    values: [true, false], default: gen => gen >= 5,
    description: '2–5 hit moves: 35/35/15/15% instead of 3/8 3/8 1/8 1/8',
  },
  useModernSpreadTargets: {
    values: [true, false], default: gen => gen >= 4,
    description: 'Any move hitting two or more targets is a spread move (else only moves hitting both foes)',
  },
  useModernSpikes: {
    values: [true, false], default: gen => gen >= 3,
    description: 'Spikes stack to 3 layers (1/8, 1/6, 1/4) instead of 1 layer (1/8)',
  },
  struggleNeverMisses: {
    values: [true, false], default: gen => gen >= 4,
    description: 'Struggle skips the accuracy check (Gen 4+) instead of having 100% accuracy, which Sand-Attack, '
      + 'Double Team and the like lower',
  },
  legendsStatus: {
    values: [true, false], default: () => false,
    description: 'Frostbite instead of freeze and drowsy instead of sleep (Legends: Arceus): both let a Pokémon act',
  },
  useModernScaledExp: {
    values: [true, false], default: gen => gen === 5 || gen >= 7,
    description: 'EXP scaled by the level difference (Gen 5, Gen 7+) instead of flat',
  },
  useModernExpSplit: {
    values: [true, false], default: gen => gen >= 6,
    description: 'Every participant gets the full EXP and an Exp. Share holder half of it, instead of sharing it out (Gen 6+)',
  },
  abilityGen: {
    range: [3, 9], integer: true, default: gen => Math.max(3, gen),
    description: 'Abilities behave as they did in generation N (3 = Gen 3 … 9 = the latest), whatever the battle\'s generation: '
      + 'from 4 Static / Cute Charm … trigger 30% of the time, Volt Absorb blocks status moves and Lightning Rod draws allies\' '
      + 'Electric moves; from 5 Lightning Rod / Storm Drain absorb (Sp. Atk +1), Sturdy survives a hit from full HP and '
      + 'Synchronize passes on Toxic. Passives only get abilities from generation N or earlier',
  },
  trapAndWonderGuard: {
    values: [true, false], default: () => true,
    description: 'Shadow Tag, Arena Trap and Magnet Pull trap, and Wonder Guard blocks hits that are not super effective, as in '
      + 'every game. Off (a world rule): those four abilities do nothing in battle',
  },
  expMultiplier: {
    range: [0, 100], default: () => 1,
    description: 'EXP from a defeated or caught Pokémon ×N, after every other boost (a world rule: 2 = double EXP, 0 = none); '
      + 'a non-zero grant stays at least 1. EVs and stat exp are not changed',
  },
  levelCap: {
    range: [1, 100], integer: true, default: () => 100,
    description: "The level EXP can't take the player's Pokémon past (a world rule). One at the cap or above keeps its "
      + 'level and EXP, and still gets EVs and stat exp',
  },
  minCatchRate: {
    range: [0, 100], default: () => 0,
    description: 'The lowest chance (%) a thrown ball has of catching (a world rule: 0 = as the games, 100 = every ball '
      + 'catches). Better odds are left alone',
  },
  // ─── Cartridge bugs (on: reproduced; off: the intended behaviour)
  faithfulBugsGen1: {
    values: [true, false], default: gen => gen === 1,
    description: 'Gen 1 cartridge bugs (Focus Energy, 1/256 miss, Ghost vs Psychic, …)',
  },
  faithfulBugsGen2: {
    values: [true, false], default: gen => gen === 2,
    description: 'Gen 2 cartridge bugs (catch status bonus, Moon / Love Ball, Foresight accuracy, …)',
  },
});

/**
 * Whether a feature takes a value: one of its `values`, or a number within its `range`.
 * @param {BattleFeature} f
 * @param {*} value
 * @returns {boolean}
 */
export function featureAccepts(f, value) {
  if (f.range) return (f.integer ? Number.isInteger(value) : Number.isFinite(value)) && value >= f.range[0] && value <= f.range[1];
  return f.values.includes(value);
}

/**
 * The default feature set of a generation.
 * @param {number|object} generation
 * @returns {Object.<string, boolean|number|string>}
 */
export function defaultFeatures(generation) {
  const gen = genNumber(generation);
  return Object.fromEntries(Object.entries(BATTLE_FEATURES).map(([k, f]) => [k, f.default(gen)]));
}

/**
 * Validate feature overrides and return the full, frozen feature set for a generation.
 * Throws an Error naming the problem: an unknown feature or a value it doesn't take.
 * @param {number|object} generation
 * @param {Object.<string, boolean|number|string>} [overrides]
 * @returns {Readonly<Object.<string, boolean|number|string>>}
 */
export function resolveFeatures(generation, overrides = {}) {
  const gen = genNumber(generation);
  const out = defaultFeatures(gen);
  if (overrides === null || typeof overrides !== 'object' || Array.isArray(overrides)) {
    throw new Error('Battle features must be an object');
  }
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined || value === null) continue;
    const f = BATTLE_FEATURES[key];
    if (!f) throw new Error(`Unknown battle feature "${key}" (${Object.keys(BATTLE_FEATURES).join(', ')})`);
    if (!featureAccepts(f, value)) {
      const takes = f.range ? `a ${f.integer ? 'whole ' : ''}number from ${f.range[0]} to ${f.range[1]}` : f.values.map(v => JSON.stringify(v)).join(', ');
      throw new Error(`Battle feature ${key} can't be ${JSON.stringify(value)} (${takes})`);
    }
    out[key] = value;
  }
  return Object.freeze(out);
}

/**
 * A generation with features, accepted anywhere data takes a `generation`.
 * With a world dex (dex/dex.js `createDex`) it also carries the world's species, evolutions and learnsets:
 * data's species / evolution / learnset lookups read `dex` from it (docs/Dex.md).
 * @param {number|object} generation
 * @param {Object.<string, boolean|number|string>} [overrides]
 * @param {object} [dex] - A Dex
 * @returns {Readonly<{gen:number, features:Readonly<object>, dex?:object}>}
 */
export function withFeatures(generation, overrides, dex) {
  const gen = genNumber(generation);
  return Object.freeze(dex ? { gen, features: resolveFeatures(gen, overrides), dex } : { gen, features: resolveFeatures(gen, overrides) });
}

/**
 * One feature's value for a generation: from `generation.features` when it has them,
 * otherwise the generation's default.
 * @param {number|object} generation - A number, a GEN_N config or a withFeatures object
 * @param {string} key
 */
export function feature(generation, key) {
  const set = typeof generation === 'object' ? generation?.features : undefined;
  if (set && key in set) return set[key];
  const f = BATTLE_FEATURES[key];
  if (!f) throw new Error(`Unknown battle feature "${key}"`);
  return f.default(genNumber(generation));
}

/** Cache-key part for the features that change move and species data. */
export function dataFeatureKey(generation) {
  return `${feature(generation, 'physicalSpecialSplit') ? 's' : ''}${feature(generation, 'typeChart') === 'modern' ? 'f' : ''}`;
}
