/**
 * Gen 3-faithful seeded RNG — Linear Congruential Generator (LCG).
 *
 * Uses the same parameters as the GBA hardware RNG:
 *   state = (state × 0x41C64E6D + 0x6073) & 0xFFFFFFFF
 *
 * The upper 16 bits of each step are the output value (0–65535),
 * matching how the original games consume the RNG.
 *
 * @example
 *   const rng = new RNG(seed);
 *   const iv   = rng.nextInt(0, 31);
 *   const nature = rng.nextInt(0, 24);
 *   const shiny  = rng.nextBool(1, 8192);
 */
export class RNG {
  /**
   * @param {number} seed - 32-bit unsigned integer
   */
  constructor(seed) {
    this._state = seed >>> 0;
  }

  /**
   * Advance the LCG one step.
   * @returns {number} Upper 16 bits of the new state (0–65535).
   */
  next() {
    this._state = (Math.imul(this._state, 0x41C64E6D) + 0x6073) >>> 0;
    return this._state >>> 16;
  }

  /**
   * Uniform integer in [min, max] inclusive.
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  nextInt(min, max) {
    return min + (this.next() % (max - min + 1));
  }

  /**
   * Uniform float in [0, 1).
   * @returns {number}
   */
  nextFloat() {
    return this.next() / 0x10000;
  }

  /**
   * Returns true with probability numerator / denominator.
   * @param {number} numerator
   * @param {number} denominator
   * @returns {boolean}
   * @example rng.nextBool(1, 8192) // Gen 3 shiny odds
   */
  nextBool(numerator, denominator) {
    return this.next() % denominator < numerator;
  }

  // ─── Mechanics rng port ───────────────────────────────────────────────────
  // data/src/mechanics/* accept any object with `int(n)` and `chance(num, den)`.

  /**
   * Uniform integer in [0, n). Mirrors the games' `Random() % n`.
   * @param {number} n
   * @returns {number}
   */
  int(n) {
    return this.next() % n;
  }

  /**
   * True with probability num / den.
   * @param {number} num
   * @param {number} [den=100]
   * @returns {boolean}
   */
  chance(num, den = 100) {
    return this.nextBool(num, den);
  }

  /**
   * Current internal state — snapshot before a sequence to replay it later.
   * @type {number}
   */
  get state() {
    return this._state;
  }

  set state(s) {
    this._state = s >>> 0;
  }
}
