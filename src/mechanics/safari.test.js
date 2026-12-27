import {
  safariEncounter, safariCatchRate, throwBait, throwRock, safariFleeChance, rollSafariFlee, safariReaction, SAFARI_FLEE_RATES,
} from './safari.js';

const rolls = (...n) => ({ int: () => n.shift() });

describe('safari zone', () => {
  test('factors are the rates on a 0–20 scale, the escape factor at least 2', () => {
    expect(safariEncounter({ catchRate: 45, fleeRate: 125 })).toMatchObject({ catchFactor: 3, escapeFactor: 9, bait: 0, rock: 0 });
    expect(safariEncounter({ catchRate: 255, fleeRate: 25 })).toMatchObject({ catchFactor: 20, escapeFactor: 2 });
    expect(safariEncounter({ catchRate: 235 }).escapeFactor).toBe(2);
    expect(safariCatchRate({ catchFactor: 3 })).toBe(38);
    expect(safariCatchRate({ catchFactor: 20 })).toBe(255);
  });

  test('flee rates are keyed by dex number', () => {
    expect(SAFARI_FLEE_RATES[113]).toBe(125); // Chansey
    expect(SAFARI_FLEE_RATES[129]).toBe(25);  // Magikarp
    expect(Object.keys(SAFARI_FLEE_RATES)).toHaveLength(24);
  });

  test('bait halves the catch factor (3 at the lowest) and stops the anger', () => {
    const s = { ...safariEncounter({ catchRate: 235, fleeRate: 50 }), rock: 3 };
    const one = throwBait(s, rolls(0));
    expect(one).toMatchObject({ catchFactor: 9, bait: 2, rock: 0 });
    const more = throwBait(throwBait(one, rolls(4)), rolls(4));
    expect(more).toMatchObject({ catchFactor: 3, bait: 6 });
  });

  test('a rock doubles the catch factor (20 at the most) and ends the meal', () => {
    const s = { ...safariEncounter({ catchRate: 190, fleeRate: 50 }), bait: 3 };
    expect(throwRock(s, rolls(1))).toMatchObject({ catchFactor: 20, rock: 3, bait: 0 });
    expect(throwRock({ ...s, rock: 5 }, rolls(4)).rock).toBe(6);
  });

  test('the flee chance: ×2 angry, ÷4 eating', () => {
    const s = safariEncounter({ catchRate: 45, fleeRate: 125 });
    expect(safariFleeChance(s)).toBe(45);
    expect(safariFleeChance({ ...s, rock: 1 })).toBe(90);
    expect(safariFleeChance({ ...s, bait: 1 })).toBe(10);
    expect(safariFleeChance({ ...s, escapeFactor: 2, bait: 1 })).toBe(5);
    expect(safariFleeChance({ ...s, escapeFactor: 15, rock: 1 })).toBe(100);
    expect(rollSafariFlee(s, rolls(44))).toBe(true);
    expect(rollSafariFlee(s, rolls(45))).toBe(false);
  });

  test('staying wears the mood down; calming down restores the catch factor, finishing the bait does not', () => {
    const s = safariEncounter({ catchRate: 45, fleeRate: 125 });
    expect(safariReaction(s)).toEqual({ state: s, reaction: 'watching' });
    const angry = safariReaction({ ...s, rock: 2, catchFactor: 6 });
    expect(angry).toMatchObject({ reaction: 'angry', state: { rock: 1, catchFactor: 6 } });
    expect(safariReaction(angry.state)).toMatchObject({ reaction: 'watching', state: { rock: 0, catchFactor: 3 } });
    const eating = safariReaction({ ...s, bait: 2, catchFactor: 4 });
    expect(eating.reaction).toBe('eating');
    expect(safariReaction(eating.state)).toMatchObject({ reaction: 'watching', state: { bait: 0, catchFactor: 4 } });
  });
});
