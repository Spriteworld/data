/**
 * Deterministic rng port for tests: returns queued values from `int(n)` (each
 * taken modulo n), then `fallback`. Records every call in `calls`.
 */
export default class FakeRng {
  /** @param {number[]} [values] @param {number} [fallback=0] */
  constructor(values = [], fallback = 0) {
    this.values = [...values];
    this.fallback = fallback;
    this.calls = [];
  }

  int(n) {
    const v = (this.values.length ? this.values.shift() : this.fallback) % n;
    this.calls.push(['int', n, v]);
    return v;
  }

  chance(num, den = 100) {
    return this.int(den) < num;
  }
}
