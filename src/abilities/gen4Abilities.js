import { WEATHER } from '../weather.js';
import { FormulaAbAttr, NoBattleEffectAbAttr } from './attrs/markerAttrs.js';
import { WeatherOnSwitchInAbAttr } from './attrs/switchInAttrs.js';
import { TypeAbsorbHealAbAttr, TypeAbsorbStatAbAttr } from './attrs/blockAttrs.js';
import { WeatherDamageImmunityAbAttr, WeatherStatusImmunityAbAttr } from './attrs/immunityAttrs.js';
import { WeatherHpAbAttr, HydrationAbAttr, BadDreamsAbAttr } from './attrs/endTurnAttrs.js';
import { DownloadAbAttr, AngerPointAbAttr, SteadfastAbAttr } from './attrs/statAttrs.js';
import { AftermathAbAttr } from './attrs/hitAttrs.js';
import {
  AnnounceAbAttr, AnticipationAbAttr, ForewarnAbAttr, FriskAbAttr, FlowerGiftAbAttr, SlowStartAbAttr,
} from './attrs/fieldAttrs.js';
import {
  DAMAGE, ABILITY_DAMAGE, CRIT, ACCURACY, TURN_ORDER, MOLD_BREAKING, formula,
} from './defPlaces.js';

// ─── Gen 4 abilities (Diamond / Pearl / Platinum; alphabetical) ─────────────
// The 47 abilities pokeplatinum adds after Air Lock (generated/abilities.txt). Behaviour is the Gen 4
// version unless an attr carries `since: 5` (the abilityGen feature picks it).

/** Ability key → attr list factory. */
export const GEN4 = {
  ADAPTABILITY: formula(`${DAMAGE} (STAB ×2)`),
  AFTERMATH: () => [new AftermathAbAttr()],
  ANGER_POINT: () => [new AngerPointAbAttr()],
  ANTICIPATION: () => [new AnticipationAbAttr()],
  BAD_DREAMS: () => [new BadDreamsAbAttr()],
  DOWNLOAD: () => [new DownloadAbAttr()],
  DRY_SKIN: () => [
    new TypeAbsorbHealAbAttr('WATER', { until: 4 }),
    new TypeAbsorbHealAbAttr('WATER', { statusMoves: true, since: 5 }),
    new WeatherHpAbAttr(WEATHER.RAIN, 1 / 8),
    new WeatherHpAbAttr(WEATHER.SUN, -1 / 8),
    new FormulaAbAttr(`${DAMAGE} (Fire ×1.25)`),
  ],
  FILTER: formula(DAMAGE),
  FLOWER_GIFT: () => [new FlowerGiftAbAttr(), new FormulaAbAttr(DAMAGE)],
  FOREWARN: () => [new ForewarnAbAttr()],
  FRISK: () => [new FriskAbAttr()],
  GLUTTONY: formula('items/held/attrs/restoreAttrs.js pinch Berries (eaten at half HP instead of a quarter)'),
  HEATPROOF: formula(`${DAMAGE} + engine burn damage (both halved)`),
  HONEY_GATHER: () => [new NoBattleEffectAbAttr('May gather Honey after a battle')],
  HYDRATION: () => [new HydrationAbAttr()],
  ICE_BODY: () => [new WeatherHpAbAttr(WEATHER.HAIL, 1 / 16), new WeatherDamageImmunityAbAttr([WEATHER.HAIL])],
  IRON_FIST: formula(DAMAGE),
  KLUTZ: formula('engine held items (the holder\'s item does nothing)'),
  LEAF_GUARD: () => [new WeatherStatusImmunityAbAttr(WEATHER.SUN)],
  MAGIC_GUARD: () => [
    new WeatherDamageImmunityAbAttr(null),
    new FormulaAbAttr('engine ctx.damage (only direct damage from moves; no recoil, poison, burn, Leech Seed …)'),
  ],
  MOLD_BREAKER: () => [new AnnounceAbAttr('breaksTheMold'), new FormulaAbAttr(MOLD_BREAKING)],
  MOTOR_DRIVE: () => [new TypeAbsorbStatAbAttr('ELECTRIC', 'speed')],
  MULTITYPE: () => [new NoBattleEffectAbAttr('Arceus\'s type follows its held Plate (the species form); cannot be copied, swapped or replaced')],
  NO_GUARD: formula(ACCURACY),
  NORMALIZE: formula('engine move type (every move the holder uses is Normal)'),
  POISON_HEAL: formula('engine EndTurn poison step (heals maxHP/8 instead)'),
  QUICK_FEET: formula(TURN_ORDER),
  RECKLESS: formula(DAMAGE),
  RIVALRY: formula(DAMAGE),
  SCRAPPY: formula(DAMAGE),
  SIMPLE: formula(`${ABILITY_DAMAGE} readStage (Gen 4) / abilityStatDelta (Gen 5)`),
  SKILL_LINK: formula('moves/attrs/MultiHitAttr.js (2–5 hit moves always hit 5 times)'),
  SLOW_START: () => [new SlowStartAbAttr(), new FormulaAbAttr(`${DAMAGE} + ${TURN_ORDER}`)],
  SNIPER: formula(DAMAGE),
  SNOW_CLOAK: () => [new FormulaAbAttr(ACCURACY), new WeatherDamageImmunityAbAttr([WEATHER.HAIL])],
  SNOW_WARNING: () => [new WeatherOnSwitchInAbAttr(WEATHER.HAIL, 'abilityWhippedUpHailstorm', {
    messages: { [WEATHER.SNOW]: 'abilityMadeItSnow' },
  })],
  SOLAR_POWER: () => [new FormulaAbAttr(DAMAGE), new WeatherHpAbAttr(WEATHER.SUN, -1 / 8)],
  SOLID_ROCK: formula(DAMAGE),
  STALL: formula(TURN_ORDER),
  STEADFAST: () => [new SteadfastAbAttr()],
  // Redirection is engine targeting (lightningRodTarget, generalised); the immunity and Sp. Atk +1 came in Gen 5.
  STORM_DRAIN: () => [
    new TypeAbsorbStatAbAttr('WATER', 'spAttack', { since: 5 }),
    new FormulaAbAttr('engine targeting (redirects one-target Water moves in doubles)'),
  ],
  SUPER_LUCK: formula(CRIT),
  TANGLED_FEET: formula(ACCURACY),
  TECHNICIAN: formula(DAMAGE),
  TINTED_LENS: formula(DAMAGE),
  UNAWARE: formula(`${DAMAGE} + ${ACCURACY}`),
  UNBURDEN: formula(`${TURN_ORDER} (Speed ×2 once VOLATILE.UNBURDEN is set by the engine)`),
};
