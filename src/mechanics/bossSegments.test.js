import {
  bossSegmentBoundary, bossSegmentIndexAt, bossSegmentDamage, bossSegmentBoostStages, pickBossBoostStat,
} from './bossSegments.js';
import { Mechanics } from '../index.js';

describe('bossSegmentBoundary / bossSegmentIndexAt', () => {
  test('boundaries split max HP evenly, rounded', () => {
    expect([0, 1, 2, 3].map(i => bossSegmentBoundary(100, 3, i))).toEqual([0, 33, 67, 100]);
  });

  test('the index counts boundaries strictly below the HP', () => {
    // 300 HP, 3 segments: boundaries 100, 200
    expect(bossSegmentIndexAt(300, 300, 3)).toBe(2);
    expect(bossSegmentIndexAt(201, 300, 3)).toBe(2);
    expect(bossSegmentIndexAt(200, 300, 3)).toBe(1);
    expect(bossSegmentIndexAt(101, 300, 3)).toBe(1);
    expect(bossSegmentIndexAt(100, 300, 3)).toBe(0);
    expect(bossSegmentIndexAt(0, 300, 3)).toBe(0);
  });
});

describe('bossSegmentDamage', () => {
  const boss = (o = {}) => ({ hp: 300, maxHp: 300, segments: 3, segmentIndex: 2, ...o });

  test('a hit that stays in the segment is unchanged', () => {
    expect(bossSegmentDamage({ ...boss(), damage: 99 })).toEqual({ damage: 99, segmentIndex: 2 });
  });

  test('a hit reaching the boundary breaks the shield', () => {
    expect(bossSegmentDamage({ ...boss(), damage: 100 })).toEqual({ damage: 100, segmentIndex: 1 });
  });

  test('damage past the boundary is wasted below one more segment of overflow', () => {
    expect(bossSegmentDamage({ ...boss(), damage: 199 })).toEqual({ damage: 100, segmentIndex: 1 });
  });

  test('an overflow of 2, 4, 8 … segments breaks 1, 2, 3 … more shields', () => {
    // overflow 199: wasted; 200 (2 segments): one more
    expect(bossSegmentDamage({ ...boss(), damage: 299 })).toEqual({ damage: 100, segmentIndex: 1 });
    expect(bossSegmentDamage({ ...boss(), damage: 300 })).toEqual({ damage: 200, segmentIndex: 0 });
    // 5 segments of 100: overflow 399 → 1 more; 400 = 4 segments → 2 more (log2 4)
    const five = { hp: 500, maxHp: 500, segments: 5, segmentIndex: 4 };
    expect(bossSegmentDamage({ ...five, damage: 499 })).toEqual({ damage: 200, segmentIndex: 2 });
    expect(bossSegmentDamage({ ...five, damage: 500 })).toEqual({ damage: 300, segmentIndex: 1 });
  });

  test('an overflow covering every shield knocks it out', () => {
    // index 2, overflow 900 (log2 9 → 3) capped at the 2 shields left: stops at boundary 0
    expect(bossSegmentDamage({ ...boss(), damage: 1000 })).toEqual({ damage: 300, segmentIndex: 0 });
    // overflow 400 (log2 4 → 2): every shield too
    expect(bossSegmentDamage({ ...boss(), damage: 500 })).toEqual({ damage: 300, segmentIndex: 0 });
  });

  test('the last segment has no clamp', () => {
    expect(bossSegmentDamage({ ...boss({ hp: 80, segmentIndex: 0 }), damage: 500 })).toEqual({ damage: 500, segmentIndex: 0 });
  });

  test('a mid-segment hit uses the HP left above the boundary', () => {
    expect(bossSegmentDamage({ ...boss({ hp: 250 }), damage: 80 })).toEqual({ damage: 50, segmentIndex: 1 });
  });
});

describe('bossSegmentBoostStages', () => {
  test('+1, +2 for the last shield with 3+ segments, +2 for the second-to-last with 5+', () => {
    expect(bossSegmentBoostStages(2, 0)).toBe(1);
    expect(bossSegmentBoostStages(3, 1)).toBe(1);
    expect(bossSegmentBoostStages(3, 0)).toBe(2);
    expect(bossSegmentBoostStages(5, 2)).toBe(1);
    expect(bossSegmentBoostStages(5, 1)).toBe(2);
    expect(bossSegmentBoostStages(5, 0)).toBe(2);
  });
});

describe('pickBossBoostStat', () => {
  const candidates = [{ stat: 'attack', weight: 100 }, { stat: 'speed', weight: 50 }];
  test('weighted by stat value', () => {
    expect(pickBossBoostStat(candidates, { int: () => 0 })).toBe('attack');
    expect(pickBossBoostStat(candidates, { int: () => 99 })).toBe('attack');
    expect(pickBossBoostStat(candidates, { int: () => 100 })).toBe('speed');
    expect(pickBossBoostStat(candidates, { int: n => n - 1 })).toBe('speed');
  });

  test('nothing left to raise', () => {
    expect(pickBossBoostStat([], { int: () => 0 })).toBeUndefined();
  });

  test('exported from Mechanics', () => {
    expect(Mechanics.bossSegmentDamage).toBe(bossSegmentDamage);
  });
});
