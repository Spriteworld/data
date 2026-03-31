import { MULTI_HIT_MOVES, rollHitCount } from './multiHit.js';

// ─── rollHitCount ─────────────────────────────────────────────────────────────

describe('rollHitCount', () => {
  test('returns the fixed value when min === max', () => {
    expect(rollHitCount(2, 2)).toBe(2);
    expect(rollHitCount(5, 5)).toBe(5);
  });

  test('always returns a value in [2, 5] for the standard variable range', () => {
    for (let i = 0; i < 100; i++) {
      const n = rollHitCount(2, 5);
      expect(n).toBeGreaterThanOrEqual(2);
      expect(n).toBeLessThanOrEqual(5);
    }
  });

  test('uses the weighted table for the 2–5 range', () => {
    // Table is [2,2,2,3,3,3,4,5] — 8 entries.
    const mock = jest.spyOn(Math, 'random');

    mock.mockReturnValue(0 / 8);   expect(rollHitCount(2, 5)).toBe(2); // index 0
    mock.mockReturnValue(3 / 8);   expect(rollHitCount(2, 5)).toBe(3); // index 3
    mock.mockReturnValue(6 / 8);   expect(rollHitCount(2, 5)).toBe(4); // index 6
    mock.mockReturnValue(7.5 / 8); expect(rollHitCount(2, 5)).toBe(5); // index 7

    mock.mockRestore();
  });

  test('fallback range: returns a value between min and max inclusive', () => {
    for (let i = 0; i < 50; i++) {
      const n = rollHitCount(3, 7);
      expect(n).toBeGreaterThanOrEqual(3);
      expect(n).toBeLessThanOrEqual(7);
    }
  });
});

// ─── MULTI_HIT_MOVES registry ─────────────────────────────────────────────────

describe('MULTI_HIT_MOVES registry', () => {
  test('all entries have numeric minHits and maxHits with maxHits >= minHits', () => {
    Object.entries(MULTI_HIT_MOVES).forEach(([name, def]) => {
      expect(typeof def.minHits).toBe('number');
      expect(typeof def.maxHits).toBe('number');
      expect(def.maxHits).toBeGreaterThanOrEqual(def.minHits);
    });
  });

  test('double kick and twineedle always hit exactly twice', () => {
    expect(MULTI_HIT_MOVES['double kick']).toEqual({ minHits: 2, maxHits: 2 });
    expect(MULTI_HIT_MOVES['twineedle']).toEqual({ minHits: 2, maxHits: 2 });
  });

  test('variable hit moves span 2–5', () => {
    const variable = [
      'double slap', 'comet punch', 'fury attack', 'fury swipes',
      'pin missile', 'spike cannon', 'bone rush', 'arm thrust',
      'bullet seed', 'icicle spear', 'rock blast',
    ];
    variable.forEach(name => {
      expect(MULTI_HIT_MOVES[name]).toEqual({ minHits: 2, maxHits: 5 });
    });
  });
});
