import { genNumber } from '../../mechanics/util.js';
import { normalizeItemId } from '../held/heldItems.js';

/**
 * What bag items do when the player uses them in battle, per generation. The engine applies the
 * effect; this module only says what it is and whether it would work.
 *
 * Sources:
 * - Gen 3: pokeemerald src/data/pokemon/item_effects.h (bytes) and src/data/items.h
 *   (battleUseFunc: Medicine, PPRecovery, StatIncrease, Escape), applied by
 *   PokemonUseItemEffects (src/pokemon.c).
 * - Gen 2: pokecrystal data/items/heal_hp.asm, heal_status.asm, x_stats.asm and
 *   engine/items/item_effects.asm (RestoreHPEffect, StatusHealingEffect, ReviveEffect,
 *   FullRestoreEffect, BitterBerryEffect, RestorePPEffect, XItemEffect, XAccuracyEffect,
 *   GuardSpecEffect, DireHitEffect, PokeDollEffect).
 * - Gen 1: pokered engine/items/item_effects.asm (ItemUseMedicine, ItemUsePPRestore,
 *   ItemUseXStat, ItemUseXAccuracy, ItemUseGuardSpec, ItemUseDireHit, ItemUsePokeDoll).
 *
 * Balls are in balls.js (catch formulas: mechanics/catch.js). Poké Flute, Sacred Ash, Enigma Berry and vitamins
 * are not usable from the battle bag in this engine.
 */

/**
 * @typedef {'SLEEP'|'POISON'|'BURN'|'FREEZE'|'PARALYSIS'|'CONFUSION'|'INFATUATION'} CureKind
 *
 * @typedef {object} BattleItemEffect
 * @property {string} id
 * @property {number} gen - The table it came from (1–4)
 * @property {'medicine'|'pp'|'stat'|'escape'} use - 'medicine' and 'pp' pick a party member;
 *   'stat' acts on the active battler; 'escape' ends a wild battle
 * @property {number|'full'|'half'|'quarter'} [hp] - HP restored ('full' = to max, 'half' = maxHP/2, 'quarter' = maxHP/4, min 1)
 * @property {boolean} [revive] - Only works on a fainted Pokémon (then heals `hp`)
 * @property {ReadonlyArray<CureKind>} [cure] - Statuses cured. CONFUSION and INFATUATION only
 *   on the active battler
 * @property {'all'} [cureLabel] - Gen 2/3 "all" items (text: "became healthy" / "health returned")
 * @property {number|'full'} [pp] - PP restored per move
 * @property {boolean} [ppOne] - One chosen move (Ether) instead of every move (Elixir)
 * @property {object} [stages] - Stage changes for 'stat' items ({attack: 1})
 * @property {boolean} [focusEnergy] - Dire Hit
 * @property {boolean} [mist] - Guard Spec
 * @property {boolean} [xAccuracy] - Gen 1/2 X Accuracy (moves skip the accuracy roll)
 */

const ALL3 = ['SLEEP', 'POISON', 'BURN', 'FREEZE', 'PARALYSIS', 'CONFUSION'];
const STATUS_ONLY = ['SLEEP', 'POISON', 'BURN', 'FREEZE', 'PARALYSIS'];

const hp = amount => ({ use: 'medicine', hp: amount });
const cure = (...kinds) => ({ use: 'medicine', cure: kinds });
const all = kinds => ({ use: 'medicine', cure: kinds, cureLabel: 'all' });
const pp = (amount, ppOne) => ({ use: 'pp', pp: amount, ppOne });
const stat = (stages, extra = {}) => ({ use: 'stat', stages, ...extra });

// ─── Gen 3 (pokeemerald item_effects.h) ─────────────────────────────────────
// ITEM3_STATUS_ALL includes ITEM3_CONFUSION. X items add 1 stage (the low bit of each mask).

const GEN3 = {
  potion: hp(20),
  antidote: cure('POISON'),
  burn_heal: cure('BURN'),
  ice_heal: cure('FREEZE'),
  awakening: cure('SLEEP'),
  parlyz_heal: cure('PARALYSIS'),
  full_restore: { ...all(ALL3), hp: 'full' },
  max_potion: hp('full'),
  hyper_potion: hp(200),
  super_potion: hp(50),
  full_heal: all(ALL3),
  revive: { use: 'medicine', revive: true, hp: 'half' },
  max_revive: { use: 'medicine', revive: true, hp: 'full' },
  fresh_water: hp(50),
  soda_pop: hp(60),
  lemonade: hp(80),
  moomoo_milk: hp(100),
  energy_powder: hp(50),
  energy_root: hp(200),
  heal_powder: all(ALL3),
  revival_herb: { use: 'medicine', revive: true, hp: 'full' },
  ether: pp(10, true),
  max_ether: pp('full', true),
  elixir: pp(10, false),
  max_elixir: pp('full', false),
  lava_cookie: all(ALL3),
  blue_flute: cure('SLEEP'),
  yellow_flute: cure('CONFUSION'),
  red_flute: cure('INFATUATION'),
  berry_juice: hp(20),
  guard_spec: stat({}, { mist: true }),
  dire_hit: stat({}, { focusEnergy: true }),
  x_attack: stat({ attack: 1 }),
  x_defend: stat({ defense: 1 }),
  x_speed: stat({ speed: 1 }),
  x_accuracy: stat({ accuracy: 1 }),
  x_special: stat({ spAttack: 1 }),
  poke_doll: { use: 'escape' },
  fluffy_tail: { use: 'escape' },
  cheri_berry: cure('PARALYSIS'),
  chesto_berry: cure('SLEEP'),
  pecha_berry: cure('POISON'),
  rawst_berry: cure('BURN'),
  aspear_berry: cure('FREEZE'),
  leppa_berry: pp(10, true),
  oran_berry: hp(10),
  persim_berry: cure('CONFUSION'),
  lum_berry: all(ALL3),
  sitrus_berry: hp(30),
};

// ─── Gen 4+ (pokeemerald-expansion item_effects.h) ──────────────────────────
// The Gen 3 table, but Sitrus Berry heals a quarter of max HP.

const GEN4 = { ...GEN3, sitrus_berry: hp('quarter') };

// ─── Gen 2 (pokecrystal) ────────────────────────────────────────────────────
// Full Heal-type items ($ff in HealingStatusItems) also end confusion on the active battler
// (HealStatus). Burnt Berry thaws and Ice Berry heals a burn (heal_status.asm). X items +1
// (XItemEffect → RaiseStat); X Accuracy is a flag, not a stage. Mysteryberry restores 5.

const GEN2 = {
  potion: hp(20),
  super_potion: hp(50),
  hyper_potion: hp(200),
  max_potion: hp('full'),
  full_restore: { ...all(ALL3), hp: 'full' },
  fresh_water: hp(50),
  soda_pop: hp(60),
  lemonade: hp(80),
  moomoo_milk: hp(100),
  energy_powder: hp(50),
  energy_root: hp(200),
  rage_candy_bar: hp(20),
  berry_juice: hp(20),
  berry: hp(10),
  gold_berry: hp(30),
  antidote: cure('POISON'),
  burn_heal: cure('BURN'),
  ice_heal: cure('FREEZE'),
  awakening: cure('SLEEP'),
  parlyz_heal: cure('PARALYSIS'),
  full_heal: all(ALL3),
  heal_powder: all(ALL3),
  miracleberry: all(ALL3),
  psncureberry: cure('POISON'),
  przcureberry: cure('PARALYSIS'),
  burnt_berry: cure('FREEZE'),
  ice_berry: cure('BURN'),
  mint_berry: cure('SLEEP'),
  bitter_berry: cure('CONFUSION'),
  revive: { use: 'medicine', revive: true, hp: 'half' },
  max_revive: { use: 'medicine', revive: true, hp: 'full' },
  revival_herb: { use: 'medicine', revive: true, hp: 'full' },
  ether: pp(10, true),
  max_ether: pp('full', true),
  elixir: pp(10, false),
  max_elixir: pp('full', false),
  mysteryberry: pp(5, true),
  x_attack: stat({ attack: 1 }),
  x_defend: stat({ defense: 1 }),
  x_speed: stat({ speed: 1 }),
  x_special: stat({ spAttack: 1 }),
  x_accuracy: stat({}, { xAccuracy: true }),
  guard_spec: stat({}, { mist: true }),
  dire_hit: stat({}, { focusEnergy: true }),
  poke_doll: { use: 'escape' },
};

// ─── Gen 1 (pokered ItemUseMedicine …) ──────────────────────────────────────
// Full Heal clears the status byte only (no confusion). X items run StatModifierUpEffect (+1).

const GEN1 = {
  potion: hp(20),
  super_potion: hp(50),
  hyper_potion: hp(200),
  max_potion: hp('full'),
  full_restore: { ...all(STATUS_ONLY), hp: 'full' },
  fresh_water: hp(50),
  soda_pop: hp(60),
  lemonade: hp(80),
  antidote: cure('POISON'),
  burn_heal: cure('BURN'),
  ice_heal: cure('FREEZE'),
  awakening: cure('SLEEP'),
  parlyz_heal: cure('PARALYSIS'),
  full_heal: all(STATUS_ONLY),
  revive: { use: 'medicine', revive: true, hp: 'half' },
  max_revive: { use: 'medicine', revive: true, hp: 'full' },
  ether: pp(10, true),
  max_ether: pp('full', true),
  elixir: pp(10, false),
  max_elixir: pp('full', false),
  x_attack: stat({ attack: 1 }),
  x_defend: stat({ defense: 1 }),
  x_speed: stat({ speed: 1 }),
  x_special: stat({ spAttack: 1 }),
  x_accuracy: stat({}, { xAccuracy: true }),
  guard_spec: stat({}, { mist: true }),
  dire_hit: stat({}, { focusEnergy: true }),
  poke_doll: { use: 'escape' },
};

/** Other spellings of bag item ids (decomp constants, Gen 2 names). */
const ALIASES = {
  paralyze_heal: 'parlyz_heal',
  elixer: 'elixir',
  max_elixer: 'max_elixir',
  energypowder: 'energy_powder',
  ragecandybar: 'rage_candy_bar',
};

const TABLES = { 1: GEN1, 2: GEN2, 3: GEN3, 4: GEN4 };
const cache = new Map();

/**
 * The in-battle effect of a bag item, or null when it can't be used from the battle bag in
 * that generation. Gen 4+ uses the Gen 3 table with GEN4's changes.
 * @param {string} item - Any spelling of the item id
 * @param {number|object} [generation]
 * @returns {Readonly<BattleItemEffect>|null}
 */
export function getBattleItemEffect(item, generation) {
  const gen = Math.min(4, genNumber(generation));
  let id = normalizeItemId(item);
  id = ALIASES[id] ?? id;
  const key = `${gen}:${id}`;
  if (cache.has(key)) return cache.get(key);
  const row = TABLES[gen]?.[id];
  const effect = row ? deepFreeze({ id, gen, ...row, cure: row.cure ? [...row.cure] : undefined }) : null;
  cache.set(key, effect);
  return effect;
}

/** Ids usable from the battle bag in a generation. */
export function battleItemIds(generation) {
  return Object.keys(TABLES[Math.min(4, genNumber(generation))] ?? {});
}

/** Decomp spellings that differ from the id spelled out in capitals. */
const NAMES = {
  poke_doll: 'POKé DOLL',
  guard_spec: 'GUARD SPEC.',
};
const NAMES_GEN12 = {
  elixir: 'ELIXER', max_elixir: 'MAX ELIXER', energy_powder: 'ENERGYPOWDER', rage_candy_bar: 'RAGECANDYBAR',
};

/**
 * A bag item's in-battle display name ('poke_doll' → 'POKé DOLL'; Gen 1/2 'ELIXER').
 * @param {string} item
 * @param {number|object} [generation]
 */
export function bagItemName(item, generation) {
  let id = normalizeItemId(item);
  id = ALIASES[id] ?? id;
  const gen = genNumber(generation);
  return (gen <= 2 ? NAMES_GEN12[id] : undefined) ?? NAMES[id] ?? id.replace(/_/g, ' ').toUpperCase();
}

function deepFreeze(o) {
  for (const v of Object.values(o)) if (v && typeof v === 'object') deepFreeze(v);
  return Object.freeze(o);
}

// ─── Would it work? ─────────────────────────────────────────────────────────

/**
 * @typedef {object} BattleItemTarget
 * @property {number} hp
 * @property {number} maxHp
 * @property {string|null} [status] - data STATUS value ('POISONED' …)
 * @property {boolean} [active] - On the field (confusion / infatuation / stat items need this)
 * @property {boolean} [confused]
 * @property {boolean} [infatuated]
 * @property {Array<{pp:number, maxPp:number}>} [moves]
 * @property {object} [stages] - Stat stages
 * @property {boolean} [focusEnergy]
 * @property {boolean} [mist] - The side (Gen 2+) or battler (Gen 1) is under Mist
 * @property {boolean} [xAccuracy]
 */

/** Named HP amounts → the part of max HP they restore (1 / n). */
const HP_SHARE = { full: 1, half: 2, quarter: 4 };

const STATUS_KIND = {
  SLEEP: 'SLEEP', POISONED: 'POISON', TOXIC: 'POISON', BURNED: 'BURN', FROZEN: 'FREEZE', PARALYZED: 'PARALYSIS',
};

/** The cure kind a status needs ('POISONED' → 'POISON'), or null. */
export function cureKindOf(status) {
  return STATUS_KIND[status] ?? null;
}

/**
 * What an item would change on a target: `{ hp, cure: CureKind[], pp: number[] }` (pp: move
 * indexes that would gain PP). Empty fields mean "nothing there". Stat items: `{ stat: true }`.
 * @param {BattleItemEffect} effect
 * @param {BattleItemTarget} t
 * @param {{generation?:number|object, moveIndex?:number}} [opts]
 */
export function battleItemOutcome(effect, t, opts = {}) {
  const gen = genNumber(opts.generation ?? effect.gen ?? 3);
  const out = { hp: 0, cure: [], pp: [], stat: false };
  const fainted = t.hp <= 0;
  if (effect.use === 'medicine') {
    if (effect.revive ? !fainted : fainted) return out;
    if (effect.hp != null && t.hp < t.maxHp) {
      const share = HP_SHARE[effect.hp];
      const amount = share ? Math.max(1, Math.floor(t.maxHp / share)) : effect.hp;
      out.hp = Math.min(amount, t.maxHp - Math.max(0, t.hp));
    }
    for (const kind of effect.cure ?? []) {
      if (kind === 'CONFUSION' ? t.active && t.confused
        : kind === 'INFATUATION' ? t.active && t.infatuated
          : cureKindOf(t.status) === kind) out.cure.push(kind);
    }
    return out;
  }
  if (effect.use === 'pp') {
    const moves = t.moves ?? [];
    const indexes = effect.ppOne ? [opts.moveIndex ?? 0] : moves.map((_, i) => i);
    out.pp = indexes.filter(i => moves[i] && moves[i].pp < moves[i].maxPp);
    return out;
  }
  if (effect.use === 'stat') out.stat = !statItemFails(effect, t, gen);
  return out;
}

/**
 * Whether a stat item is refused ("It won't have any effect.", item kept).
 * - Gen 3: the stage is already +6; Dire Hit with Focus Energy; Guard Spec under Mist.
 * - Gen 2: Dire Hit / Guard Spec / X Accuracy already set (X stats are always used up).
 * - Gen 1: never refused.
 */
function statItemFails(effect, t, gen) {
  if (gen === 1) return false;
  if (effect.focusEnergy) return !!t.focusEnergy;
  if (effect.mist) return !!t.mist;
  if (effect.xAccuracy) return !!t.xAccuracy;
  if (gen === 2) return false;
  return Object.keys(effect.stages ?? {}).every(s => (t.stages?.[s] ?? 0) >= 6);
}

/**
 * Whether using an item on a target would do nothing ("It won't have any effect."): the item
 * is not used up and the turn is not spent. Escape items are judged by the engine (wild only).
 * @param {BattleItemEffect} effect
 * @param {BattleItemTarget} target
 * @param {{generation?:number|object, moveIndex?:number}} [opts]
 */
export function battleItemFails(effect, target, opts = {}) {
  if (effect.use === 'escape') return false;
  const o = battleItemOutcome(effect, target, opts);
  return !(o.hp > 0 || o.cure.length || o.pp.length || o.stat);
}
