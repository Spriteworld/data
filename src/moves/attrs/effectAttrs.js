import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { WEATHER } from '../../weather.js';
import { genNumber } from '../../mechanics/util.js';
import StatusEffectAttr from './StatusEffectAttr.js';
import StatStageChangeAttr from './StatStageChangeAttr.js';
import FlinchAttr from './FlinchAttr.js';
import ConfuseAttr from './ConfuseAttr.js';
import RecoilAttr from './RecoilAttr.js';
import DrainAttr from './DrainAttr.js';
import HealAttr from './HealAttr.js';
import RestAttr from './RestAttr.js';
import MultiHitAttr from './MultiHitAttr.js';
import ChargeAttr from './ChargeAttr.js';
import RechargeAttr from './RechargeAttr.js';
import FixedDamageAttr from './FixedDamageAttr.js';
import OhkoAttr from './OhkoAttr.js';
import ProtectAttr from './ProtectAttr.js';
import WeatherChangeAttr from './WeatherChangeAttr.js';
import HazeAttr from './HazeAttr.js';
import AddTagAttr from './AddTagAttr.js';
import TrapAttr from './TrapAttr.js';
import RampageAttr from './RampageAttr.js';
import ExplodeAttr from './ExplodeAttr.js';
import FirstTurnOnlyAttr from './FirstTurnOnlyAttr.js';
import MessageAttr from './MessageAttr.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { ForceSwitchAttr, TeleportAttr, BatonPassAttr, PursuitAttr, BeatUpAttr } from './switchMoveAttrs.js';
import {
  WeightPowerAttr, LowHpPowerAttr, HpRatioPowerAttr, FriendshipPowerAttr, MagnitudePowerAttr,
  PresentAttr, HiddenPowerAttr, WeatherBallAttr, FacadeAttr, SmellingSaltAttr, RevengeAttr,
  FuryCutterAttr, RolloutAttr, TripleKickAttr, FalseSwipeAttr, BrickBreakAttr,
} from './powerAttrs.js';
import {
  targetAsleep, userAsleep, EndeavorAttr, SpitUpAttr, CrashOnMissAttr, PayDayAttr, RapidSpinAttr,
  SecretPowerAttr,
} from './moveRuleAttrs.js';
import { SideConditionAttr } from './fieldAttrs.js';
import { FutureAttackAttr, WishAttr } from './delayedAttrs.js';
import { magicCoat, snatch } from './interceptAttrs.js';
import { MetronomeAttr, MirrorMoveAttr, SleepTalkAttr, AssistAttr, NaturePowerAttr } from './callAttrs.js';
import { MimicAttr, SketchAttr, TransformAttr, RolePlayAttr, SkillSwapAttr } from './copyAttrs.js';
import { StealItemAttr, KnockOffAttr, TrickAttr, RecycleAttr } from './itemMoveAttrs.js';
import {
  BellyDrumAttr, PainSplitAttr, MementoAttr, SubstituteAttr, CurseAttr, HealBellAttr, RefreshAttr, PsychUpAttr,
  StockpileAttr, SwallowAttr, YawnAttr, NightmareAttr, AttractAttr, PerishSongAttr, LockOnAttr,
  ForesightAttr, RefreshTagAttr, HelpingHandAttr, CamouflageAttr, ConversionAttr, Conversion2Attr,
} from './statusMoveAttrs.js';
import {
  DisableAttr, EncoreAttr, TauntAttr, TormentAttr, ImprisonAttr, SpiteAttr, GrudgeAttr,
} from './restrictionAttrs.js';
import { POWER_EFFECTS } from './modernPowerEffects.js';
import { STATUS_EFFECTS } from './modernStatusEffects.js';
import { GEN9_EFFECTS } from './gen9Effects.js';
import { CounterAttr, BideAttr, RageAttr, UproarAttr } from './reactiveAttrs.js';

/**
 * Effects that need no attrs: the damage formula, move fields (priority, critStage,
 * accuracy null) or engine rules (Gust/Earthquake vs semi-invulnerable) cover them.
 */
export const PLAIN_EFFECTS = Object.freeze(new Set([
  'HIT', 'HIGH_CRITICAL', 'QUICK_ATTACK', 'ALWAYS_HIT', 'GUST', 'EARTHQUAKE', 'VITAL_THROW',
  'SKY_UPPERCUT',
]));

/**
 * Gen 1/2 effect names that mean something else than in pokeemerald's vocabulary, fixed by move id.
 * (pokered/pokecrystal reuse one effect for several moves, e.g. Sonic Boom/Dragon Rage/Psywave
 * are LEVEL_DAMAGE in Gen 1 and Rest is SOFTBOILED in Gen 2.)
 */
const CANONICAL_BY_ID = Object.freeze({
  49: 'SONICBOOM', 82: 'DRAGON_RAGE', 149: 'PSYWAVE', 69: 'LEVEL_DAMAGE', 101: 'LEVEL_DAMAGE',
  105: 'RESTORE_HP', 135: 'SOFTBOILED', 156: 'REST',
  76: 'SOLAR_BEAM', 91: 'SEMI_INVULNERABLE', 130: 'SKULL_BASH', 143: 'SKY_ATTACK',
  92: 'TOXIC', 100: 'TELEPORT', 107: 'MINIMIZE', 111: 'DEFENSE_CURL', 68: 'COUNTER',
});

/**
 * The effect name to build attrs from.
 * @param {{id:number, effect:string|null}} def
 */
export function canonicalEffect(def) {
  return CANONICAL_BY_ID[def.id] ?? def.effect ?? null;
}

const STAT_KEY = {
  ATTACK: 'attack', DEFENSE: 'defense', SPEED: 'speed', SPECIAL_ATTACK: 'spAttack',
  SPECIAL_DEFENSE: 'spDefense', ACCURACY: 'accuracy', EVASION: 'evasion',
};
const STAT_EFFECT = /^(ATTACK|DEFENSE|SPEED|SPECIAL_ATTACK|SPECIAL_DEFENSE|ACCURACY|EVASION)_(UP|DOWN)(_2)?(_HIT)?$/;
const ALL_STATS = { attack: 1, defense: 1, spAttack: 1, spDefense: 1, speed: 1 };

const secondary = { secondary: true };
const self = { selfTarget: true };

/** Effect → attr list builders. `gen` is the generation number, `def` the MoveDef fields. */
const BUILDERS = {
  // ─── Non-volatile status ──────────────────────────────────────────────────
  SLEEP: () => [new StatusEffectAttr(STATUS.SLEEP)],
  POISON: () => [new StatusEffectAttr(STATUS.POISON)],
  TOXIC: () => [new StatusEffectAttr(STATUS.TOXIC)],
  PARALYZE: () => [new StatusEffectAttr(STATUS.PARALYZE)],
  WILL_O_WISP: () => [new StatusEffectAttr(STATUS.BURN)],
  POISON_HIT: () => [new StatusEffectAttr(STATUS.POISON, secondary)],
  POISON_TAIL: () => [new StatusEffectAttr(STATUS.POISON, secondary)],
  POISON_FANG: () => [new StatusEffectAttr(STATUS.TOXIC, secondary)],
  BURN_HIT: () => [new StatusEffectAttr(STATUS.BURN, secondary)],
  BLAZE_KICK: () => [new StatusEffectAttr(STATUS.BURN, secondary)],
  THAW_HIT: () => [new StatusEffectAttr(STATUS.BURN, secondary)],
  FREEZE_HIT: () => [new StatusEffectAttr(STATUS.FROZEN, secondary)],
  PARALYZE_HIT: () => [new StatusEffectAttr(STATUS.PARALYZE, secondary)],
  THUNDER: () => [new StatusEffectAttr(STATUS.PARALYZE, secondary)],
  TRI_ATTACK: () => [new StatusEffectAttr([STATUS.BURN, STATUS.FROZEN, STATUS.PARALYZE], secondary)],
  TWINEEDLE: () => [new MultiHitAttr(2), new StatusEffectAttr(STATUS.POISON, secondary)],

  // ─── Stat stages (the regex covers ATTACK_UP … EVASION_DOWN_2, *_HIT) ─────
  ALL_STATS_UP_HIT: () => [new StatStageChangeAttr(ALL_STATS, { ...self, ...secondary })],
  OVERHEAT: () => [new StatStageChangeAttr({ spAttack: -2 }, self)],
  SUPERPOWER: () => [new StatStageChangeAttr({ attack: -1, defense: -1 }, self)],
  COSMIC_POWER: () => [new StatStageChangeAttr({ defense: 1, spDefense: 1 }, self)],
  BULK_UP: () => [new StatStageChangeAttr({ attack: 1, defense: 1 }, self)],
  CALM_MIND: () => [new StatStageChangeAttr({ spAttack: 1, spDefense: 1 }, self)],
  DRAGON_DANCE: () => [new StatStageChangeAttr({ attack: 1, speed: 1 }, self)],
  TICKLE: () => [new StatStageChangeAttr({ attack: -1, defense: -1 })],
  MINIMIZE: gen => [new StatStageChangeAttr({ evasion: gen >= 5 ? 2 : 1 }, self), new AddTagAttr(VOLATILE.MINIMIZED, { ...self, quiet: true })],
  DEFENSE_CURL: () => [new StatStageChangeAttr({ defense: 1 }, self), new AddTagAttr(VOLATILE.DEFENSE_CURL, { ...self, quiet: true })],

  // ─── Flinch / confusion ───────────────────────────────────────────────────
  FLINCH_HIT: () => [new FlinchAttr(secondary)],
  FLINCH_MINIMIZE_HIT: () => [new FlinchAttr(secondary)],
  TWISTER: () => [new FlinchAttr(secondary)],
  FAKE_OUT: () => [new FirstTurnOnlyAttr(), new FlinchAttr()],
  CONFUSE: () => [new ConfuseAttr()],
  CONFUSE_HIT: () => [new ConfuseAttr(secondary)],
  TEETER_DANCE: () => [new ConfuseAttr()],
  SWAGGER: () => [new StatStageChangeAttr({ attack: 2 }), new ConfuseAttr()],
  FLATTER: () => [new StatStageChangeAttr({ spAttack: 1 }), new ConfuseAttr()],

  // ─── HP ───────────────────────────────────────────────────────────────────
  RECOIL: (gen, def) => [new RecoilAttr(def.id === 165 && gen === 1 ? 1 / 2 : 1 / 4, { ofMaxHp: def.id === 165 && gen >= 4 })],
  DOUBLE_EDGE: () => [new RecoilAttr(1 / 3)],
  ABSORB: () => [new DrainAttr(1 / 2)],
  RESTORE_HP: () => [new HealAttr(1 / 2)],
  SOFTBOILED: () => [new HealAttr(1 / 2)],
  MORNING_SUN: () => [new HealAttr('weather')],
  SYNTHESIS: () => [new HealAttr('weather')],
  MOONLIGHT: () => [new HealAttr('weather')],
  REST: () => [new RestAttr()],
  EXPLOSION: () => [new ExplodeAttr()],

  // ─── Hits and turns ───────────────────────────────────────────────────────
  MULTI_HIT: (gen, def) => [new MultiHitAttr(def.multiHit?.minHits === def.multiHit?.maxHits && def.multiHit ? def.multiHit.maxHits : '2-5')],
  DOUBLE_HIT: () => [new MultiHitAttr(2)],
  RAZOR_WIND: () => [new ChargeAttr()],
  SOLAR_BEAM: () => [new ChargeAttr({ sunSkips: true })],
  SKULL_BASH: () => [new ChargeAttr({ boostDefense: true })],
  SKY_ATTACK: gen => [new ChargeAttr(), ...(gen >= 3 ? [new FlinchAttr(secondary)] : [])],
  // pokeemerald BattleScript_SecondTurnSemiInvulnerable: Bounce sets MOVE_EFFECT_PARALYSIS (30%).
  SEMI_INVULNERABLE: (gen, def) => [new ChargeAttr(), ...(def.id === 340 ? [new StatusEffectAttr(STATUS.PARALYZE, secondary)] : [])],
  RECHARGE: () => [new RechargeAttr()],
  RAMPAGE: () => [new RampageAttr()],
  TRAP: () => [new TrapAttr()],

  // ─── Fixed damage ─────────────────────────────────────────────────────────
  SONICBOOM: () => [new FixedDamageAttr(20)],
  DRAGON_RAGE: () => [new FixedDamageAttr(40)],
  LEVEL_DAMAGE: () => [new FixedDamageAttr('level')],
  SUPER_FANG: () => [new FixedDamageAttr('halfHp')],
  PSYWAVE: () => [new FixedDamageAttr('psywave')],
  OHKO: () => [new OhkoAttr()],

  // ─── Protection, weather, field ───────────────────────────────────────────
  PROTECT: () => [new ProtectAttr(VOLATILE.PROTECTED)],
  ENDURE: () => [new ProtectAttr(VOLATILE.ENDURING)],
  RAIN_DANCE: () => [new WeatherChangeAttr(WEATHER.RAIN)],
  SUNNY_DAY: () => [new WeatherChangeAttr(WEATHER.SUN)],
  SANDSTORM: () => [new WeatherChangeAttr(WEATHER.SANDSTORM)],
  HAIL: () => [new WeatherChangeAttr(WEATHER.HAIL)],
  HAZE: () => [new HazeAttr()],
  FOCUS_ENERGY: () => [new AddTagAttr(VOLATILE.FOCUS_ENERGY, self)],
  LEECH_SEED: () => [new AddTagAttr(VOLATILE.SEEDED, { failIfTypes: ['GRASS'], state: p => ({ sourceIndex: p.user.index }) })],
  MEAN_LOOK: () => [new AddTagAttr(VOLATILE.TRAPPED, { state: p => ({ sourceIndex: p.user.index }) })],
  SPLASH: () => [new MessageAttr('splash')],

  // ─── Variable power ───────────────────────────────────────────────────────
  LOW_KICK: () => [new WeightPowerAttr()],
  FLAIL: () => [new LowHpPowerAttr()],
  ERUPTION: () => [new HpRatioPowerAttr()],
  RETURN: () => [new FriendshipPowerAttr(false)],
  FRUSTRATION: () => [new FriendshipPowerAttr(true)],
  MAGNITUDE: () => [new MagnitudePowerAttr()],
  PRESENT: () => [new PresentAttr()],
  HIDDEN_POWER: () => [new HiddenPowerAttr()],
  WEATHER_BALL: () => [new WeatherBallAttr()],
  FACADE: () => [new FacadeAttr()],
  SMELLINGSALT: () => [new SmellingSaltAttr()],
  REVENGE: () => [new RevengeAttr()],
  FURY_CUTTER: () => [new FuryCutterAttr()],
  ROLLOUT: () => [new RolloutAttr()],
  TRIPLE_KICK: () => [new TripleKickAttr()],
  FALSE_SWIPE: () => [new FalseSwipeAttr()],
  BRICK_BREAK: () => [new BrickBreakAttr()],
  SECRET_POWER: () => [new SecretPowerAttr()],
  SPIT_UP: () => [new SpitUpAttr()],

  // ─── Move rules ───────────────────────────────────────────────────────────
  DREAM_EATER: () => [targetAsleep, new DrainAttr(1 / 2, { liquidOoze: false })],
  SNORE: () => [userAsleep, new FlinchAttr(secondary)],
  ENDEAVOR: () => [new EndeavorAttr()],
  RECOIL_IF_MISS: () => [new CrashOnMissAttr()],
  PAY_DAY: () => [new PayDayAttr()],
  RAPID_SPIN: () => [new RapidSpinAttr()],

  // ─── Side conditions (Gen 1 screens and Mist are volatiles on the user) ───
  REFLECT: gen => [gen === 1 ? new AddTagAttr(VOLATILE.REFLECT_GEN1, self) : new SideConditionAttr(SIDE_CONDITION.REFLECT)],
  LIGHT_SCREEN: gen => [gen === 1 ? new AddTagAttr(VOLATILE.LIGHT_SCREEN_GEN1, self) : new SideConditionAttr(SIDE_CONDITION.LIGHT_SCREEN)],
  MIST: gen => [gen === 1 ? new AddTagAttr(VOLATILE.MIST_GEN1, self) : new SideConditionAttr(SIDE_CONDITION.MIST)],
  SAFEGUARD: () => [new SideConditionAttr(SIDE_CONDITION.SAFEGUARD)],
  SPIKES: () => [new SideConditionAttr(SIDE_CONDITION.SPIKES, { foeSide: true })],
  MUD_SPORT: () => [new AddTagAttr(VOLATILE.MUD_SPORT, self)],
  WATER_SPORT: () => [new AddTagAttr(VOLATILE.WATER_SPORT, self)],

  // ─── Status moves ─────────────────────────────────────────────────────────
  BELLY_DRUM: () => [new BellyDrumAttr()],
  PAIN_SPLIT: () => [new PainSplitAttr()],
  MEMENTO: () => [new MementoAttr()],
  SUBSTITUTE: () => [new SubstituteAttr()],
  FUTURE_SIGHT: () => [new FutureAttackAttr()],
  WISH: () => [new WishAttr()],
  CURSE: () => [new CurseAttr()],
  HEAL_BELL: () => [new HealBellAttr()],
  REFRESH: () => [new RefreshAttr()],
  PSYCH_UP: () => [new PsychUpAttr()],
  STOCKPILE: () => [new StockpileAttr()],
  SWALLOW: () => [new SwallowAttr()],
  YAWN: () => [new YawnAttr()],
  NIGHTMARE: () => [new NightmareAttr()],
  ATTRACT: () => [new AttractAttr()],
  PERISH_SONG: () => [new PerishSongAttr()],
  LOCK_ON: () => [new LockOnAttr()],
  FORESIGHT: () => [new ForesightAttr()],
  DESTINY_BOND: () => [new RefreshTagAttr(VOLATILE.DESTINY_BOND, 'destinyBond')],
  CHARGE: gen => [
    new RefreshTagAttr(VOLATILE.CHARGED, 'charging', { turns: 2 }),
    ...(gen >= 4 ? [new StatStageChangeAttr({ spDefense: 1 }, self)] : []),
  ],
  INGRAIN: () => [new AddTagAttr(VOLATILE.INGRAIN, self)],
  HELPING_HAND: () => [new HelpingHandAttr()],
  FOLLOW_ME: () => [new RefreshTagAttr(VOLATILE.FOLLOW_ME, 'centerOfAttention')],
  MAGIC_COAT: () => [magicCoat()],
  SNATCH: () => [snatch()],
  METRONOME: () => [new MetronomeAttr()],
  MIRROR_MOVE: () => [new MirrorMoveAttr()],
  SLEEP_TALK: () => [new SleepTalkAttr()],
  ASSIST: () => [new AssistAttr()],
  NATURE_POWER: () => [new NaturePowerAttr()],
  MIMIC: () => [new MimicAttr()],
  SKETCH: () => [new SketchAttr()],
  TRANSFORM: () => [new TransformAttr()],
  ROLE_PLAY: () => [new RolePlayAttr()],
  SKILL_SWAP: () => [new SkillSwapAttr()],
  THIEF: () => [new StealItemAttr()],
  KNOCK_OFF: () => [new KnockOffAttr()],
  TRICK: () => [new TrickAttr()],
  RECYCLE: () => [new RecycleAttr()],
  CAMOUFLAGE: () => [new CamouflageAttr()],
  CONVERSION: () => [new ConversionAttr()],
  CONVERSION_2: () => [new Conversion2Attr()],

  // ─── Move restrictions ────────────────────────────────────────────────────
  DISABLE: () => [new DisableAttr()],
  ENCORE: () => [new EncoreAttr()],
  TAUNT: () => [new TauntAttr()],
  TORMENT: () => [new TormentAttr()],
  IMPRISON: () => [new ImprisonAttr()],
  SPITE: () => [new SpiteAttr()],
  GRUDGE: () => [new GrudgeAttr()],

  // ─── Reactive moves (engine records the damage; see reactiveAttrs.js) ─────
  COUNTER: () => [new CounterAttr('physical')],
  MIRROR_COAT: () => [new CounterAttr('special')],
  BIDE: () => [new BideAttr()],
  RAGE: () => [new RageAttr()],
  UPROAR: () => [new UproarAttr()],
  // Focus Punch: the engine announces it at turn start and cancels it when the user was hit.
  FOCUS_PUNCH: () => [],

  // ─── Switching and fleeing (see switchMoveAttrs.js) ───────────────────────
  ROAR: () => [new ForceSwitchAttr()],
  TELEPORT: () => [new TeleportAttr()],
  BATON_PASS: () => [new BatonPassAttr()],
  PURSUIT: () => [new PursuitAttr()],
  BEAT_UP: () => [new BeatUpAttr()],

  // ─── Gen 4+ moves ─────────────────────────────────────────────────────────
  ...POWER_EFFECTS,
  ...STATUS_EFFECTS,
  ...GEN9_EFFECTS,
};

function statAttrs(effect) {
  const m = STAT_EFFECT.exec(effect);
  if (!m) return null;
  const [, stat, dir, two, hit] = m;
  const delta = (two ? 2 : 1) * (dir === 'UP' ? 1 : -1);
  return [new StatStageChangeAttr({ [STAT_KEY[stat]]: delta }, { selfTarget: dir === 'UP', secondary: !!hit })];
}

const cache = new Map();

/**
 * The attr list for a move in a generation, or null when the effect has no attrs yet
 * (the move is then plain damage, or "But nothing happened!" for a status move).
 * Plain effects return an empty list.
 *
 * @param {{id:number, effect:string|null}} def
 * @param {number|object} [generation=3]
 * @returns {ReadonlyArray<import('./MoveAttr.js').default>|null}
 */
export function getEffectAttrs(def, generation = 3) {
  const gen = genNumber(generation);
  const effect = canonicalEffect(def);
  const key = `${gen}:${def.id}:${effect}`;
  if (cache.has(key)) return cache.get(key);
  let attrs = null;
  if (PLAIN_EFFECTS.has(effect)) attrs = [];
  else if (BUILDERS[effect]) attrs = BUILDERS[effect](gen, def);
  else attrs = statAttrs(effect);
  const out = attrs ? Object.freeze(attrs) : null;
  cache.set(key, out);
  return out;
}
