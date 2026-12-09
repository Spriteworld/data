import { WEATHER } from '../weather.js';
import { PrimalWeatherAbAttr } from './attrs/switchInAttrs.js';
import { TURN_ORDER, formula } from './defPlaces.js';

// ─── Gen 6+ abilities (alphabetical) ────────────────────────────────────────
// Only the weather abilities so far (battle-pr docs/ImplementationPlan.md, "Later-generation weather"). Kept apart
// from GEN3 / GEN4 / GEN5, which decompAbilities.test.js checks against the decomps' full lists.

/** Ability key → { gen, factory }. */
export const LATER = {
  DELTA_STREAM: { gen: 6, factory: () => [new PrimalWeatherAbAttr(WEATHER.STRONG_WINDS, 'strongWindsStarted')] },
  DESOLATE_LAND: { gen: 6, factory: () => [new PrimalWeatherAbAttr(WEATHER.HARSH_SUN, 'harshSunStarted')] },
  PRIMORDIAL_SEA: { gen: 6, factory: () => [new PrimalWeatherAbAttr(WEATHER.HEAVY_RAIN, 'heavyRainStarted')] },
  SLUSH_RUSH: { gen: 7, factory: formula(TURN_ORDER) },
};
