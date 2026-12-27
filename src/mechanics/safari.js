import { idiv } from './util.js';

/**
 * The Safari Zone's battle rules (pokefirered): the player throws SAFARI BALLs, bait and rocks at a wild Pokémon
 * instead of fighting it, and it may flee after each turn.
 *
 * The state of an encounter is plain data, made by `safariEncounter` and changed by returning a new one:
 * `{ catchFactor, baseCatchFactor, escapeFactor, bait, rock }`. `bait` / `rock` count the turns the Pokémon stays
 * eating / angry; only one is above 0 at a time.
 */

/** What the game gives the player at the entrance (EnterSafariMode), and what it costs. */
export const SAFARI_BALLS = 30;
export const SAFARI_STEPS = 600;
export const SAFARI_FEE = 500;

/** gSpeciesInfo safariZoneFleeRate, by national dex number; every other species has 0. */
export const SAFARI_FLEE_RATES = Object.freeze({
  29: 50, 30: 75, 32: 50, 33: 75, 46: 50, 47: 75, 48: 50, 49: 75, 54: 50, 60: 50, 79: 50, 84: 50,
  102: 75, 111: 75, 113: 125, 115: 125, 118: 50, 119: 75, 123: 125, 127: 125, 128: 125, 129: 25, 147: 100, 148: 125,
});

/** Factors are the species' 0–255 rates on a 0–20 scale (1275 = 255 × 5: a factor is a chance in twentieths). */
const toFactor = rate => idiv(rate * 100, 1275);

/** The most turns bait or a rock can last, and the ceiling of a factor. */
const MAX_TURNS = 6;
const MAX_FACTOR = 20;

/**
 * @typedef {object} SafariEncounter
 * @property {number} catchFactor
 * @property {number} baseCatchFactor - the species' own, which it goes back to when it stops being angry
 * @property {number} escapeFactor
 * @property {number} bait
 * @property {number} rock
 */

/**
 * An encounter at its start (battle_main.c).
 * @param {{catchRate:number, fleeRate?:number}} rates - the species' 0–255 rates
 * @returns {SafariEncounter}
 */
export function safariEncounter({ catchRate, fleeRate = 0 }) {
  const catchFactor = toFactor(catchRate);
  return { catchFactor, baseCatchFactor: catchFactor, escapeFactor: Math.max(2, toFactor(fleeRate)), bait: 0, rock: 0 };
}

/** The catch rate a SAFARI BALL is thrown with (Cmd_handleballthrow); the ball's own ×1.5 comes on top, in `rollCatch`. */
export function safariCatchRate(state) {
  return idiv(state.catchFactor * 1275, 100);
}

const throwTurns = (now, rng) => Math.min(MAX_TURNS, now + rng.int(5) + 2);

/** Bait: harder to catch, less likely to flee (HandleAction_ThrowBait). */
export function throwBait(state, rng) {
  const halved = state.catchFactor >> 1;
  return { ...state, bait: throwTurns(state.bait, rng), rock: 0, catchFactor: halved <= 2 ? 3 : halved };
}

/** A rock: easier to catch, more likely to flee (HandleAction_ThrowRock). */
export function throwRock(state, rng) {
  return { ...state, rock: throwTurns(state.rock, rng), bait: 0, catchFactor: Math.min(MAX_FACTOR, state.catchFactor * 2) };
}

/** The chance, in percent, that it flees this turn (Cmd_if_random_safari_flee). */
export function safariFleeChance({ escapeFactor, bait, rock }) {
  const rate = rock ? Math.min(MAX_FACTOR, escapeFactor * 2) : bait ? Math.max(1, idiv(escapeFactor, 4)) : escapeFactor;
  return rate * 5;
}

/** Whether it flees this turn. */
export function rollSafariFlee(state, rng) {
  return rng.int(100) < safariFleeChance(state);
}

/**
 * It stays: bait or anger wears down a turn (HandleAction_WatchesCarefully). Calming down puts the catch factor back
 * to the species' own; finishing the bait doesn't.
 * @param {SafariEncounter} state
 * @returns {{state:SafariEncounter, reaction:'watching'|'angry'|'eating'}}
 */
export function safariReaction(state) {
  if (state.rock) {
    const rock = state.rock - 1;
    return rock ? { state: { ...state, rock }, reaction: 'angry' }
      : { state: { ...state, rock, catchFactor: state.baseCatchFactor }, reaction: 'watching' };
  }
  if (state.bait) {
    const bait = state.bait - 1;
    return { state: { ...state, bait }, reaction: bait ? 'eating' : 'watching' };
  }
  return { state, reaction: 'watching' };
}
