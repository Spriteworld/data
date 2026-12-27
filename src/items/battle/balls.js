import { genNumber } from '../../mechanics/util.js';
import { ballKey } from '../../mechanics/catch.js';

/**
 * Poké Balls the player can throw in battle, per generation. The catch formulas are in
 * mechanics/catch.js (rollCatch); this table says which balls exist in a generation and what the
 * battle text calls them.
 *
 * - Gen 1 (pokered): Poké, Great, Ultra, Master.
 * - Gen 2 (pokecrystal): those plus Kurt's Apricorn balls (Level, Lure, Moon, Friend, Fast,
 *   Heavy, Love).
 * - Gen 3 (pokeemerald): Poké, Great, Ultra, Master, Net, Dive, Nest, Repeat, Timer, Luxury, Premier.
 *
 * Safari Ball and Park Ball are left out: they never come from the bag. A Safari Zone battle throws its own
 * (mechanics/safari.js); the Bug-Catching Contest has no battle here.
 */

const GEN1 = ['poke_ball', 'great_ball', 'ultra_ball', 'master_ball'];
const GEN2 = [...GEN1, 'level_ball', 'lure_ball', 'moon_ball', 'friend_ball', 'fast_ball', 'heavy_ball', 'love_ball'];
const GEN3 = [...GEN1, 'net_ball', 'dive_ball', 'nest_ball', 'repeat_ball', 'timer_ball', 'luxury_ball', 'premier_ball'];
const TABLES = { 1: GEN1, 2: GEN2, 3: GEN3 };

/**
 * @typedef {object} BallDef
 * @property {string} id   - snake_case item id ('poke_ball')
 * @property {string} key  - mechanics/catch.js key ('POKE')
 * @property {string} name - Battle text name ('POKé BALL')
 * @property {number} gen  - The table it came from (1–3)
 */

const cache = new Map();

/** 'Poké Ball', 'pokeball', 'POKE_BALL' → 'poke_ball'. */
export function ballId(ball) {
  const key = ballKey(ball);
  return key ? `${key.toLowerCase()}_ball` : '';
}

/**
 * The ball in a generation, or null when it isn't a ball or doesn't exist in that generation.
 * @param {string} ball
 * @param {number|object} [generation=3]
 * @returns {BallDef|null}
 */
export function getBall(ball, generation = 3) {
  const gen = Math.min(3, genNumber(generation));
  const id = ballId(ball);
  const cacheKey = `${gen}:${id}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  const def = TABLES[gen].includes(id)
    ? Object.freeze({ id, key: ballKey(id), name: id === 'poke_ball' ? 'POKé BALL' : id.replace('_', ' ').toUpperCase(), gen })
    : null;
  cache.set(cacheKey, def);
  return def;
}

/** Ball ids that exist in a generation. */
export function ballIds(generation = 3) {
  return [...TABLES[Math.min(3, genNumber(generation))]];
}
