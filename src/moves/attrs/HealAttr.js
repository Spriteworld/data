import MoveAttr from './MoveAttr.js';
import { genNumber, normalizeKey } from '../../mechanics/util.js';
import { isRainy, isSunny, isWeather, weatherFor, WEATHER } from '../../weather.js';

/**
 * Heals the user by a fraction of its max HP (minimum 1). Fails (ctx message `hpFull`) at full HP.
 * `fraction: 'weather'` is Morning Sun / Synthesis / Moonlight:
 * - Gen 3+ (pokeemerald): 1/2 with no weather, 2/3 in sun, 1/4 in any other weather. Extremely harsh sunlight
 *   counts as sun; strong winds as no weather; fog, snow and heavy rain as other weather; a Utility Umbrella holder
 *   is out of sun and rain (pokeemerald-expansion: the attacker's weather without strong winds).
 * - Gen 2: 1/2, doubled in sun, halved in rain or sandstorm (time of day is ignored).
 */
export default class HealAttr extends MoveAttr {
  static key = 'HealAttr';

  /** @param {number|'weather'} fraction */
  constructor(fraction = 1 / 2, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.fraction = fraction;
  }

  /**
   * Amount healed for a max HP in the current weather.
   * @param {object} ctx
   * @param {number} maxHp
   * @param {string|null} [holdEffect] - the user's hold effect (Utility Umbrella)
   */
  amount(ctx, maxHp, holdEffect = null) {
    if (this.fraction !== 'weather') return Math.max(1, Math.floor(maxHp * this.fraction));
    const weather = weatherFor(ctx.weather, holdEffect);
    if (genNumber(ctx.generation) <= 2) {
      const base = Math.floor(maxHp / 2);
      if (isSunny(weather)) return maxHp;
      if (isRainy(weather) || normalizeKey(weather) === 'SANDSTORM') return Math.max(1, Math.floor(base / 2));
      return Math.max(1, base);
    }
    if (!isWeather(weather) || normalizeKey(weather) === WEATHER.STRONG_WINDS) return Math.max(1, Math.floor(maxHp / 2));
    if (isSunny(weather)) return Math.max(1, Math.floor(maxHp * 20 / 30));
    return Math.max(1, Math.floor(maxHp / 4));
  }

  apply(p) {
    const mon = this.subject(p);
    if (mon.hp >= mon.maxHp) {
      p.ctx.message('hpFull', { pokemon: mon });
      return true;
    }
    p.ctx.heal(mon, this.amount(p.ctx, mon.maxHp, mon.holdEffect), { cause: 'move', source: p.user });
    return true;
  }
}
