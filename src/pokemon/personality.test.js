import { withFeatures } from '../mechanics/features.js';
import {
  NATURE_ORDER, shinyThreshold, shinyValue, natureFromPersonality, genderThreshold, genderFromPersonality,
  abilitySlotFromPersonality, isShiny, solvePersonality,
} from './personality.js';
import { GENDERS } from '../genders';
import { GEN_3 } from '../pokedex/generations.js';
import { RNG } from '../utilities/rng';

const M = GENDERS.MALE, F = GENDERS.FEMALE;
const ratio = female => [{ name: M, ratio: 100 - female }, { name: F, ratio: female }];

describe('natureFromPersonality', () => {
  test('follows pokeemerald nature ids', () => {
    expect(NATURE_ORDER).toHaveLength(25);
    expect(NATURE_ORDER[0]).toBe('HARDY');
    expect(NATURE_ORDER[3]).toBe('ADAMANT');
    expect(NATURE_ORDER[24]).toBe('QUIRKY');
    expect(natureFromPersonality(28)).toBe('ADAMANT');
    expect(natureFromPersonality(0xFFFFFFFF)).toBe(NATURE_ORDER[0xFFFFFFFF % 25]);
  });
});

describe('genderThreshold / genderFromPersonality', () => {
  test('PERCENT_FEMALE truncates like the u8 field', () => {
    expect(genderThreshold(ratio(12.5))).toBe(31);
    expect(genderThreshold(ratio(25))).toBe(63);
    expect(genderThreshold(ratio(50))).toBe(127);
    expect(genderThreshold(ratio(75))).toBe(191);
  });

  test('fixed and missing gender data', () => {
    expect(genderThreshold(ratio(0))).toBe(M);
    expect(genderThreshold(ratio(100))).toBe(F);
    expect(genderThreshold([{ name: GENDERS.GENDERLESS, ratio: 100 }])).toBe(GENDERS.GENDERLESS);
    expect(genderThreshold(F)).toBe(F);
    expect(genderThreshold(undefined)).toBeNull();
    expect(genderFromPersonality(5, undefined)).toBeNull();
  });

  test('female when the threshold is above the low byte', () => {
    expect(genderFromPersonality(0x1234567E, ratio(50))).toBe(F); // 126 < 127
    expect(genderFromPersonality(0x1234567F, ratio(50))).toBe(M); // 127
    expect(genderFromPersonality(0, ratio(0))).toBe(M);
  });
});

describe('abilitySlotFromPersonality', () => {
  test('is the lowest bit', () => {
    expect(abilitySlotFromPersonality(4)).toBe(0);
    expect(abilitySlotFromPersonality(0x80000001)).toBe(1);
  });
});

describe('shinyValue / isShiny', () => {
  test('Gen 3: tid ^ sid ^ high ^ low below 8', () => {
    const tid = 0x1234, sid = 0x5678;
    const hi = 0xABCD;
    const lo = tid ^ sid ^ hi; // shiny value 0
    const p = ((hi << 16) | lo) >>> 0;
    expect(shinyValue(tid, sid, p)).toBe(0);
    expect(isShiny({ personality: p, tid, sid }, 3)).toBe(true);
    expect(isShiny({ personality: (p ^ 7) >>> 0, tid, sid }, GEN_3)).toBe(true);
    expect(isShiny({ personality: (p ^ 8) >>> 0, tid, sid }, 3)).toBe(false);
  });

  test('Gen 6+ threshold is 16', () => {
    expect(shinyThreshold(5)).toBe(8);
    expect(shinyThreshold(6)).toBe(16);
    const rates = [8192, 4096, 1365, 512];
    expect(rates.map(shinyRate => shinyThreshold(withFeatures(3, { shinyRate })))).toEqual([8, 16, 48, 128]);
    expect(isShiny({ personality: 127, tid: 0, sid: 0 }, withFeatures(3, { shinyRate: 512 }))).toBe(true);
    expect(isShiny({ personality: 128, tid: 0, sid: 0 }, withFeatures(3, { shinyRate: 512 }))).toBe(false);
    const p = ((0x0000 << 16) | 15) >>> 0;
    expect(isShiny({ personality: p, tid: 0, sid: 0 }, 6)).toBe(true);
    expect(isShiny({ personality: p, tid: 0, sid: 0 }, 5)).toBe(false);
  });

  test('Gen 2: from the DVs (either key style)', () => {
    expect(isShiny({ ivs: { attack: 2, defense: 10, speed: 10, spAttack: 10 } }, 2)).toBe(true);
    expect(isShiny({ ivs: { ATTACK: 15, DEFENSE: 10, SPEED: 10, SPECIAL_ATTACK: 10 } }, 2)).toBe(true);
    expect(isShiny({ ivs: { attack: 1, defense: 10, speed: 10, spAttack: 10 } }, 2)).toBe(false);
    expect(isShiny({ ivs: { attack: 2, defense: 11, speed: 10, spAttack: 10 } }, 2)).toBe(false);
    // Gen 3 IVs above 15 clamp, as battle reads them
    expect(isShiny({ ivs: { attack: 31, defense: 10, speed: 10, spAttack: 10 } }, 2)).toBe(true);
  });

  test('Gen 1: never; Gen 3 without a personality falls back to the flag', () => {
    expect(isShiny({ shiny: true, ivs: { attack: 2, defense: 10, speed: 10, spAttack: 10 } }, 1)).toBe(false);
    expect(isShiny({ shiny: true }, 3)).toBe(true);
    expect(isShiny({ isShiny: true }, 3)).toBe(true);
    expect(isShiny({}, 3)).toBe(false);
    expect(isShiny(null, 3)).toBe(false);
  });
});

describe('solvePersonality', () => {
  const rng = new RNG(42);
  const rng16 = () => rng.int(0x10000);

  test('meets shiny, nature and gender together', () => {
    const p = solvePersonality({
      rng16, tid: 100, sid: 200, shiny: true, nature: 'TIMID', gender: F, genderField: ratio(12.5), generation: 3,
    });
    expect(shinyValue(100, 200, p)).toBeLessThan(8);
    expect(natureFromPersonality(p)).toBe('TIMID');
    expect(genderFromPersonality(p, ratio(12.5))).toBe(F);
  });

  test('shiny: false never returns a shiny personality', () => {
    for (let i = 0; i < 50; i++) {
      const p = solvePersonality({ rng16, tid: 1, sid: 1, shiny: false });
      expect(shinyValue(1, 1, p)).toBeGreaterThanOrEqual(8);
    }
  });

  test('ignores a gender constraint on a fixed-gender species', () => {
    expect(solvePersonality({ rng16, tid: 1, sid: 1, gender: F, genderField: ratio(0) })).not.toBeNull();
  });

  test('returns null when a stuck rng never matches', () => {
    expect(solvePersonality({ rng16: () => 0, tid: 0, sid: 0, nature: 'QUIRKY', maxTries: 10 })).toBeNull();
  });
});
