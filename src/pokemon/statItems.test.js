import { applyVitamin, applyPpUp } from './statItems.js';
import { maxPp } from './storedMon.js';
import { getMoveDef } from '../moves/moveDefs.js';
import * as GAMES from '../games';

const zero = { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
const mon = (over = {}) => ({
  species: 25, level: 50, game: GAMES.POKEMON_FIRE_RED, nature: 'HARDY', friendship: 70,
  ivs: { ...zero }, evs: { ...zero }, moves: [], ...over,
});

describe('applyVitamin (Gen 3)', () => {
  test('+10 EVs and friendship +5 below 100', () => {
    const { ok, mon: out } = applyVitamin(mon(), 'carbos', 3);
    expect(ok).toBe(true);
    expect(out.evs.speed).toBe(10);
    expect(out.friendship).toBe(75);
  });

  test('friendship +3 below 200, +2 above; Soothe Bell ×1.5; Luxury Ball +1', () => {
    expect(applyVitamin(mon({ friendship: 150 }), 'iron', 3).mon.friendship).toBe(153);
    expect(applyVitamin(mon({ friendship: 220 }), 'iron', 3).mon.friendship).toBe(222);
    expect(applyVitamin(mon({ friendship: 50, item: 'soothe_bell' }), 'iron', 3).mon.friendship).toBe(57);
    expect(applyVitamin(mon({ friendship: 50, ball: 'luxury_ball' }), 'iron', 3).mon.friendship).toBe(56);
    expect(applyVitamin(mon({ friendship: 255 }), 'iron', 3).mon.friendship).toBe(255);
    const met = mon({ friendship: 50, metLocation: 'ROUTE 1' });
    expect(applyVitamin(met, 'iron', 3, { place: 'ROUTE 1' }).mon.friendship).toBe(56);
    expect(applyVitamin(met, 'iron', 3, { place: 'ROUTE 2' }).mon.friendship).toBe(55);
    expect(applyVitamin(mon({ friendship: 50 }), 'iron', 3).mon.friendship).toBe(55);
  });

  test('refused at 100 in the stat; capped at 100', () => {
    expect(applyVitamin(mon({ evs: { ...zero, attack: 100 } }), 'protein', 3).ok).toBe(false);
    expect(applyVitamin(mon({ evs: { ...zero, attack: 95 } }), 'protein', 3).mon.evs.attack).toBe(100);
  });

  test('refused at 510 total; capped at 510', () => {
    const full = { hp: 255, attack: 255, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
    expect(applyVitamin(mon({ evs: full }), 'iron', 3).ok).toBe(false);
    const near = { hp: 255, attack: 250, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
    expect(applyVitamin(mon({ evs: near }), 'iron', 3).mon.evs.defense).toBe(5);
  });

  test('reads STATS-keyed EVs and does not mutate', () => {
    const m = mon({ evs: { HP: 0, ATTACK: 20, DEFENSE: 0, SPECIAL_ATTACK: 0, SPECIAL_DEFENSE: 0, SPEED: 0 } });
    const out = applyVitamin(m, 'protein', 3).mon;
    expect(out.evs.attack).toBe(30);
    expect(m.evs.ATTACK).toBe(20);
  });

  test('HP Up raises current HP by the max HP gained', () => {
    // Pikachu base HP 35, level 100: 10 EVs add floor(10/4) = 2 → +2 max HP
    const out = applyVitamin(mon({ level: 100, hp: 50 }), 'hp_up', 3).mon;
    expect(out.hp).toBe(52);
    expect(applyVitamin(mon({ level: 100 }), 'hp_up', 3).mon).not.toHaveProperty('hp');
  });

  test('not a vitamin', () => {
    expect(applyVitamin(mon(), 'potion', 3).ok).toBe(false);
  });
});

describe('applyVitamin (Gen 1/2)', () => {
  test('+2560 stat exp, refused once the high byte is 100', () => {
    expect(applyVitamin(mon({ evs: { ...zero } }), 'protein', 2).mon.evs.attack).toBe(2560);
    expect(applyVitamin(mon({ evs: { ...zero, attack: 25600 } }), 'protein', 2).ok).toBe(false);
    expect(applyVitamin(mon({ evs: { ...zero, attack: 25599 } }), 'protein', 2).mon.evs.attack).toBe(28159);
  });

  test('Calcium raises Special; no Zinc; Gen 1 has no friendship', () => {
    expect(applyVitamin(mon({ evs: { ...zero, special: 0 } }), 'calcium', 2).mon.evs.special).toBe(2560);
    expect(applyVitamin(mon(), 'zinc', 2).ok).toBe(false);
    expect(applyVitamin(mon(), 'carbos', 2).mon.friendship).toBe(75);
    expect(applyVitamin(mon(), 'carbos', 1).mon.friendship).toBe(70);
  });
});

describe('applyPpUp', () => {
  const tackle = getMoveDef('tackle', 3);
  const sketch = getMoveDef('sketch', 3);
  const withMove = (id, pp, ppUps = 0) => mon({ moves: [{ id, pp, ppUps }] });

  test('PP Up adds one and raises current PP by the gain', () => {
    const { ok, mon: out } = applyPpUp(withMove(tackle.id, 10), 0, 'pp_up', 3);
    expect(ok).toBe(true);
    expect(out.moves[0]).toEqual({ id: tackle.id, pp: 10 + (maxPp(tackle.pp, 1) - tackle.pp), ppUps: 1 });
  });

  test('PP Max sets 3', () => {
    const out = applyPpUp(withMove(tackle.id, tackle.pp, 1), 0, 'pp_max', 3).mon;
    expect(out.moves[0].ppUps).toBe(3);
    expect(out.moves[0].pp).toBe(tackle.pp + (maxPp(tackle.pp, 3) - maxPp(tackle.pp, 1)));
  });

  test('refused at 3, on Sketch, and PP Max before Gen 3', () => {
    expect(applyPpUp(withMove(tackle.id, 1, 3), 0, 'pp_up', 3).ok).toBe(false);
    expect(applyPpUp(withMove(sketch.id, 1), 0, 'pp_up', 3).ok).toBe(false);
    expect(applyPpUp(withMove(getMoveDef('sketch', 2).id, 1), 0, 'pp_up', 2).ok).toBe(false);
    expect(applyPpUp(withMove(tackle.id, 1), 0, 'pp_max', 2).ok).toBe(false);
    expect(applyPpUp(withMove(tackle.id, 1), 3, 'pp_up', 3).ok).toBe(false);
  });
});
