import { RNG } from './rng';
import { rollSleepTurns } from '../mechanics/status';

// Reference values worked out with BigInt from state = (state · 0x41C64E6D + 0x6073) mod 2^32:
//   seed 0          → states 24691, 3917380458, 1383151765, 833674724
//                     outputs (state >> 16) 0, 59774, 21105, 12720
//   seed 0x12345678 → outputs 2929, 34026, 55690
//   seed 0xFFFFFFFF → state 3191476742, output 48698

describe('RNG.next', () => {
  test('advances the GBA LCG and returns the upper 16 bits', () => {
    const rng = new RNG(0);
    expect(rng.next()).toBe(0);
    expect(rng.state).toBe(24691);
    expect(rng.next()).toBe(59774);
    expect(rng.state).toBe(3917380458);
    expect(rng.next()).toBe(21105);
    expect(rng.next()).toBe(12720);
    expect(rng.state).toBe(833674724);
  });

  test('matches the reference sequence for another seed', () => {
    const rng = new RNG(0x12345678);
    expect([rng.next(), rng.next(), rng.next()]).toEqual([2929, 34026, 55690]);
  });

  test('handles the 32-bit wraparound without precision loss', () => {
    const rng = new RNG(0xFFFFFFFF);
    expect(rng.next()).toBe(48698);
    expect(rng.state).toBe(3191476742);
  });

  test('coerces the seed to an unsigned 32-bit integer', () => {
    expect(new RNG(-1).state).toBe(0xFFFFFFFF);
    expect(new RNG(2 ** 32 + 5).state).toBe(5);
    expect(new RNG(-1).next()).toBe(48698);
  });

  test('is deterministic for the same seed', () => {
    const a = new RNG(777);
    const b = new RNG(777);
    for (let i = 0; i < 20; i++) expect(a.next()).toBe(b.next());
  });
});

describe('RNG.nextInt', () => {
  test('returns min + output % (max − min + 1)', () => {
    const rng = new RNG(0);
    expect(rng.nextInt(0, 31)).toBe(0); // 0 % 32
    expect(rng.nextInt(0, 31)).toBe(30); // 59774 % 32
    expect(rng.nextInt(10, 14)).toBe(10); // 10 + 21105 % 5 = 10 + 0
    expect(rng.nextInt(1, 100)).toBe(21); // 1 + 12720 % 100
  });
});

describe('RNG.nextFloat', () => {
  test('returns output / 65536 in [0, 1)', () => {
    const rng = new RNG(0);
    expect(rng.nextFloat()).toBe(0);
    expect(rng.nextFloat()).toBe(59774 / 65536);
  });
});

describe('RNG.nextBool', () => {
  test('is true when output % denominator < numerator', () => {
    const rng = new RNG(0);
    expect(rng.nextBool(1, 8192)).toBe(true); // 0 % 8192 = 0 < 1
    expect(rng.nextBool(1, 8192)).toBe(false); // 59774 % 8192 = 2430
    expect(rng.nextBool(1, 2)).toBe(false); // 21105 % 2 = 1
    expect(rng.nextBool(4529, 8192)).toBe(true); // 12720 % 8192 = 4528
  });
});

describe('RNG.int', () => {
  test('returns output % n', () => {
    const rng = new RNG(0);
    expect(rng.int(256)).toBe(0);
    expect(rng.int(256)).toBe(126); // 59774 % 256
    expect(rng.int(4)).toBe(1); // 21105 % 4
  });
});

describe('RNG.chance', () => {
  test('defaults the denominator to 100', () => {
    const rng = new RNG(0);
    rng.next();
    rng.next();
    rng.next();
    // next output 12720 → 12720 % 100 = 20
    const snapshot = rng.state;
    expect(rng.chance(21)).toBe(true);
    rng.state = snapshot;
    expect(rng.chance(20)).toBe(false);
  });

  test('uses an explicit denominator', () => {
    const rng = new RNG(0);
    rng.next();
    expect(rng.chance(127, 256)).toBe(true); // 59774 % 256 = 126
  });
});

describe('RNG.state', () => {
  test('restoring a snapshot replays the same sequence', () => {
    const rng = new RNG(42);
    rng.next();
    const snapshot = rng.state;
    const first = [rng.next(), rng.next(), rng.next()];
    rng.state = snapshot;
    expect([rng.next(), rng.next(), rng.next()]).toEqual(first);
  });

  test('the setter coerces to unsigned 32-bit', () => {
    const rng = new RNG(0);
    rng.state = -1;
    expect(rng.state).toBe(0xFFFFFFFF);
  });

  test('works as the mechanics rng port', () => {
    // Gen 3 sleep: (Random() & 3) + 2; seed 0 first output 0 → 2. Gen 4: int(4) + 1 → 1.
    expect(rollSleepTurns(new RNG(0), 3)).toBe(2);
    expect(rollSleepTurns(new RNG(0), 4)).toBe(1);
  });
});
