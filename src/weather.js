/**
 * Battle weather keys and the families the rules read them by.
 *
 * Gen 3 has four weathers. Gen 4 adds fog, Gen 6 the primal weathers (Desolate Land's extremely harsh sunlight,
 * Primordial Sea's heavy rain, Delta Stream's strong winds) and Gen 9 snow. A rule that reads sun also reads
 * extremely harsh sunlight, one that reads rain also reads heavy rain, and hail and snow are both icy weather
 * (pokeemerald-expansion B_WEATHER_SUN / B_WEATHER_RAIN / B_WEATHER_ICY_ANY).
 *
 * Light fog, wind and volcanic ash are Spriteworld's own: no move or ability sets them, only the map a battle is on.
 * A battle may start in any weather, whatever its generation (docs/BattleRules.md).
 */
export const WEATHER = {
  SUN: 'SUN',
  RAIN: 'RAIN',
  SANDSTORM: 'SANDSTORM',
  HAIL: 'HAIL',
  SNOW: 'SNOW',
  FOG: 'FOG',
  LIGHT_FOG: 'LIGHT_FOG',
  WIND: 'WIND',
  ASH: 'ASH',
  HARSH_SUN: 'HARSH_SUN',
  HEAVY_RAIN: 'HEAVY_RAIN',
  STRONG_WINDS: 'STRONG_WINDS',
  NONE: 'NONE'
};

/** 'harsh sun', 'Harsh_Sun' … → 'HARSH_SUN'; '' for none. */
const key = w => (w ? String(w).trim().replace(/[\s-]+/g, '_').toUpperCase() : '');

// ─── Families ───────────────────────────────────────────────────────────────

/** Sun or extremely harsh sunlight. */
export const isSunny = w => key(w) === WEATHER.SUN || key(w) === WEATHER.HARSH_SUN;

/** Rain or heavy rain. */
export const isRainy = w => key(w) === WEATHER.RAIN || key(w) === WEATHER.HEAVY_RAIN;

/** Hail or snow. */
export const isIcy = w => key(w) === WEATHER.HAIL || key(w) === WEATHER.SNOW;

/** Extremely harsh sunlight, heavy rain or strong winds: set by an ability, with no end while it is out. */
export const isPrimalWeather = w => [WEATHER.HARSH_SUN, WEATHER.HEAVY_RAIN, WEATHER.STRONG_WINDS].includes(key(w));

/**
 * Whether `weather` counts as `wanted` for a rule: sun takes in extremely harsh sunlight, rain heavy rain, and hail
 * snow (Ice Body, Snow Cloak, Slush Rush, Castform). Any other weather only matches itself.
 * @param {string|null} weather
 * @param {string} wanted - WEATHER key the rule names
 */
export function weatherIs(weather, wanted) {
  switch (key(wanted)) {
    case WEATHER.SUN: return isSunny(weather);
    case WEATHER.RAIN: return isRainy(weather);
    case WEATHER.HAIL: return isIcy(weather);
    default: return isWeather(weather) && key(weather) === key(wanted);
  }
}

/**
 * Weather that halves Solar Beam and Solar Blade: rain, sandstorm, hail, snow or fog (pokeemerald-expansion
 * B_WEATHER_LOW_LIGHT with B_SANDSTORM_SOLAR_BEAM Gen 3+).
 */
export const isLowLight = w => isRainy(w) || isIcy(w) || key(w) === WEATHER.SANDSTORM || key(w) === WEATHER.FOG;

/**
 * Whether a weather is in effect at all: anything but none (pokeemerald-expansion B_WEATHER_ANY: strong winds and fog
 * count).
 */
export const isWeather = w => !!key(w) && key(w) !== WEATHER.NONE;

/**
 * The weather as one battler sees it: a Utility Umbrella holder is out of sun and rain (pokeemerald-expansion
 * GetAttackerWeather / IsBattlerWeatherAffected). Every other weather reaches it.
 *
 * @param {string|null} weather - the effective weather (null while Cloud Nine / Air Lock is out)
 * @param {string|null} [holdEffect] - the battler's hold effect
 * @returns {string|null}
 */
export function weatherFor(weather, holdEffect) {
  if (key(holdEffect) === 'UTILITY_UMBRELLA' && (isSunny(weather) || isRainy(weather))) return null;
  return weather || null;
}

// ─── The map's weathers ─────────────────────────────────────────────────────

/** Accuracy in fog, in percent (pokeplatinum's fog is 60). */
export const FOG_ACCURACY = Object.freeze({ [WEATHER.LIGHT_FOG]: 90, [WEATHER.FOG]: 70 });

/** Chance (%) each turn that volcanic ash burns a Pokémon it hurts. */
export const ASH_BURN_CHANCE = 10;

/**
 * What wind and volcanic ash do to a move's damage, as [num, den]: a Pokémon on the ground (no Flying type, no
 * Levitate) does 35% less in wind; Fire moves do 10% more in ash.
 * @param {string|null} weather - the effective weather
 * @param {string} moveType
 * @param {{types?: string[], ability?: string|string[]}} attacker
 * @returns {[number, number]}
 */
export function mapWeatherDamageMod(weather, moveType, attacker) {
  if (key(weather) === WEATHER.ASH) return key(moveType) === 'FIRE' ? [110, 100] : [1, 1];
  if (key(weather) !== WEATHER.WIND) return [1, 1];
  const airborne = (attacker?.types ?? []).some(t => key(t) === 'FLYING')
    || [attacker?.ability].flat().some(a => key(a) === 'LEVITATE');
  return airborne ? [1, 1] : [65, 100];
}

// ─── Sources ────────────────────────────────────────────────────────────────

/** The hold effect that makes a weather last 8 turns (Gen 4+ rocks; pokeemerald-expansion gBattleWeatherInfo.rock). */
export const WEATHER_ROCKS = Object.freeze({
  [WEATHER.RAIN]: 'DAMP_ROCK',
  [WEATHER.SUN]: 'HEAT_ROCK',
  [WEATHER.SANDSTORM]: 'SMOOTH_ROCK',
  [WEATHER.HAIL]: 'ICY_ROCK',
  [WEATHER.SNOW]: 'ICY_ROCK',
});

/**
 * Turns a move or timed ability weather lasts: 8 with the weather's rock held, else 5.
 * @param {string} weather
 * @param {string|null} [holdEffect]
 */
export const weatherTurns = (weather, holdEffect) => (holdEffect && WEATHER_ROCKS[key(weather)] === key(holdEffect) ? 8 : 5);

/** Each primal weather and the ability that keeps it up. */
export const PRIMAL_WEATHER_ABILITIES = Object.freeze({
  [WEATHER.HARSH_SUN]: 'DESOLATE_LAND',
  [WEATHER.HEAVY_RAIN]: 'PRIMORDIAL_SEA',
  [WEATHER.STRONG_WINDS]: 'DELTA_STREAM',
});

/**
 * Message key for a weather change a primal weather stops (pokeemerald-expansion BattleScript_BlockedByPrimalWeather,
 * BattleScript_FailOnPrimalWeather); null when the weather isn't primal.
 * @param {string|null} weather - the field's weather (Cloud Nine doesn't lift the block)
 */
export function primalWeatherBlockText(weather) {
  switch (key(weather)) {
    case WEATHER.HARSH_SUN: return 'extremelyHarshSunNotLessened';
    case WEATHER.HEAVY_RAIN: return 'noReliefFromHeavyRain';
    case WEATHER.STRONG_WINDS: return 'strongWindsBlowOn';
    default: return null;
  }
}

/**
 * Whether the field's weather stops one being set: a primal weather gives way only to another primal weather
 * (pokeemerald-expansion TryChangeBattleWeather).
 * @param {string|null} current - the field's weather
 * @param {string} next
 */
export const weatherChangeBlocked = (current, next) => isPrimalWeather(current) && !isPrimalWeather(next);

/**
 * Message key when a primal weather stops a damaging move outright (pokeemerald-expansion CancelerWeatherPrimal,
 * after the "used" text and the PP): a Fire move fizzles out in heavy rain, a Water move evaporates in extremely harsh
 * sunlight. Null when the move goes ahead. Cloud Nine / Air Lock lift it (pass the effective weather); a Utility
 * Umbrella doesn't.
 * @param {string|null} weather - the effective weather
 * @param {string} moveType - the move's type as used (Hidden Power's, Normalize's …)
 * @param {boolean} damaging - the move has power
 */
export function primalWeatherBlocksMove(weather, moveType, damaging) {
  if (!damaging) return null;
  if (key(weather) === WEATHER.HEAVY_RAIN && key(moveType) === 'FIRE') return 'fireFizzledInHeavyRain';
  if (key(weather) === WEATHER.HARSH_SUN && key(moveType) === 'WATER') return 'waterEvaporatedInHarshSun';
  return null;
}
