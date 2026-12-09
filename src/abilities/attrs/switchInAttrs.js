import AbAttr from '../AbAttr.js';
import {
  isIcy, isRainy, isSunny, primalWeatherBlockText, weatherChangeBlocked, weatherFor, weatherTurns, WEATHER,
} from '../../weather.js';
import { feature } from '../../mechanics/features.js';
import { adjacentTo } from '../../battleEnums.js';

// ─── Weather ────────────────────────────────────────────────────────────────

/**
 * Drizzle / Drought / Sand Stream / Snow Warning (pokeemerald ABILITYEFFECT_ON_SWITCHIN, pokeemerald-expansion
 * TryChangeWeatherWithAbility): set the weather and print the ability's text. Gen 3–5 ability weather has no turn
 * limit; with the `useModernAbilityWeather` battle feature (Gen 6+) it lasts 5 turns, 8 with the weather's rock
 * held. It replaces the same weather set by a move and only fails when that weather is already permanent. Under a
 * primal weather it shows the ability and that weather's message instead ("There is no relief from this heavy
 * rain!" …).
 *
 * Snow Warning's weather is the `iceWeather` battle feature's (hail, or snow from Gen 9); a weather with an entry in
 * `messages` uses that text.
 */
export class WeatherOnSwitchInAbAttr extends AbAttr {
  static key = 'WeatherOnSwitchInAbAttr';
  static defaultTrigger = 'switchIn';

  /**
   * @param {string} weather   - WEATHER key
   * @param {string} message   - Template key ('abilityMadeItRain' …)
   * @param {{messages?: Object<string, string>}} [opts] - messages: weather → template key, for a weather the
   *   rules swap in (Snow Warning's snow)
   */
  constructor(weather, message, opts = {}) {
    const { messages, ...rest } = opts;
    super(rest);
    this.weather = weather;
    this.message = message;
    this.messages = messages ?? {};
  }

  /** The weather set under the battle's rules (Snow Warning: hail or snow). */
  weatherFor(ctx) {
    return this.weather === WEATHER.HAIL ? feature(ctx.rules ?? ctx.generation, 'iceWeather') : this.weather;
  }

  turns(ctx, holder) {
    if (!feature(ctx.rules ?? ctx.generation, 'useModernAbilityWeather')) return null;
    return weatherTurns(this.weatherFor(ctx), holder?.holdEffect);
  }

  canApply(p) {
    const field = p.ctx.fieldWeather ?? { weather: p.ctx.weather, turns: null };
    return !(field.weather === this.weatherFor(p.ctx) && field.turns == null);
  }

  apply(p) {
    const { ctx, holder } = p;
    const weather = this.weatherFor(ctx);
    const current = ctx.fieldWeather?.weather ?? ctx.weather;
    if (weatherChangeBlocked(current, weather)) {
      ctx.message(primalWeatherBlockText(current));
      return true;
    }
    ctx.setWeather(weather, { turns: this.turns(ctx, holder), source: holder, silent: true, replaceTemporary: true });
    ctx.message(this.messages[weather] ?? this.message, { pokemon: holder, ability: p.ability.id });
    return true;
  }
}

/**
 * Desolate Land / Primordial Sea / Delta Stream (Gen 6; pokeemerald-expansion ABILITYEFFECT_ON_SWITCHIN): set
 * extremely harsh sunlight, heavy rain or strong winds with no end, replacing any weather, a primal one included.
 * The weather lasts while a battler with the ability is on the field: the engine ends it when the last one leaves
 * (pokeemerald-expansion BS_TryToClearPrimalWeather).
 */
export class PrimalWeatherAbAttr extends AbAttr {
  static key = 'PrimalWeatherAbAttr';
  static defaultTrigger = 'switchIn';

  /**
   * @param {string} weather - WEATHER.HARSH_SUN | HEAVY_RAIN | STRONG_WINDS
   * @param {string} message - Template key ('extremelyHarshSunStarted' …)
   */
  constructor(weather, message, opts = {}) {
    super(opts);
    this.weather = weather;
    this.message = message;
  }

  canApply(p) {
    return (p.ctx.fieldWeather?.weather ?? p.ctx.weather) !== this.weather;
  }

  apply(p) {
    const { ctx, holder } = p;
    ctx.setWeather(this.weather, { turns: null, source: holder, silent: true });
    ctx.message(this.message, { pokemon: holder, ability: p.ability.id });
    return true;
  }
}

// ─── Intimidate / Trace (pending until the action ends) ─────────────────────

/** Abilities that stop Intimidate (pokeemerald BattleScript_IntimidateActivates). */
export const INTIMIDATE_BLOCKERS = new Set(['CLEAR_BODY', 'HYPER_CUTTER', 'WHITE_SMOKE']);

/**
 * Intimidate (pokeemerald ABILITYEFFECT_INTIMIDATE1, BattleScript_IntimidateActivates): runs on
 * the `pendingSwitchIn` hook, pass 0, after every switch-in effect of the action. Each foe in
 * battler order: skipped behind a Substitute; Clear Body / Hyper Cutter / White Smoke print
 * "prevented … from working!"; otherwise Attack −1 ignoring Mist (STAT_CHANGE_NOT_PROTECT_AFFECTED),
 * silent when it can't fall any further.
 */
export class IntimidateAbAttr extends AbAttr {
  static key = 'IntimidateAbAttr';
  static defaultTrigger = 'pendingSwitchIn';
  static pass = 0;

  canApply(p) {
    return p.pass === IntimidateAbAttr.pass && !p.holder.fainted;
  }

  apply(p) {
    const { ctx, holder } = p;
    // Triples: adjacent foes only (Showdown `adjacentFoes()`).
    const foes = adjacentTo(ctx, holder, ctx.opponents(holder)).filter(f => !f.fainted).sort((a, b) => a.index - b.index);
    for (const foe of foes) {
      if (foe.hasTag('SUBSTITUTE')) continue;
      const blocker = [foe.ability, foe.passive].find(a => INTIMIDATE_BLOCKERS.has(a));
      if (blocker) {
        ctx.showAbility?.(foe, blocker);
        ctx.message('preventedFromWorking', { pokemon: foe, ability: blocker, target: holder, otherAbility: p.ability.id });
        continue;
      }
      const applied = ctx.changeStatStages(foe, { attack: -1 }, { source: holder, ignoreMist: true, silent: true, byAbility: true });
      if (applied.attack) ctx.message('cutsAttack', { pokemon: holder, ability: p.ability.id, target: foe });
    }
    return true;
  }
}

/**
 * Abilities Trace can't copy: none in Gen 3; Trace, Multitype and Forecast from Gen 4; Flower Gift,
 * Illusion, Imposter and Zen Mode too from Gen 5.
 * @param {number|object} generation
 * @returns {Set<string>}
 */
export function untraceable(generation) {
  const g = feature(generation, 'abilityGen');
  if (g <= 3) return new Set();
  const list = ['TRACE', 'MULTITYPE', 'FORECAST'];
  if (g >= 5) list.push('FLOWER_GIFT', 'ILLUSION', 'IMPOSTER', 'ZEN_MODE');
  return new Set(list);
}

/**
 * Trace (pokeemerald ABILITYEFFECT_TRACE): `pendingSwitchIn` pass 1. Copies the ability of a foe
 * that has one and still has HP; with two such foes in doubles one is picked at random (label
 * `trace`). In Gen 3 it can copy anything, Trace included (`untraceable` lists what later gens refuse). With no foe to copy it stays pending and tries
 * again after the next action (STATUS3_TRACE stays set).
 */
export class TraceAbAttr extends AbAttr {
  static key = 'TraceAbAttr';
  static defaultTrigger = 'pendingSwitchIn';
  static pass = 1;

  candidates(p) {
    const blocked = untraceable(p.ctx.rules ?? p.ctx.generation);
    return adjacentTo(p.ctx, p.holder, p.ctx.opponents(p.holder))
      .filter(f => !f.fainted && f.ability && !blocked.has(f.ability)).sort((a, b) => a.index - b.index);
  }

  canApply(p) {
    return p.pass === TraceAbAttr.pass && !p.holder.fainted && this.candidates(p).length > 0;
  }

  apply(p) {
    const { ctx, holder } = p;
    const list = this.candidates(p);
    const foe = list.length > 1 ? list[ctx.rng.int(2, 'trace')] : list[0];
    const ability = foe.ability;
    ctx.setAbility(holder, ability, { silent: true });
    ctx.message('traced', { pokemon: holder, target: foe, ability });
    return true;
  }
}

// ─── Forecast / Cloud Nine ──────────────────────────────────────────────────

/**
 * Castform form and type for an effective weather (pokeemerald CastformDataTypeChange). Extremely harsh sunlight
 * counts as sun, heavy rain as rain and snow as hail (pokeemerald-expansion).
 */
export function castformFormFor(weather) {
  if (isSunny(weather)) return { form: 'SUNNY', type: 'FIRE' };
  if (isRainy(weather)) return { form: 'RAINY', type: 'WATER' };
  if (isIcy(weather)) return { form: 'SNOWY', type: 'ICE' };
  return { form: 'NORMAL', type: 'NORMAL' };
}

/**
 * Forecast: Castform takes the type of the effective weather (Fire / Water / Ice, else Normal)
 * whenever it differs. The engine runs the `formCheck` hook on every battler after it switches
 * in, after a weather change and after every action (pokeemerald ABILITYEFFECT_FORECAST in
 * HandleFaintedMonActions). Only Castform changes; Forecast on anything else does nothing.
 */
export class ForecastAbAttr extends AbAttr {
  static key = 'ForecastAbAttr';
  static defaultTrigger = 'formCheck';
  static showAbility = false;

  canApply(p) {
    const { holder } = p;
    if (holder.fainted || String(holder.species).toUpperCase() !== 'CASTFORM') return false;
    const { type } = castformFormFor(weatherFor(p.ctx.weather, holder.holdEffect));
    return !(holder.types.length === 1 && holder.types[0] === type);
  }

  apply(p) {
    const { ctx, holder } = p;
    const { form, type } = castformFormFor(weatherFor(ctx.weather, holder.holdEffect));
    ctx.setTypes(holder, [type], { silent: true });
    ctx.changeForm?.(holder, form);
    ctx.message('castformTransformed', { pokemon: holder });
    return true;
  }
}

/**
 * Cloud Nine / Air Lock: weather has no effect while the holder is on the field. The suppression
 * itself is a field query (the engine's effective weather); on switch-in the engine's form check
 * turns a weather Castform back to Normal (pokeemerald ON_SWITCHIN case ABILITY_CLOUD_NINE).
 */
export class SuppressWeatherAbAttr extends AbAttr {
  static key = 'SuppressWeatherAbAttr';
  static showAbility = false;
}
