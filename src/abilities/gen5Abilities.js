import { WEATHER } from '../weather.js';
import { FormulaAbAttr } from './attrs/markerAttrs.js';
import { TypeAbsorbStatAbAttr } from './attrs/blockAttrs.js';
import { StatDropImmunityAbAttr, WeatherDamageImmunityAbAttr } from './attrs/immunityAttrs.js';
import { RoughSkinAbAttr } from './attrs/contactAttrs.js';
import { HarvestAbAttr, HealerAbAttr, RegeneratorAbAttr } from './attrs/endTurnAttrs.js';
import { HitStatAbAttr, DefiantAbAttr, MoxieAbAttr, MoodyAbAttr } from './attrs/statAttrs.js';
import { CursedBodyAbAttr, MummyAbAttr, PickpocketAbAttr, PoisonTouchAbAttr } from './attrs/hitAttrs.js';
import {
  AnnounceAbAttr, ImposterAbAttr, IllusionAbAttr, ZenModeAbAttr, TelepathyAbAttr,
} from './attrs/fieldAttrs.js';
import {
  DAMAGE, ABILITY_DAMAGE, ACCURACY, TURN_ORDER, MOLD_BREAKING, WEIGHT, formula,
} from './defPlaces.js';

// ─── Gen 5 abilities (Black / White; alphabetical) ──────────────────────────
// The 41 abilities pokebw2 adds after Bad Dreams (generated/abilities.txt).

/** Ability key → attr list factory. */
export const GEN5 = {
  ANALYTIC: formula(DAMAGE),
  BIG_PECKS: () => [new StatDropImmunityAbAttr(['defense'])],
  CONTRARY: formula(`${ABILITY_DAMAGE} abilityStatDelta (ctx.changeStatStages inverts every change)`),
  CURSED_BODY: () => [new CursedBodyAbAttr()],
  DEFEATIST: formula(DAMAGE),
  DEFIANT: () => [new DefiantAbAttr()],
  FLARE_BOOST: formula(DAMAGE),
  FRIEND_GUARD: formula(DAMAGE),
  HARVEST: () => [new HarvestAbAttr()],
  HEALER: () => [new HealerAbAttr()],
  HEAVY_METAL: formula(`${WEIGHT} ×2`),
  ILLUSION: () => [new IllusionAbAttr()],
  IMPOSTER: () => [new ImposterAbAttr()],
  INFILTRATOR: formula(`${DAMAGE} (Reflect / Light Screen ignored)`),
  IRON_BARBS: () => [new RoughSkinAbAttr({ divisor: 8 })],
  JUSTIFIED: () => [new HitStatAbAttr({ attack: 1 }, { types: ['DARK'] })],
  LIGHT_METAL: formula(`${WEIGHT} ×0.5`),
  MAGIC_BOUNCE: formula('engine status moves (reflected back, like Magic Coat)'),
  MOODY: () => [new MoodyAbAttr()],
  MOXIE: () => [new MoxieAbAttr()],
  MULTISCALE: formula(DAMAGE),
  MUMMY: () => [new MummyAbAttr()],
  OVERCOAT: () => [new WeatherDamageImmunityAbAttr(null)],
  PICKPOCKET: () => [new PickpocketAbAttr()],
  POISON_TOUCH: () => [new PoisonTouchAbAttr()],
  PRANKSTER: formula(TURN_ORDER),
  RATTLED: () => [new HitStatAbAttr({ speed: 1 }, { types: ['BUG', 'GHOST', 'DARK'] })],
  REGENERATOR: () => [new RegeneratorAbAttr()],
  SAND_FORCE: () => [new FormulaAbAttr(DAMAGE), new WeatherDamageImmunityAbAttr([WEATHER.SANDSTORM])],
  SAND_RUSH: () => [new FormulaAbAttr(TURN_ORDER), new WeatherDamageImmunityAbAttr([WEATHER.SANDSTORM])],
  SAP_SIPPER: () => [new TypeAbsorbStatAbAttr('GRASS', 'attack')],
  SHEER_FORCE: formula(`${DAMAGE} + moves/attrs/MoveAttr.js rollChance (no secondary effects)`),
  TELEPATHY: () => [new TelepathyAbAttr()],
  TERAVOLT: () => [new AnnounceAbAttr('radiatingBurstingAura'), new FormulaAbAttr(MOLD_BREAKING)],
  TOXIC_BOOST: formula(DAMAGE),
  TURBOBLAZE: () => [new AnnounceAbAttr('radiatingBlazingAura'), new FormulaAbAttr(MOLD_BREAKING)],
  UNNERVE: () => [
    new AnnounceAbAttr('tooNervousToEat'),
    new FormulaAbAttr('engine Berries (the holder\'s foes cannot eat them)'),
  ],
  VICTORY_STAR: formula(ACCURACY),
  WEAK_ARMOR: () => [new HitStatAbAttr({ defense: -1, speed: 1 }, { physical: true })],
  WONDER_SKIN: formula(`${ACCURACY} (status moves at most 50% accurate)`),
  ZEN_MODE: () => [new ZenModeAbAttr()],
};
