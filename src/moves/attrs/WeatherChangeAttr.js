import MoveAttr from './MoveAttr.js';
import { feature } from '../../mechanics/features.js';
import { primalWeatherBlockText, weatherChangeBlocked, weatherTurns, WEATHER } from '../../weather.js';

/**
 * Rain Dance / Sunny Day / Sandstorm / Hail (pokeemerald-expansion Cmd_setfieldweather, TryChangeBattleWeather):
 * - 5 turns, or 8 when the user holds the weather's rock (Damp / Heat / Smooth / Icy Rock, Gen 4 held items).
 * - Hail sets the `iceWeather` battle feature's weather: hail, or snow from Gen 9 (the move itself is gone there: Snowscape
 *   replaced it).
 * - Fails when that weather is already up. Under a primal weather (extremely harsh sunlight, heavy rain, strong
 *   winds) it fails after that weather's message ("The extremely harsh sunlight was not lessened at all!" …).
 */
export default class WeatherChangeAttr extends MoveAttr {
  static key = 'WeatherChangeAttr';

  /** @param {string} weather - data WEATHER value */
  constructor(weather, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.weather = weather;
  }

  /** The weather the move sets under the battle's rules. */
  weatherFor(ctx) {
    return this.weather === WEATHER.HAIL ? feature(ctx.rules ?? ctx.generation, 'iceWeather') : this.weather;
  }

  apply(p) {
    const { ctx, user } = p;
    const weather = this.weatherFor(ctx);
    const current = ctx.fieldWeather?.weather ?? ctx.weather;
    if (current !== weather && weatherChangeBlocked(current, weather)) {
      ctx.message(primalWeatherBlockText(current));
      return false;
    }
    return ctx.setWeather(weather, { turns: weatherTurns(weather, user.holdEffect), source: user });
  }
}
