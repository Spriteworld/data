/**
 * Later-generation weather (battle docs/ImplementationPlan.md, "Later-generation weather"): the weather families,
 * the rocks, the primal weathers, fog, snow, Utility Umbrella and Safety Goggles, and the rules that read them.
 */
import {
  WEATHER, isSunny, isRainy, isIcy, isPrimalWeather, isWeather, weatherIs, isLowLight, weatherFor, weatherTurns,
  primalWeatherBlockText, weatherChangeBlocked, primalWeatherBlocksMove,
} from './weather.js';
import { feature, withFeatures } from './mechanics/features.js';
import { getHitChance } from './mechanics/accuracy.js';
import { getEffectiveSpeed } from './mechanics/turnOrder.js';
import { getTypeMultipliers } from './mechanics/typeMultipliers.js';
import { calcMoveDamage } from './pokemon/utilities/calcDamage.js';
import FakeBattleContext from './mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from './moves/moveDefs.js';
import { applyMoveAttrs, HealAttr, WeatherChangeAttr, WeatherBallAttr } from './moves/attrs/index.js';
import applyAbAttrs from './abilities/applyAbAttrs.js';
import { getAbility } from './abilities/abilityDefs.js';
import { getHeldItem } from './items/held/heldItems.js';

const keys = ctx => ctx.messages.map(m => m.key);

/** A 2-battler field: user / holder 0 vs foe 1. */
function setup({ generation = 6, weather = null, user = {}, foe = {} } = {}) {
  const ctx = new FakeBattleContext({ generation: { gen: generation }, weather });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), foe: ctx.addBattler({ index: 1, ...foe }) };
}

// ─── Helpers ────────────────────────────────────────────────────────────────

describe('weather families', () => {
  test('sun takes in extremely harsh sunlight, rain heavy rain, hail snow', () => {
    expect([isSunny('SUN'), isSunny('HARSH_SUN'), isSunny('RAIN')]).toEqual([true, true, false]);
    expect([isRainy('rain'), isRainy('heavy rain'), isRainy('SUN')]).toEqual([true, true, false]);
    expect([isIcy('HAIL'), isIcy('SNOW'), isIcy('FOG')]).toEqual([true, true, false]);
    expect(weatherIs('HEAVY_RAIN', 'RAIN')).toBe(true);
    expect(weatherIs('SNOW', 'HAIL')).toBe(true);
    expect(weatherIs('SANDSTORM', 'SANDSTORM')).toBe(true);
    expect(weatherIs('STRONG_WINDS', 'SUN')).toBe(false);
    expect(weatherIs(null, 'NONE')).toBe(false);
  });

  test('primal weathers, any weather and low light', () => {
    expect(['HARSH_SUN', 'HEAVY_RAIN', 'STRONG_WINDS', 'SUN'].map(isPrimalWeather)).toEqual([true, true, true, false]);
    expect([isWeather('STRONG_WINDS'), isWeather('FOG'), isWeather('NONE'), isWeather(null)]).toEqual([true, true, false, false]);
    expect(['RAIN', 'HEAVY_RAIN', 'SANDSTORM', 'HAIL', 'SNOW', 'FOG', 'SUN', 'STRONG_WINDS'].map(isLowLight))
      .toEqual([true, true, true, true, true, true, false, false]);
  });

  test('a Utility Umbrella holder is out of sun and rain only', () => {
    expect(weatherFor('HARSH_SUN', 'UTILITY_UMBRELLA')).toBeNull();
    expect(weatherFor('RAIN', 'UTILITY_UMBRELLA')).toBeNull();
    expect(weatherFor('SANDSTORM', 'UTILITY_UMBRELLA')).toBe('SANDSTORM');
    expect(weatherFor('RAIN', 'DAMP_ROCK')).toBe('RAIN');
    expect(weatherFor(null, null)).toBeNull();
  });

  test('a rock makes its weather last 8 turns', () => {
    expect(weatherTurns('RAIN', 'DAMP_ROCK')).toBe(8);
    expect(weatherTurns('SUN', 'HEAT_ROCK')).toBe(8);
    expect(weatherTurns('SANDSTORM', 'SMOOTH_ROCK')).toBe(8);
    expect(weatherTurns('HAIL', 'ICY_ROCK')).toBe(8);
    expect(weatherTurns('SNOW', 'ICY_ROCK')).toBe(8);
    expect(weatherTurns('RAIN', 'HEAT_ROCK')).toBe(5);
    expect(weatherTurns('SUN', null)).toBe(5);
  });

  test('a primal weather gives way only to another primal weather', () => {
    expect(weatherChangeBlocked('HEAVY_RAIN', 'SUN')).toBe(true);
    expect(weatherChangeBlocked('HEAVY_RAIN', 'HARSH_SUN')).toBe(false);
    expect(weatherChangeBlocked('RAIN', 'SUN')).toBe(false);
    expect(['HARSH_SUN', 'HEAVY_RAIN', 'STRONG_WINDS', 'RAIN'].map(primalWeatherBlockText))
      .toEqual(['extremelyHarshSunNotLessened', 'noReliefFromHeavyRain', 'strongWindsBlowOn', null]);
  });
});

describe('primalWeatherBlocksMove', () => {
  test('Fire fizzles in heavy rain, Water evaporates in harsh sunlight; status moves go ahead', () => {
    expect(primalWeatherBlocksMove('HEAVY_RAIN', 'FIRE', true)).toBe('fireFizzledInHeavyRain');
    expect(primalWeatherBlocksMove('HARSH_SUN', 'WATER', true)).toBe('waterEvaporatedInHarshSun');
    expect(primalWeatherBlocksMove('HEAVY_RAIN', 'FIRE', false)).toBeNull();
    expect(primalWeatherBlocksMove('RAIN', 'FIRE', true)).toBeNull();
    expect(primalWeatherBlocksMove(null, 'WATER', true)).toBeNull();
  });
});

describe('battle features', () => {
  test('defaults by generation', () => {
    expect([feature(3, 'useModernSandstormSpDef'), feature(4, 'useModernSandstormSpDef')]).toEqual([false, true]);
    expect([feature(3, 'useModernBlizzard'), feature(4, 'useModernBlizzard')]).toEqual([false, true]);
    expect([feature(8, 'iceWeather'), feature(9, 'iceWeather')]).toEqual(['HAIL', 'SNOW']);
  });
});

describe('held items', () => {
  test('each later item exists from its own generation', () => {
    expect(getHeldItem('Damp Rock', 3)).toBeNull();
    expect(getHeldItem('Damp Rock', 4)).toMatchObject({ id: 'damp_rock', holdEffect: 'DAMP_ROCK', name: 'DAMP ROCK' });
    expect(getHeldItem('icy-rock', 4).holdEffect).toBe('ICY_ROCK');
    expect(getHeldItem('safety_goggles', 5)).toBeNull();
    expect(getHeldItem('safety_goggles', 6).holdEffect).toBe('SAFETY_GOGGLES');
    expect(getHeldItem('Utility Umbrella', 7)).toBeNull();
    expect(getHeldItem('Utility Umbrella', 8).holdEffect).toBe('UTILITY_UMBRELLA');
  });
});

// ─── Formulas ───────────────────────────────────────────────────────────────

describe('accuracy', () => {
  const chance = (o, gen = 6) => getHitChance({ accuracy: 70, ...o }, gen);

  test('Thunder and Hurricane never miss in rain (heavy rain too) and are 50% in sun', () => {
    expect(chance({ moveId: 542, weather: 'HEAVY_RAIN' }).alwaysHit).toBe(true);
    expect(chance({ moveEffect: 'THUNDER', weather: 'RAIN' }).alwaysHit).toBe(true);
    expect(chance({ moveId: 542, weather: 'HARSH_SUN' }).threshold).toBe(50);
    expect(chance({ moveId: 542, weather: 'SUN', attackerHoldEffect: 'UTILITY_UMBRELLA' }).threshold).toBe(70);
    expect(chance({ moveId: 542, weather: 'RAIN', attackerHoldEffect: 'UTILITY_UMBRELLA' }).alwaysHit).toBe(false);
  });

  test('Blizzard never misses in hail or snow from Gen 4', () => {
    expect(chance({ moveId: 59, weather: 'SNOW' }).alwaysHit).toBe(true);
    expect(chance({ moveId: 59, weather: 'HAIL' }, 4).alwaysHit).toBe(true);
    expect(chance({ moveId: 59, weather: 'HAIL' }, 3).alwaysHit).toBe(false);
    expect(chance({ moveId: 59, weather: 'HAIL' }, withFeatures(6, { useModernBlizzard: false })).alwaysHit).toBe(false);
  });

  test('fog cuts accuracy by 30% and light fog by 10%, in every generation; Snow Cloak works in snow', () => {
    for (const gen of [3, 4, 6]) {
      expect(['FOG', 'LIGHT_FOG'].map(weather => chance({ accuracy: 100, weather }, gen).threshold)).toEqual([70, 90]);
    }
    for (const gen of [1, 2]) {
      expect(['FOG', 'LIGHT_FOG'].map(weather => chance({ accuracy: 100, weather }, gen).threshold)).toEqual([178, 229]);
    }
    expect(chance({ accuracy: 100, weather: 'SNOW', defenderAbility: 'SNOW_CLOAK' }).threshold).toBe(80);
  });
});

describe('the map\'s weathers', () => {
  const side = o => ({ stats: { attack: 100, defense: 100, spAttack: 100, spDefense: 100, special: 100 }, types: ['NORMAL'], ...o });
  const dmg = (gen, weather, o = {}, attacker = {}, defender = {}) => calcMoveDamage({
    level: 50, power: 80, moveType: 'NORMAL', category: 'PHYSICAL',
    attacker: side(attacker), defender: side({ types: ['PSYCHIC'], ...defender }), field: { weather }, ...o,
  }, gen).damage;

  test('wind: a Pokémon on the ground does 35% less, a flying one as much as ever', () => {
    for (const gen of [1, 2, 3, 6]) {
      expect(dmg(gen, 'WIND')).toBe(Math.floor(dmg(gen, null) * 0.65));
      for (const up of [{ types: ['NORMAL', 'FLYING'] }, { ability: ['LEVITATE'] }]) {
        expect(dmg(gen, 'WIND', {}, up)).toBe(dmg(gen, null, {}, up));
      }
    }
  });

  test('ash: Fire moves do 10% more', () => {
    for (const gen of [1, 2, 3, 6]) {
      expect(dmg(gen, 'ASH', { moveType: 'FIRE' })).toBe(Math.floor(dmg(gen, null, { moveType: 'FIRE' }) * 1.1));
      expect(dmg(gen, 'ASH')).toBe(dmg(gen, null));
    }
  });

  test('Gen 1 has rain, sun and strong winds when the map does', () => {
    expect(dmg(1, 'RAIN', { moveType: 'WATER' })).toBeGreaterThan(dmg(1, null, { moveType: 'WATER' }));
    expect(dmg(1, 'SUN', { moveType: 'WATER' })).toBeLessThan(dmg(1, null, { moveType: 'WATER' }));
    const flying = { types: ['FLYING'] };
    for (const gen of [1, 2]) {
      expect(dmg(gen, 'STRONG_WINDS', { moveType: 'ROCK' }, {}, flying)).toBeLessThan(dmg(gen, null, { moveType: 'ROCK' }, {}, flying));
    }
  });
});

describe('speed', () => {
  const speed = (ability, weather, holdEffect) => getEffectiveSpeed({ speed: 100, ability, holdEffect }, 7, { weather });

  test('the speed abilities read the weather families; Slush Rush runs in hail or snow', () => {
    expect(speed('SWIFT_SWIM', 'HEAVY_RAIN')).toBe(200);
    expect(speed('CHLOROPHYLL', 'HARSH_SUN')).toBe(200);
    expect(speed('SLUSH_RUSH', 'SNOW')).toBe(200);
    expect(speed('SLUSH_RUSH', 'HAIL')).toBe(200);
    expect(speed('SLUSH_RUSH', 'RAIN')).toBe(100);
  });

  test('a Utility Umbrella holder gets no Swift Swim or Chlorophyll', () => {
    expect(speed('SWIFT_SWIM', 'RAIN', 'UTILITY_UMBRELLA')).toBe(100);
    expect(speed('CHLOROPHYLL', 'SUN', 'UTILITY_UMBRELLA')).toBe(100);
  });
});

describe('type multipliers', () => {
  test('strong winds make a move super effective on Flying neutral on it', () => {
    expect(getTypeMultipliers('ELECTRIC', ['WATER', 'FLYING'], 6, { strongWinds: true })).toEqual([20]);
    expect(getTypeMultipliers('ELECTRIC', ['WATER', 'FLYING'], 6)).toEqual([20, 20]);
    expect(getTypeMultipliers('ROCK', ['FLYING'], 3, { strongWinds: true })).toEqual([]);
    expect(getTypeMultipliers('GROUND', ['FLYING'], 6, { strongWinds: true })).toEqual([0]);
  });
});

describe('damage', () => {
  const STATS = { attack: 100, defense: 100, spAttack: 100, spDefense: 100 };
  const side = (o = {}) => ({ types: ['NORMAL'], hp: 100, maxHp: 100, ...o, stats: { ...STATS, ...o.stats } });
  const dmg = (o, gen = 6) => calcMoveDamage({
    level: 50, power: 80, moveType: 'NORMAL', category: 'PHYSICAL', ...o,
    attacker: side(o.attacker), defender: side(o.defender), field: o.field ?? {},
  }, gen);
  const water = (weather, defender = {}, gen = 6) => dmg({ moveType: 'WATER', category: 'SPECIAL', field: { weather }, defender }, gen).damage;

  test('heavy rain boosts Water as rain does; harsh sunlight weakens it as sun does', () => {
    expect(water('HEAVY_RAIN')).toBe(water('RAIN'));
    expect(water('HARSH_SUN')).toBe(water('SUN'));
    expect(water('RAIN')).toBeGreaterThan(water(null));
  });

  test('the defender\'s Utility Umbrella cancels the sun / rain modifier', () => {
    expect(water('RAIN', { item: 'UTILITY_UMBRELLA', holdEffect: 'UTILITY_UMBRELLA' })).toBe(water(null));
  });

  test('Rock types get Sp. Def ×1.5 in a sandstorm from Gen 4 (Gen 3 with the feature)', () => {
    const rock = { types: ['ROCK'] };
    expect(water('SANDSTORM', rock)).toBeLessThan(water(null, rock));
    expect(water('SANDSTORM', rock, 3)).toBe(water(null, rock, 3));
    const g3 = withFeatures(3, { useModernSandstormSpDef: true });
    expect(water('SANDSTORM', rock, g3)).toBeLessThan(water(null, rock, g3));
  });

  test('Ice types get Def ×1.5 in snow, not in hail', () => {
    const phys = weather => dmg({ field: { weather }, defender: { types: ['ICE'] } }).damage;
    expect(phys('SNOW')).toBeLessThan(phys(null));
    expect(phys('HAIL')).toBe(phys(null));
  });

  test('Solar Beam is halved in low light (fog, snow, heavy rain) but not in strong winds', () => {
    const solar = weather => dmg({ moveId: 76, moveType: 'GRASS', category: 'SPECIAL', power: 120, field: { weather } }).damage;
    for (const w of ['FOG', 'SNOW', 'HEAVY_RAIN', 'SANDSTORM']) expect(solar(w)).toBeLessThan(solar(null));
    expect(solar('STRONG_WINDS')).toBe(solar(null));
  });

  test('strong winds weaken a move super effective on Flying, and say so', () => {
    const elec = weather => dmg({ moveType: 'ELECTRIC', category: 'SPECIAL', field: { weather }, defender: { types: ['FLYING'] } });
    expect(elec('STRONG_WINDS')).toMatchObject({ effectiveness: 1, weakenedByWinds: true });
    expect(elec(null)).toMatchObject({ effectiveness: 2 });
    expect(elec(null).weakenedByWinds).toBeFalsy();
  });
});

// ─── Moves ──────────────────────────────────────────────────────────────────

describe('moves', () => {
  const params = (s, name, gen = 6) => ({ ctx: s.ctx, user: s.user, target: s.foe, move: getMoveDef(name, gen) });

  test('Weather Ball doubles in any weather; fog keeps it Normal', () => {
    const run = weather => {
      const p = { ...params(setup({ weather }), 'Weather Ball'), moveType: 'NORMAL' };
      new WeatherBallAttr().apply(p);
      return [p.dmgMultiplier, p.moveType];
    };
    expect(run('HEAVY_RAIN')).toEqual([2, 'WATER']);
    expect(run('HARSH_SUN')).toEqual([2, 'FIRE']);
    expect(run('SNOW')).toEqual([2, 'ICE']);
    expect(run('FOG')).toEqual([2, 'NORMAL']);
    expect(run('STRONG_WINDS')).toEqual([undefined, 'NORMAL']);
  });

  test('Morning Sun restores 2/3 in harsh sunlight, 1/2 in strong winds, 1/4 in fog or snow', () => {
    const heal = (weather, holdEffect) => new HealAttr('weather').amount(setup({ weather }).ctx, 120, holdEffect);
    expect(heal('HARSH_SUN')).toBe(80);
    expect(heal('STRONG_WINDS')).toBe(60);
    expect(heal('FOG')).toBe(30);
    expect(heal('SNOW')).toBe(30);
    expect(heal('SUN', 'UTILITY_UMBRELLA')).toBe(60);
  });

  test('Solar Beam skips its charge in harsh sunlight, not with a Utility Umbrella', () => {
    const charging = (weather, item) => {
      const p = params(setup({ generation: 8, weather, user: { item } }), 'Solar Beam', 8);
      applyMoveAttrs('charge', p);
      return !!p.charging;
    };
    expect(charging('HARSH_SUN')).toBe(false);
    expect(charging('SUN', 'utility_umbrella')).toBe(true);
  });

  test('a rock makes the weather last 8 turns', () => {
    const s = setup({ user: { item: 'damp_rock' } });
    expect(new WeatherChangeAttr('RAIN').apply(params(s, 'Rain Dance'))).toBe(true);
    expect(s.ctx.fieldWeather).toEqual({ weather: 'RAIN', turns: 8 });
  });

  test('Hail sets the iceWeather battle feature\'s weather', () => {
    const s = setup({ generation: 9 });
    new WeatherChangeAttr('HAIL').apply(params(s, 'Hail', 8));
    expect(s.ctx.weather).toBe('SNOW');
  });

  test('a weather move fails under a primal weather, after its message', () => {
    const s = setup();
    s.ctx.setWeather('HEAVY_RAIN', { turns: null, silent: true });
    expect(new WeatherChangeAttr('SUN').apply(params(s, 'Sunny Day'))).toBe(false);
    expect(s.ctx.weather).toBe('HEAVY_RAIN');
    expect(keys(s.ctx)).toEqual(['noReliefFromHeavyRain']);
  });
});

// ─── Abilities ──────────────────────────────────────────────────────────────

describe('abilities', () => {
  test('the primal abilities are Gen 6 and set a weather with no end', () => {
    expect(getAbility('Primordial Sea', 6).gen).toBe(6);
    const s = setup({ user: { ability: 'PRIMORDIAL_SEA' } });
    s.ctx.setWeather('SUN', { turns: 3, silent: true });
    expect(applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user })).toBe(true);
    expect(s.ctx.fieldWeather).toEqual({ weather: 'HEAVY_RAIN', turns: null });
    expect(keys(s.ctx)).toEqual(['heavyRainStarted']);
    expect(applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user })).toBe(false);
  });

  test('one primal weather replaces another', () => {
    const s = setup({ user: { ability: 'DELTA_STREAM' } });
    s.ctx.setWeather('HARSH_SUN', { turns: null, silent: true });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user });
    expect(s.ctx.weather).toBe('STRONG_WINDS');
  });

  test('Drought shows the ability, then fails with the primal message', () => {
    const s = setup({ user: { ability: 'DROUGHT' } });
    s.ctx.setWeather('HEAVY_RAIN', { turns: null, silent: true });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user });
    expect(s.ctx.weather).toBe('HEAVY_RAIN');
    expect(s.ctx.shownAbilities).toEqual([[0, 'DROUGHT']]);
    expect(keys(s.ctx)).toEqual(['noReliefFromHeavyRain']);
  });

  test('weather abilities last 8 turns with a rock from Gen 6', () => {
    const s = setup({ user: { ability: 'SAND_STREAM', item: 'smooth_rock' } });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user });
    expect(s.ctx.fieldWeather).toEqual({ weather: 'SANDSTORM', turns: 8 });
  });

  test('Snow Warning makes it snow under the iceWeather feature', () => {
    const s = setup({ generation: 9, user: { ability: 'SNOW_WARNING' } });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.user });
    expect(s.ctx.weather).toBe('SNOW');
    expect(keys(s.ctx)).toEqual(['abilityMadeItSnow']);
    const h = setup({ user: { ability: 'SNOW_WARNING' } });
    applyAbAttrs('switchIn', { ctx: h.ctx, holder: h.user });
    expect(keys(h.ctx)).toEqual(['abilityWhippedUpHailstorm']);
  });

  test('Rain Dish heals in heavy rain; Ice Body in snow', () => {
    const rain = setup({ weather: 'HEAVY_RAIN', user: { ability: 'RAIN_DISH', hp: 50, maxHp: 160 } });
    applyAbAttrs('endTurn', { ctx: rain.ctx, holder: rain.user });
    expect(rain.user.hp).toBe(60);
    const snow = setup({ weather: 'SNOW', user: { ability: 'ICE_BODY', hp: 50, maxHp: 160 } });
    applyAbAttrs('endTurn', { ctx: snow.ctx, holder: snow.user });
    expect(snow.user.hp).toBe(60);
  });
});
