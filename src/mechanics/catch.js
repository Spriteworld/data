import { genNumber, hasStatus, idiv, normalizeKey } from './util.js';
import { feature } from './features.js';

/**
 * Catching, per generation. `rollCatch(p, rng, gen)` gives `{caught, shakes}`: `shakes` is the
 * number of wobbles shown when the ball fails (0–3); a caught Pokémon reports 4.
 *
 * - Gen 1, pokered ItemUseBall: Rand1 (0–255, rerolled until ≤ 200 for a Great Ball, ≤ 150 for
 *   Ultra / Safari) minus a status value (sleep / freeze 25, any other status 12) must not exceed
 *   the catch rate; then W = ⌊⌊maxHP·255 / (Great 8, else 12)⌋ / max(⌊HP/4⌋, 1)⌋ must be > 255 or
 *   ≥ Rand2. On a failure the wobbles come from Z = ⌊min(W,255)·⌊rate·100/(255|200|150)⌋/255⌋ +
 *   (sleep / freeze 10, other 5): < 10 → 0 ("You missed"), < 30 → 1, < 70 → 2, else 3.
 * - Gen 2, pokecrystal PokeBallEffect: the ball function changes the catch rate (Ultra ×2,
 *   Great ×1.5, the Apricorn balls); then rate·(3·maxHP − 2·HP)/(3·maxHP) in 8-bit arithmetic
 *   (both terms ÷4 when 3·maxHP > 255, min 1), +10 for sleep / freeze only (the BRN/PSN/PAR bug;
 *   without the faithfulBugsGen2 battle feature they add 5),
 *   capped at 255; caught when Random (0–255) ≤ it. Level Ball skips the HP and status steps.
 *   Wobbles: up to 3 checks against WobbleProbabilities, each Random < chance.
 * - Gen 3+, pokeemerald Cmd_handleballthrow: odds = (catchRate·ball/10)·(3·maxHP − 2·hp)/(3·maxHP);
 *   sleep / freeze ×2; poison / burn / paralysis ×1.5. odds > 254 → caught. Otherwise
 *   odds = 1048560 / √√(16711680/odds) and each of 4 shake checks passes if Random() (0..65535)
 *   < odds; caught after 4.
 * - Critical capture (the `criticalCapture` battle feature, default Gen 5+; `p.criticalCapture`
 *   carries the Pokédex count): before the shake checks, Random (0–255) <
 *   ⌊min(255, odds)·multiplier/6⌋ makes the throw critical, and then one shake check decides it
 *   (one wobble either way). The multiplier comes from the species caught so far
 *   (CRITICAL_CAPTURE_MULTIPLIERS) and doubles with the Catching Charm. Gen 1/2 catch with one
 *   roll, so with the feature on they borrow the Gen 3 shape: the gen's own catch rate (Gen 1:
 *   the species rate; Gen 2: wFinalCatchRate) is the odds for the critical roll and for the one
 *   shake check (1048560 / √√(16711680/rate)).
 * - A world's lowest chance (the `minCatchRate` battle feature, a percentage, default 0): the Gen 3+ shake odds are
 *   raised to the fourth root of it, so that the four checks together reach it. The Gen 1/2 roll, when it fails, gets
 *   one more roll that makes up the difference (`secondChance`). At 0 the rolls are the games' own.
 */

/** 'Poké Ball', 'poke_ball', 'POKEBALL' → 'POKE'; 'great_ball' → 'GREAT'. */
export function ballKey(ball) {
  const k = normalizeKey(String(ball ?? '').normalize('NFD').replace(/[̀-ͯ]/g, ''));
  return k.replace(/_?BALL$/, '') || k;
}

/** Ball multipliers ×10 (pokeemerald sBallCatchBonuses and special cases). */
export function ballMultiplier(ball, ctx = {}) {
  switch (ballKey(ball)) {
    case 'ULTRA': return 20;
    case 'GREAT':
    case 'SAFARI': return 15;
    case 'NET': return (ctx.types ?? []).some(t => ['WATER', 'BUG'].includes(normalizeKey(t))) ? 30 : 10;
    case 'DIVE': return ctx.underwater ? 35 : 10;
    case 'NEST': return (ctx.level ?? 100) < 40 ? Math.max(10, 40 - ctx.level) : 10;
    case 'REPEAT': return ctx.caughtBefore ? 30 : 10;
    case 'TIMER': return Math.min(40, (ctx.turn ?? 0) + 10);
    default: return 10;
  }
}

const isqrt = n => Math.floor(Math.sqrt(n));
const sleepOrFreeze = s => hasStatus(s, 'SLEEP') || hasStatus(s, 'FREEZE');

/**
 * @typedef {object} CatchParams
 * @property {number} catchRate - Species catch rate (Safari: safariCatchFactor·1275/100)
 * @property {string} ball      - 'POKE_BALL', 'great_ball', 'Master Ball' …
 * @property {number} hp
 * @property {number} maxHp
 * @property {string} [status]
 * @property {BallContext} [ballContext]
 * @property {CriticalCaptureParams} [criticalCapture] - Omit for no critical captures
 *
 * @typedef {object} CriticalCaptureParams
 * @property {number}  [caughtCount=0]    - Species registered as caught in the Pokédex
 * @property {boolean} [catchingCharm]    - Doubles the chance
 *
 * @typedef {object} BallContext
 * @property {string[]} [types]       - The target's types (Net Ball)
 * @property {number}   [level]       - The target's level (Nest Ball; Gen 2 Level Ball)
 * @property {number}   [turn]        - Turns completed so far (Timer Ball: pokeemerald battleTurnCounter)
 * @property {boolean}  [caughtBefore] - The species is registered as caught (Repeat Ball)
 * @property {boolean}  [underwater]  - Dive Ball
 * @property {boolean}  [fishing]     - A fishing encounter (Gen 2 Lure Ball)
 * @property {number}   [weight]      - The target's weight in kg (Gen 2 Heavy Ball)
 * @property {number}   [species]     - The target's national dex number (Gen 2 Fast / Love Ball)
 * @property {string}   [gender]      - The target's gender: 'MALE' | 'FEMALE' | 'GENDERLESS' (Love Ball)
 * @property {number}   [playerLevel] - The player's active Pokémon (Level Ball)
 * @property {number}   [playerSpecies]
 * @property {string}   [playerGender]
 */

/**
 * Gen 3+ odds (pokeemerald).
 * @param {CatchParams} p
 * @param {number|object} [generation=3]
 * @returns {{guaranteed:boolean, shakeOdds:number}} shakeOdds out of 65536 per check
 */
export function getCatchOdds(p, generation = 3) {
  void genNumber(generation);
  if (ballKey(p.ball) === 'MASTER') return { guaranteed: true, shakeOdds: 65536, rate: 255 };
  const mult = ballMultiplier(p.ball, p.ballContext);
  const rate = Math.min(255, p.catchRate) & 0xff;
  let odds = idiv(idiv(rate * mult, 10) * (p.maxHp * 3 - p.hp * 2), 3 * p.maxHp);
  if (sleepOrFreeze(p.status)) odds *= 2;
  if (hasStatus(p.status, 'POISON') || hasStatus(p.status, 'BURN') || hasStatus(p.status, 'PARALYZE')) odds = idiv(odds * 15, 10);
  if (odds > 254) return { guaranteed: true, shakeOdds: 65536, rate: 255 };
  odds = Math.max(1, odds);
  return { guaranteed: false, shakeOdds: idiv(1048560, isqrt(isqrt(idiv(16711680, odds)))), rate: odds };
}

// ─── Critical capture ───────────────────────────────────────────────────────

/** Gen 5+ multipliers by species caught: [more than, multiplier]; 30 or fewer → 0. */
export const CRITICAL_CAPTURE_MULTIPLIERS = [[600, 2.5], [450, 2], [300, 1.5], [150, 1], [30, 0.5]];

/** Whether critical captures are on: the `criticalCapture` battle feature (default Gen 5+). */
export function hasCriticalCapture(generation = 3) {
  return feature(generation, 'criticalCapture');
}

/**
 * The critical capture chance out of 256: ⌊min(255, rate)·multiplier·(charm 2)/6⌋.
 * @param {number} rate - The modified catch rate (getCatchOdds `rate`)
 * @param {CriticalCaptureParams} [params]
 * @returns {number}
 */
export function criticalCaptureChance(rate, { caughtCount = 0, catchingCharm = false } = {}) {
  const multiplier = CRITICAL_CAPTURE_MULTIPLIERS.find(([more]) => caughtCount > more)?.[1] ?? 0;
  return Math.floor((Math.min(255, rate) * multiplier * (catchingCharm ? 2 : 1)) / 6);
}

// ─── Gen 1 ──────────────────────────────────────────────────────────────────

/**
 * pokered ItemUseBall. Random numbers are 0–255 (`rng.int(256)`).
 * @param {CatchParams} p
 * @param {{int:function(number):number}} rng
 * @returns {{caught:boolean, shakes:number}}
 */
export function rollCatchGen1(p, rng) {
  const ball = ballKey(p.ball);
  const rate = Math.min(255, p.catchRate) & 0xff;
  const caught = { caught: true, shakes: 4 };
  // Rand1, rerolled until it is in the ball's range. The Master Ball check comes after the first roll.
  let rand1;
  for (;;) {
    rand1 = rng.int(256);
    if (ball === 'MASTER') return caught;
    if (ball === 'POKE') break;
    if (rand1 > 200) continue;
    if (ball === 'GREAT') break;
    if (rand1 > 150) continue;
    break;
  }
  const statused = p.status && hasStatus(p.status);
  if (statused) {
    const sub = sleepOrFreeze(p.status) ? 25 : 12;
    if (rand1 < sub) return caught;
    rand1 -= sub;
  }
  const ballFactor = ball === 'GREAT' ? 8 : 12;
  const hpQuarter = ((p.hp >> 2) & 0xff) || 1;
  const w = idiv(idiv(p.maxHp * 255, ballFactor), hpQuarter);
  const x = Math.min(w, 255);
  let fail = rand1 > rate;
  if (!fail && w <= 255) fail = rng.int(256) > x;
  if (!fail) return caught;
  const ballFactor2 = ball === 'POKE' ? 255 : ball === 'GREAT' ? 200 : 150;
  const y = idiv(rate * 100, ballFactor2);
  let z = idiv(x * y, 255);
  if (statused) z += sleepOrFreeze(p.status) ? 10 : 5;
  const shakes = z < 10 ? 0 : z < 30 ? 1 : z < 70 ? 2 : 3;
  return { caught: false, shakes };
}

/**
 * The chance rollCatchGen1 catches with, 0–1.
 * @param {CatchParams} p
 */
export function catchChanceGen1(p) {
  const ball = ballKey(p.ball);
  if (ball === 'MASTER') return 1;
  const rate = Math.min(255, p.catchRate) & 0xff;
  const rolls = ball === 'POKE' ? 256 : ball === 'GREAT' ? 201 : 151;
  const sub = p.status && hasStatus(p.status) ? (sleepOrFreeze(p.status) ? 25 : 12) : 0;
  const w = idiv(idiv(p.maxHp * 255, ball === 'GREAT' ? 8 : 12), ((p.hp >> 2) & 0xff) || 1);
  const hpCheck = w > 255 ? 1 : (w + 1) / 256;
  return (sub + Math.min(rolls - sub, rate + 1) * hpCheck) / rolls;
}

// ─── Gen 2 ──────────────────────────────────────────────────────────────────

/** pokecrystal data/battle/wobble_probabilities.asm: [catch rate ≤, chance /256]. */
export const WOBBLE_PROBABILITIES = Object.freeze([
  [1, 63], [2, 75], [3, 84], [4, 90], [5, 95], [7, 103], [10, 113], [15, 126], [20, 134], [30, 149],
  [40, 160], [50, 169], [60, 177], [80, 191], [100, 201], [120, 211], [140, 220], [160, 227], [180, 234],
  [200, 240], [220, 246], [240, 251], [254, 253], [255, 255],
]);

/** pokecrystal FleeMons: the Fast Ball reads only the first three (Magnemite, Grimer, Tangela; a bug). */
const FAST_BALL_SPECIES = [81, 88, 114];

/** Species that evolve with a Moon Stone in Gen 2 (Nidorina, Nidorino, Clefairy, Jigglypuff): the fixed Moon Ball. */
const MOON_STONE_SPECIES = [30, 33, 35, 39];

const cap = v => Math.min(255, v);

/**
 * pokecrystal BallMultiplierFunctionTable: the catch rate after the ball's function.
 * Bugs kept with the faithfulBugsGen2 battle feature: Moon Ball never boosts (it looks for a Burn
 * Heal evolution), Love Ball boosts the same gender. Off, the Moon Ball is ×4 for Moon Stone
 * evolvers and the Love Ball ×8 for the opposite gender. Always kept: the Fast Ball checks only
 * three species. Friend Ball and Poké Ball change nothing.
 * Not kept: the Heavy Ball's wrong weights for Kadabra, Tauros and Sunflora (bank lookup).
 * @param {number} rate
 * @param {string} ball
 * @param {BallContext} [ctx]
 * @param {number|object} [generation=2]
 */
export function gen2BallRate(rate, ball, ctx = {}, generation = 2) {
  const bugs = feature(generation, 'faithfulBugsGen2');
  switch (ballKey(ball)) {
    case 'ULTRA': return cap(rate * 2);
    case 'GREAT':
    case 'SAFARI':
    case 'PARK': return cap(rate + (rate >> 1));
    case 'HEAVY': {
      // Weight in hectograms (the game converts pounds); 102.4 kg steps.
      const hg = Math.floor((ctx.weight ?? 0) * 10);
      if (hg < 1024) return Math.max(1, rate - 20);
      const bonus = hg < 2048 ? 0 : hg < 3072 ? 20 : hg < 4096 ? 30 : 40;
      return cap(rate + bonus);
    }
    case 'LEVEL': {
      const player = ctx.playerLevel ?? 0;
      const level = ctx.level ?? 0;
      if (level >= player) return rate;
      if (level >= player >> 1) return cap(rate * 2);
      if (level >= player >> 2) return cap(rate * 4);
      return cap(rate * 8);
    }
    case 'LURE': return ctx.fishing ? cap(rate * 3) : rate;
    case 'FAST': return FAST_BALL_SPECIES.includes(ctx.species) ? cap(rate * 4) : rate;
    case 'LOVE': {
      const g = ctx.gender, pg = ctx.playerGender;
      const gendered = x => x === 'MALE' || x === 'FEMALE';
      if (ctx.species == null || ctx.species !== ctx.playerSpecies || !gendered(g) || !gendered(pg)) return rate;
      return (g === pg) === bugs ? cap(rate * 8) : rate;
    }
    case 'MOON': return !bugs && MOON_STONE_SPECIES.includes(ctx.species) ? cap(rate * 4) : rate;
    default: return rate; // POKE, FRIEND
  }
}

/**
 * The final catch rate pokecrystal compares Random against (wFinalCatchRate).
 * @param {CatchParams} p
 * @param {number|object} [generation=2]
 */
export function gen2FinalCatchRate(p, generation = 2) {
  const ball = ballKey(p.ball);
  const rate = gen2BallRate(Math.min(255, p.catchRate) & 0xff, ball, p.ballContext, generation);
  if (ball === 'LEVEL') return rate;
  let hp2 = p.hp * 2;
  let max3 = p.maxHp * 3;
  if (max3 > 0xff) {
    max3 >>= 2;
    hp2 = (hp2 >> 2) & 0xff || 1;
  }
  const b = max3 & 0xff;
  const c = hp2 & 0xff;
  // Divide by b; b is 0 only when 3·maxHP/4 is a multiple of 256 (the game's divide fails there).
  let a = b ? idiv(rate * ((b - c) & 0xff), b) & 0xff : rate;
  if (!a) a = 1;
  if (sleepOrFreeze(p.status)) a = cap(a + 10);
  else if (hasStatus(p.status) && !feature(generation, 'faithfulBugsGen2')) a = cap(a + 5); // the bug: BRN/PSN/PAR add nothing
  return a;
}

/**
 * pokecrystal PokeBallEffect + GetPokeBallWobble. Random numbers are 0–255.
 * @param {CatchParams} p
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=2]
 * @returns {{caught:boolean, shakes:number}}
 */
export function rollCatchGen2(p, rng, generation = 2) {
  if (ballKey(p.ball) === 'MASTER') return { caught: true, shakes: 4 };
  const rate = gen2FinalCatchRate(p, generation);
  if (rng.int(256) <= rate) return { caught: true, shakes: 4 };
  const chance = WOBBLE_PROBABILITIES.find(([r]) => r >= rate)[1];
  let shakes = 0;
  while (shakes < 3 && rng.int(256) < chance) shakes++;
  return { caught: false, shakes };
}

// ─── The lowest chance ──────────────────────────────────────────────────────

/** The chance (0–1) a failed throw is caught after all, so that a throw of `chance` reaches `min` overall. */
const secondChance = (chance, min) => (chance >= min ? 0 : (min - chance) / (1 - chance));

// ─── Any gen ────────────────────────────────────────────────────────────────

/**
 * Throw a ball. `shakes`: wobbles shown when it fails (0–3); 4 when caught. A critical capture
 * shows one wobble: `{caught, shakes: 1, critical: true}`.
 * @param {CatchParams} p
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 * @param {{int:function(number):number}} [critRng=rng] - The critical capture roll (0–255)
 * @returns {{caught:boolean, shakes:number, critical:boolean}}
 */
export function rollCatch(p, rng, generation = 3, critRng = rng) {
  const gen = genNumber(generation);
  const min = feature(generation, 'minCatchRate') / 100;
  if (min >= 1) return { caught: true, shakes: 4, critical: false };
  const crit = p.criticalCapture && hasCriticalCapture(generation) ? p.criticalCapture : null;
  /** The critical roll; on a critical throw, one shake check against `shakeOdds` decides it. */
  const critical = (rate, shakeOdds) => {
    const chance = crit ? criticalCaptureChance(rate, crit) : 0;
    if (!(chance > 0 && critRng.int(256) < chance)) return null;
    return { caught: rng.int(65536) < Math.max(shakeOdds, Math.ceil(65536 * min)), shakes: 1, critical: true };
  };
  if (gen <= 2) {
    if (ballKey(p.ball) === 'MASTER') return { caught: true, shakes: 4, critical: false };
    if (crit) {
      const rate = Math.max(1, gen === 1 ? Math.min(255, p.catchRate) : gen2FinalCatchRate(p, generation));
      const c = critical(rate, rate >= 255 ? 65536 : idiv(1048560, isqrt(isqrt(idiv(16711680, rate)))));
      if (c) return c;
    }
    const roll = gen === 1 ? rollCatchGen1(p, rng) : rollCatchGen2(p, rng, generation);
    if (!roll.caught && min > 0) {
      const chance = gen === 1 ? catchChanceGen1(p) : (gen2FinalCatchRate(p, generation) + 1) / 256;
      const again = secondChance(chance, min);
      if (again > 0 && rng.int(65536) < Math.ceil(65536 * again)) return { caught: true, shakes: 4, critical: false };
    }
    return { ...roll, critical: false };
  }
  const { guaranteed, shakeOdds: gameOdds, rate } = getCatchOdds(p, generation);
  if (guaranteed) return { caught: true, shakes: 4, critical: false };
  const c = critical(rate, gameOdds);
  if (c) return c;
  const shakeOdds = Math.max(gameOdds, Math.ceil(65536 * min ** 0.25));
  let shakes = 0;
  while (shakes < 4 && rng.int(65536) < shakeOdds) shakes++;
  return { caught: shakes === 4, shakes, critical: false };
}
