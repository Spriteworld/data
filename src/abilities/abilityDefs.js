import { ABILITY_DESCRIPTIONS } from './abilityDescriptions.js';
import { VOLATILE } from '../volatile.js';
import { WEATHER } from '../weather.js';
import { normalizeKey } from '../mechanics/util.js';
import { feature } from '../mechanics/features.js';
import { FormulaAbAttr, NoBattleEffectAbAttr } from './attrs/markerAttrs.js';
import {
  WeatherOnSwitchInAbAttr, IntimidateAbAttr, TraceAbAttr, ForecastAbAttr, SuppressWeatherAbAttr,
} from './attrs/switchInAttrs.js';
import { SoundBlockAbAttr, TypeAbsorbHealAbAttr, TypeAbsorbStatAbAttr, FlashFireAbAttr } from './attrs/blockAttrs.js';
import {
  StatusImmunityAbAttr, TagImmunityAbAttr, StatusMoveBlockAbAttr, StatDropImmunityAbAttr,
  ShieldDustAbAttr, SynchronizeAbAttr,
} from './attrs/immunityAttrs.js';
import {
  ContactStatusAbAttr, EffectSporeAbAttr, RoughSkinAbAttr, CuteCharmAbAttr, ColorChangeAbAttr,
} from './attrs/contactAttrs.js';
import {
  RainDishAbAttr, ShedSkinAbAttr, SpeedBoostAbAttr, TruantAbAttr, DampAbAttr, NaturalCureAbAttr,
} from './attrs/endTurnAttrs.js';
import { DAMAGE, CRIT, ACCURACY, TURN_ORDER, TRAPPING, formula } from './defPlaces.js';
import { GEN4 } from './gen4Abilities.js';
import { GEN5 } from './gen5Abilities.js';
import { LATER } from './laterAbilities.js';
import { AnnounceAbAttr } from './attrs/fieldAttrs.js';
import { WeatherDamageImmunityAbAttr } from './attrs/immunityAttrs.js';
import { FlinchOnAttackAbAttr } from './attrs/hitAttrs.js';

/**
 * @typedef {object} AbilityDef
 * @property {string} id        - Upper-snake key ('WONDER_GUARD')
 * @property {string} name      - Display name ('Wonder Guard')
 * @property {number} gen       - Generation it was introduced in
 * @property {ReadonlyArray<import('./AbAttr.js').default>} attrs
 */

// ─── Gen 3 abilities (alphabetical) ─────────────────────────────────────────

/** Ability key → attr list factory (called once per lookup cache fill). */
const GEN3 = {
  AIR_LOCK: () => [new SuppressWeatherAbAttr()],
  ARENA_TRAP: formula(TRAPPING),
  BATTLE_ARMOR: formula(CRIT),
  BLAZE: formula(DAMAGE),
  CHLOROPHYLL: formula(TURN_ORDER),
  CLEAR_BODY: () => [new StatDropImmunityAbAttr(null)],
  CLOUD_NINE: () => [new SuppressWeatherAbAttr()],
  COLOR_CHANGE: () => [new ColorChangeAbAttr()],
  COMPOUND_EYES: formula(ACCURACY),
  CUTE_CHARM: () => [new CuteCharmAbAttr({ until: 3 }), new CuteCharmAbAttr({ percent: 30, since: 4 })],
  DAMP: () => [new DampAbAttr()],
  DRIZZLE: () => [new WeatherOnSwitchInAbAttr(WEATHER.RAIN, 'abilityMadeItRain')],
  DROUGHT: () => [new WeatherOnSwitchInAbAttr(WEATHER.SUN, 'abilityIntensifiedSun')],
  EARLY_BIRD: formula('engine sleep countdown (2 per turn)'),
  EFFECT_SPORE: () => [new EffectSporeAbAttr({ until: 3 }), new EffectSporeAbAttr({ percent: 30, since: 4 })],
  FLAME_BODY: () => contactStatus('BURNED'),
  FLASH_FIRE: () => [
    new FlashFireAbAttr({ until: 4 }),
    new FlashFireAbAttr({ whileFrozen: true, since: 5 }),
    new FormulaAbAttr(DAMAGE),
  ],
  FORECAST: () => [new ForecastAbAttr()],
  GUTS: formula(DAMAGE),
  HUGE_POWER: formula(DAMAGE),
  HUSTLE: formula(`${DAMAGE} + ${ACCURACY}`),
  HYPER_CUTTER: () => [new StatDropImmunityAbAttr(['attack'])],
  ILLUMINATE: () => [new NoBattleEffectAbAttr('Doubles the wild encounter rate')],
  IMMUNITY: () => [
    new StatusImmunityAbAttr(['POISON'], 'preventsPoisoning'),
    new StatusMoveBlockAbAttr({
      POISON: { stage: 'beforeSubstitute', message: 'preventsPoisoning' },
      TOXIC: { stage: 'beforeSubstitute', message: 'preventsPoisoning' },
    }),
  ],
  INNER_FOCUS: () => [new TagImmunityAbAttr(VOLATILE.FLINCHED, 'preventsFlinching')],
  INSOMNIA: () => sleepBlockers(),
  INTIMIDATE: () => [new IntimidateAbAttr()],
  KEEN_EYE: () => [new StatDropImmunityAbAttr(['accuracy'])],
  LEVITATE: formula(`${DAMAGE} (Ground immunity) + ${TRAPPING} + Spikes`),
  // Redirection is engine targeting (battle moves/targeting.js lightningRodTarget: foes' moves, allies' too
  // from abilityGen 4); the immunity and Sp. Atk +1 came in Gen 5.
  LIGHTNING_ROD: () => [
    new TypeAbsorbStatAbAttr('ELECTRIC', 'spAttack', { since: 5 }),
    new FormulaAbAttr('engine targeting (redirects one-target Electric moves in doubles)'),
  ],
  LIMBER: () => [
    new StatusImmunityAbAttr(['PARALYZE'], 'preventsParalysis'),
    new StatusMoveBlockAbAttr({ PARALYZE: { stage: 'beforeSubstitute', message: 'preventsParalysis' } }),
  ],
  LIQUID_OOZE: formula('moves/attrs/DrainAttr.js + engine Leech Seed'),
  MAGMA_ARMOR: () => [new StatusImmunityAbAttr(['FREEZE'])],
  MAGNET_PULL: formula(TRAPPING),
  MARVEL_SCALE: formula(DAMAGE),
  MINUS: formula(`${DAMAGE} (engine plusMinus: Plus partner; Plus or Minus from abilityGen 5)`),
  NATURAL_CURE: () => [new NaturalCureAbAttr()],
  OBLIVIOUS: () => [
    new TagImmunityAbAttr(VOLATILE.INFATUATED, 'preventsRomance'),
    new StatusMoveBlockAbAttr({ ATTRACT: { stage: 'afterAccuracy', message: 'preventsRomance' } }),
  ],
  OVERGROW: formula(DAMAGE),
  OWN_TEMPO: () => [
    new TagImmunityAbAttr(VOLATILE.CONFUSED, 'preventsConfusion'),
    new StatusMoveBlockAbAttr({
      CONFUSE: { stage: 'beforeSubstitute', message: 'preventsConfusion' },
      TEETER_DANCE: { stage: 'beforeSubstitute', message: 'preventsConfusion' },
      SWAGGER: { stage: 'afterStatRaise', message: 'preventsConfusion' },
      FLATTER: { stage: 'afterStatRaise', message: 'preventsConfusion' },
    }),
  ],
  PICKUP: () => [new NoBattleEffectAbAttr('May pick up an item after each battle')],
  PLUS: formula(`${DAMAGE} (engine plusMinus: Minus partner; Plus or Minus from abilityGen 5)`),
  POISON_POINT: () => contactStatus('POISONED'),
  PRESSURE: () => [
    new FormulaAbAttr('engine PP use (+1 per Pressure foe targeted)'),
    new AnnounceAbAttr('exertingPressure', { since: 4 }),
  ],
  PURE_POWER: formula(DAMAGE),
  RAIN_DISH: () => [new RainDishAbAttr()],
  ROCK_HEAD: formula('moves/attrs/RecoilAttr.js'),
  ROUGH_SKIN: () => [new RoughSkinAbAttr({ until: 3 }), new RoughSkinAbAttr({ divisor: 8, since: 4 })],
  RUN_AWAY: formula(`mechanics/escape.js + ${TRAPPING}`),
  SAND_STREAM: () => [new WeatherOnSwitchInAbAttr(WEATHER.SANDSTORM, 'abilityWhippedUpSandstorm')],
  SAND_VEIL: () => [new FormulaAbAttr(ACCURACY), new WeatherDamageImmunityAbAttr([WEATHER.SANDSTORM], { since: 4 })],
  SERENE_GRACE: formula('moves/attrs/MoveAttr.js rollChance'),
  SHADOW_TAG: formula(`${TRAPPING} (not another Shadow Tag from abilityGen 4)`),
  SHED_SKIN: () => [new ShedSkinAbAttr({ until: 4 }), new ShedSkinAbAttr({ percent: 30, since: 5 })],
  SHELL_ARMOR: formula(CRIT),
  SHIELD_DUST: () => [new ShieldDustAbAttr()],
  SOUNDPROOF: () => [new SoundBlockAbAttr(), new FormulaAbAttr('engine EndTurn (Uproar does not wake it)')],
  SPEED_BOOST: () => [new SpeedBoostAbAttr()],
  STATIC: () => contactStatus('PARALYZED'),
  STENCH: () => [new NoBattleEffectAbAttr('Halves the wild encounter rate'), new FlinchOnAttackAbAttr({ since: 5 })],
  STICKY_HOLD: formula('moves/attrs/itemMoveAttrs.js'),
  STURDY: formula('moves/attrs/OhkoAttr.js + engine hit (survives a hit from full HP, abilityGen 5)'),
  SUCTION_CUPS: formula('moves/attrs/switchMoveAttrs.js (Roar / Whirlwind)'),
  SWARM: formula(DAMAGE),
  SWIFT_SWIM: formula(TURN_ORDER),
  SYNCHRONIZE: () => [new SynchronizeAbAttr({ until: 4 }), new SynchronizeAbAttr({ passesToxic: true, since: 5 })],
  THICK_FAT: formula(DAMAGE),
  TORRENT: formula(DAMAGE),
  TRACE: () => [new TraceAbAttr()],
  TRUANT: () => [new TruantAbAttr()],
  VITAL_SPIRIT: () => sleepBlockers(),
  VOLT_ABSORB: () => [
    new TypeAbsorbHealAbAttr('ELECTRIC', { until: 3 }),
    new TypeAbsorbHealAbAttr('ELECTRIC', { statusMoves: true, since: 4 }),
  ],
  WATER_ABSORB: () => [
    new TypeAbsorbHealAbAttr('WATER', { until: 4 }),
    new TypeAbsorbHealAbAttr('WATER', { statusMoves: true, since: 5 }),
  ],
  WATER_VEIL: () => [
    new StatusImmunityAbAttr(['BURN'], 'preventsBurns'),
    new StatusMoveBlockAbAttr({ WILL_O_WISP: { stage: 'afterSubstitute', message: 'preventsBurns' } }),
  ],
  WHITE_SMOKE: () => [new StatDropImmunityAbAttr(null)],
  WONDER_GUARD: formula(`${DAMAGE} + moves/attrs/copyAttrs.js (Skill Swap / Role Play fail)`),
};

/** Static / Poison Point / Flame Body: 1 in 3 in Gen 3, 30% from Gen 4. */
function contactStatus(status) {
  return [new ContactStatusAbAttr(status, { until: 3 }), new ContactStatusAbAttr(status, { percent: 30, since: 4 })];
}

/** Insomnia / Vital Spirit: no sleep; Yawn "made it ineffective"; sleep moves "stayed awake". */
function sleepBlockers() {
  return [
    new StatusImmunityAbAttr(['SLEEP']),
    new StatusMoveBlockAbAttr({
      YAWN: { stage: 'beforeSubstitute', message: 'abilityMadeItIneffective' },
      SLEEP: { stage: 'afterSubstitute', message: 'stayedAwake' },
    }),
    new FormulaAbAttr('moves/attrs RestAttr'),
  ];
}

// ─── Lookup ─────────────────────────────────────────────────────────────────

/** Every Gen 3 ability key, alphabetical. */
export const GEN3_ABILITY_KEYS = Object.freeze(Object.keys(GEN3).sort());

/** Every Gen 4 ability key (introduced in Diamond / Pearl / Platinum), alphabetical. */
export const GEN4_ABILITY_KEYS = Object.freeze(Object.keys(GEN4).sort());

/** Every Gen 5 ability key (introduced in Black / White), alphabetical. */
export const GEN5_ABILITY_KEYS = Object.freeze(Object.keys(GEN5).sort());

/** The Gen 6+ abilities the battle knows (the weather ones), alphabetical. */
export const LATER_ABILITY_KEYS = Object.freeze(Object.keys(LATER).sort());

/** Every ability the battle knows, alphabetical. */
export const ABILITY_KEYS = Object.freeze([
  ...GEN3_ABILITY_KEYS, ...GEN4_ABILITY_KEYS, ...GEN5_ABILITY_KEYS, ...LATER_ABILITY_KEYS,
].sort());

/** Ability key → { gen, factory }. */
const TABLE = new Map([
  ...Object.entries(GEN3).map(([k, f]) => [k, { gen: 3, factory: f }]),
  ...Object.entries(GEN4).map(([k, f]) => [k, { gen: 4, factory: f }]),
  ...Object.entries(GEN5).map(([k, f]) => [k, { gen: 5, factory: f }]),
  ...Object.entries(LATER),
]);

/** An ability's in-game summary line ('OVERGROW' → 'Ups GRASS moves in a pinch.'); '' for an unknown key. */
export function abilityDescription(key) {
  return ABILITY_DESCRIPTIONS[String(key ?? '').toUpperCase().replace(/[\s-]+/g, '_')] ?? '';
}

/** 'WONDER_GUARD' → 'Wonder Guard'. */
export function abilityDisplayName(key) {
  return String(key).toLowerCase().split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

const cache = new Map();

/**
 * The ability definition for a name or key ('Wonder Guard', 'WONDER_GUARD', 'wonder-guard') in a
 * generation. Gen 4 and Gen 5 abilities are known in every generation with abilities (a species only
 * has one if the data gives it one); the `abilityGen` feature picks the version of each attr. Null when the `abilities` battle feature is off (default before Gen 3), the name is
 * empty, or the ability is unknown.
 *
 * @param {string|null|undefined} nameOrKey
 * @param {number|object} [generation=3]
 * @returns {AbilityDef|null}
 */
export function getAbility(nameOrKey, generation = 3) {
  if (!nameOrKey) return null;
  if (!feature(generation, 'abilities')) return null;
  const id = normalizeKey(nameOrKey);
  if (cache.has(id)) return cache.get(id);
  const entry = TABLE.get(id);
  const def = entry
    ? Object.freeze({ id, name: abilityDisplayName(id), gen: entry.gen, attrs: Object.freeze(entry.factory()) })
    : null;
  cache.set(id, def);
  return def;
}

/**
 * The ability definition only when the battle's rules include its generation: introduced in or before
 * the `abilityGen` feature (default: the generation, at least 3). For abilities the battle adds on
 * its own, such as PokeRogue passives; a species' own ability uses getAbility.
 *
 * @param {string|null|undefined} nameOrKey
 * @param {number|object} [generation=3]
 * @returns {AbilityDef|null}
 */
export function getAvailableAbility(nameOrKey, generation = 3) {
  const def = getAbility(nameOrKey, generation);
  return def && def.gen <= feature(generation, 'abilityGen') ? def : null;
}

/**
 * Whether an ability has an attr on a hook (so the engine can skip work).
 * @param {string|null} key
 * @param {import('./AbAttr.js').AbilityHook} hook
 * @param {number|object} [generation=3]
 */
export function abilityRunsOn(key, hook, generation = 3) {
  return !!getAbility(key, generation)?.attrs.some(a => a.runsOn(hook) && a.appliesIn(generation));
}
