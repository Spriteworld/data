import FakeBattleContext from './FakeBattleContext.js';
import { battlerIndexOf, compareFieldIndex, positionOf, sideOfIndex, slotOfIndex } from '../../battleEnums.js';

describe('FakeBattleContext', () => {
  test('damage and heal clamp', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ hp: 30 });
    expect(ctx.damage(b, 50)).toBe(30);
    expect(b.fainted).toBe(true);
    expect(ctx.heal(b, 500)).toBe(100);
  });
  test('trySetStatus honours existing status and type immunity', () => {
    const ctx = new FakeBattleContext({ generation: 3 });
    const fire = ctx.addBattler({ types: ['FIRE'] });
    const normal = ctx.addBattler({ index: 1 });
    expect(ctx.trySetStatus(fire, 'BURNED')).toBe(false);
    expect(ctx.trySetStatus(normal, 'BURNED')).toBe(true);
    expect(ctx.trySetStatus(normal, 'PARALYZED')).toBe(false);
  });
  test('gen 1 same-type secondary immunity', () => {
    const ctx = new FakeBattleContext({ generation: 1 });
    const b = ctx.addBattler({ types: ['NORMAL'] });
    expect(ctx.trySetStatus(b, 'PARALYZED', { fromSecondary: true, moveType: 'NORMAL' })).toBe(false);
    expect(ctx.trySetStatus(b, 'PARALYZED')).toBe(true);
  });
  test('changeStatStages clamps and Mist blocks foe drops', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ stages: { attack: 5 } });
    expect(ctx.changeStatStages(b, { attack: 2 })).toEqual({ attack: 1 });
    ctx.addSideCondition('player', 'MIST');
    expect(ctx.changeStatStages(b, { defense: -1 })).toEqual({ defense: 0 });
    expect(ctx.changeStatStages(b, { defense: -1 }, { self: true })).toEqual({ defense: -1 });
  });
  test('tags, views and rng', () => {
    const ctx = new FakeBattleContext({ rng: [7] });
    const p = ctx.addBattler({ index: 0 });
    const e = ctx.addBattler({ index: 1 });
    expect(ctx.addTag(p, 'CONFUSED', { turns: 3 })).toBe(true);
    expect(p.hasTag('CONFUSED')).toBe(true);
    expect(ctx.addTag(p, 'CONFUSED')).toBe(false);
    expect(ctx.opponents(p)).toEqual([e]);
    expect(ctx.rng.int(10)).toBe(7);
  });
});

describe('FakeBattleContext.constructor', () => {
  test('defaults to Gen 3, an empty FakeRng and no weather', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.generation).toBe(3);
    expect(ctx.rng.int(10)).toBe(0);
    expect(ctx.weather).toBeNull();
  });

  test('uses a custom rng object as is', () => {
    const rng = { int: jest.fn(() => 4) };
    const ctx = new FakeBattleContext({ rng, weather: 'RAIN' });
    expect(ctx.rng).toBe(rng);
    expect(ctx.weather).toBe('RAIN');
  });
});

describe('FakeBattleContext views', () => {
  test('battler() looks up by index', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ index: 2 });
    expect(ctx.battler(2)).toBe(b);
    expect(ctx.battler(5)).toBeUndefined();
  });

  test('allies() excludes self, the other side and fainted battlers', () => {
    const ctx = new FakeBattleContext();
    const p0 = ctx.addBattler({ index: 0 });
    const p2 = ctx.addBattler({ index: 2 });
    ctx.addBattler({ index: 4, hp: 0 });
    ctx.addBattler({ index: 1 });
    expect(ctx.allies(p0)).toEqual([p2]);
  });

  test('opponents() excludes fainted foes', () => {
    const ctx = new FakeBattleContext();
    const p = ctx.addBattler({ index: 0 });
    ctx.addBattler({ index: 1, hp: 0 });
    const e3 = ctx.addBattler({ index: 3 });
    expect(ctx.opponents(p)).toEqual([e3]);
  });

  test('addBattler fills neutral defaults and merges stats', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ stats: { speed: 50 }, tags: { FOCUS: {} } });
    expect(b).toMatchObject({ index: 0, side: 'player', level: 50, maxHp: 100, hp: 100, status: null });
    expect(b.stats.speed).toBe(50);
    expect(b.stats.attack).toBe(100);
    expect(b.getTag('FOCUS')).toEqual({});
    expect(b.stages.evasion).toBe(0);
  });
});

describe('FakeBattleContext.trySetStatus', () => {
  test('fails on a fainted target', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ hp: 0 });
    expect(ctx.trySetStatus(b, 'BURNED')).toBe(false);
  });

  test('Safeguard blocks a foe source but not an own-side source', () => {
    const ctx = new FakeBattleContext();
    const p = ctx.addBattler({ index: 0 });
    const ally = ctx.addBattler({ index: 2 });
    const foe = ctx.addBattler({ index: 1 });
    ctx.addSideCondition('player', 'SAFEGUARD');
    expect(ctx.trySetStatus(p, 'POISONED', { source: foe })).toBe(false);
    expect(ctx.trySetStatus(p, 'POISONED')).toBe(true);
    expect(ctx.trySetStatus(ally, 'ASLEEP', { source: ally })).toBe(true);
  });

  test('stores opts.turns as statusTurns and logs the change', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler();
    expect(ctx.trySetStatus(b, 'ASLEEP', { turns: 3 })).toBe(true);
    expect(b.statusTurns).toBe(3);
    expect(ctx.log).toContainEqual(['status', 0, 'ASLEEP']);
  });

  test('maps FROZEN onto the Ice immunity', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.trySetStatus(ctx.addBattler({ types: ['ICE'] }), 'FROZEN')).toBe(false);
    expect(ctx.trySetStatus(ctx.addBattler({ types: ['ICE'] }), 'FRZ')).toBe(false);
  });

  test('Steel blocks poison and toxic from Gen 2 but not in Gen 1', () => {
    const gen1 = new FakeBattleContext({ generation: 1 });
    const gen2 = new FakeBattleContext({ generation: 2 });
    expect(gen1.trySetStatus(gen1.addBattler({ types: ['STEEL'] }), 'TOXIC')).toBe(true);
    expect(gen2.trySetStatus(gen2.addBattler({ types: ['STEEL'] }), 'BADLY_POISONED')).toBe(false);
    expect(gen2.trySetStatus(gen2.addBattler({ types: ['STEEL'] }), 'POISONED')).toBe(false);
    expect(gen2.trySetStatus(gen2.addBattler({ types: ['POISON'] }), 'PSN')).toBe(false);
  });

  test('Electric types resist paralysis only from Gen 6', () => {
    const gen5 = new FakeBattleContext({ generation: 5 });
    const gen6 = new FakeBattleContext({ generation: { gen: 6 } });
    expect(gen5.trySetStatus(gen5.addBattler({ types: ['ELECTRIC'] }), 'PAR')).toBe(true);
    expect(gen6.trySetStatus(gen6.addBattler({ types: ['ELECTRIC'] }), 'PARALYZED')).toBe(false);
  });

  test('sleep aliases have no type immunity; unknown statuses keep their own name', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.trySetStatus(ctx.addBattler({ types: ['FIRE'] }), 'ASLEEP')).toBe(true);
    expect(ctx.trySetStatus(ctx.addBattler({ types: ['FIRE'] }), 'BRUN')).toBe(true);
  });

  test('ignoreImmunity skips type immunity', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.trySetStatus(ctx.addBattler({ types: ['FIRE'] }), 'BURNED', { ignoreImmunity: true })).toBe(true);
  });
});

describe('FakeBattleContext.cureStatus', () => {
  test('clears a status and returns false when there is none', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ status: 'BURNED' });
    expect(ctx.cureStatus(b)).toBe(true);
    expect(b.status).toBeNull();
    expect(ctx.cureStatus(b)).toBe(false);
    expect(ctx.log).toEqual([['cureStatus', 0]]);
  });
});

describe('FakeBattleContext.damage / heal', () => {
  test('floors the amount, never goes negative and logs the cause', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ hp: 50 });
    expect(ctx.damage(b, 10.9, { cause: 'POISON' })).toBe(10);
    expect(ctx.damage(b, -5)).toBe(0);
    expect(ctx.heal(b, 4.5, { cause: 'LEFTOVERS' })).toBe(4);
    expect(ctx.log).toEqual([
      ['damage', 0, 10, 'POISON'],
      ['damage', 0, 0, null],
      ['heal', 0, 4, 'LEFTOVERS'],
    ]);
  });
});

describe('FakeBattleContext.removeTag', () => {
  test('removes an existing tag and returns false otherwise', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ tags: { CONFUSED: { turns: 2 } } });
    expect(ctx.removeTag(b, 'CONFUSED')).toBe(true);
    expect(b.hasTag('CONFUSED')).toBe(false);
    expect(ctx.removeTag(b, 'CONFUSED')).toBe(false);
  });
});

describe('FakeBattleContext.changeStatStages', () => {
  test('treats a missing stage key as 0', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler();
    expect(ctx.changeStatStages(b, { critical: 2 })).toEqual({ critical: 2 });
    expect(b.stages.critical).toBe(2);
  });
});

describe('FakeBattleContext.setWeather', () => {
  test('sets weather and turns, and refuses the current weather', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.setWeather('SUN', { turns: 5 })).toBe(true);
    expect(ctx.weatherTurns).toBe(5);
    expect(ctx.setWeather('SUN')).toBe(false);
    expect(ctx.setWeather('RAIN')).toBe(true);
    expect(ctx.weatherTurns).toBeNull();
    expect(ctx.log).toEqual([['weather', 'SUN'], ['weather', 'RAIN']]);
  });
});

describe('FakeBattleContext side and field conditions', () => {
  test('addSideCondition refuses a duplicate', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.addSideCondition('enemy', 'REFLECT', { turns: 5 })).toBe(true);
    expect(ctx.addSideCondition('enemy', 'REFLECT')).toBe(false);
    expect(ctx.sideConditions.enemy.REFLECT).toEqual({ turns: 5 });
  });

  test('addFieldCondition refuses a duplicate', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.addFieldCondition('TRICK_ROOM', { turns: 5 })).toBe(true);
    expect(ctx.addFieldCondition('TRICK_ROOM')).toBe(false);
    expect(ctx.fieldConditions).toEqual({ TRICK_ROOM: { turns: 5 } });
    expect(ctx.log).toEqual([['field', 'TRICK_ROOM']]);
  });
});

describe('FakeBattleContext.forceSwitch / queueMove / message', () => {
  test('forceSwitch brings in a replacement while any are left', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ replacements: 1 });
    expect(ctx.forceSwitch(b)).toEqual(expect.objectContaining({ species: 'REPLACEMENT' }));
    expect(ctx.forceSwitch(b)).toBe(null);
    expect(ctx.log).toEqual([['forceSwitch', 0]]);
  });

  test('endBattle / batonPass / partyMembers / rollCrit / damageRoll', () => {
    const ctx = new FakeBattleContext({ crit: true, damageRoll: 230 });
    const a = ctx.addBattler();
    const b = ctx.addBattler({ party: ['x'] });
    ctx.endBattle(b);
    ctx.batonPass(a);
    expect(ctx.endedBy).toBe('enemy');
    expect(ctx.partyMembers(a)).toEqual([a]);
    expect(ctx.partyMembers(b)).toEqual(['x']);
    expect(ctx.rollCrit(a, b)).toBe(true);
    expect(ctx.damageRoll()).toBe(230);
    expect(ctx.log).toEqual([['endBattle', 1], ['batonPass', 0], ['rollCrit', 0, 1]]);
  });

  test('queueMove records the target, defaulting to null', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ index: 1 });
    ctx.queueMove(b, 'OUTRAGE');
    ctx.queueMove(b, 'TACKLE', { target: 0 });
    expect(ctx.queuedMoves).toEqual([
      { user: 1, moveId: 'OUTRAGE', target: null },
      { user: 1, moveId: 'TACKLE', target: 0 },
    ]);
    expect(ctx.log).toContainEqual(['queueMove', 1, 'OUTRAGE']);
  });

  test('message stores the key and params', () => {
    const ctx = new FakeBattleContext();
    ctx.message('statRose', { stat: 'attack' });
    ctx.message('failed');
    expect(ctx.messages).toEqual([{ key: 'statRose', params: { stat: 'attack' } }, { key: 'failed', params: {} }]);
  });
});

describe('FakeBattleContext.updateTag / resetStatStages', () => {
  test('updateTag replaces or removes state without logging', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler();
    ctx.updateTag(b, 'PROTECT_STREAK', { count: 1 });
    expect(b.getTag('PROTECT_STREAK')).toEqual({ count: 1 });
    ctx.updateTag(b, 'PROTECT_STREAK', null);
    expect(b.hasTag('PROTECT_STREAK')).toBe(false);
    expect(ctx.log).toEqual([]);
  });

  test('resetStatStages zeroes every stage', () => {
    const ctx = new FakeBattleContext();
    const b = ctx.addBattler({ stages: { attack: 3, evasion: -2 } });
    ctx.resetStatStages(b);
    expect(Object.values(b.stages).every(v => v === 0)).toBe(true);
    expect(ctx.log).toContainEqual(['resetStages', b.index]);
  });

  test('positions come from the index: side and slot', () => {
    const ctx = new FakeBattleContext();
    const [p0, e0, p1, e1] = [0, 1, 2, 3].map(() => ctx.addBattler());
    expect([p0, e0, p1, e1].map(b => [b.index, b.side, b.slot])).toEqual([
      [0, 'player', 0], [1, 'enemy', 0], [2, 'player', 1], [3, 'enemy', 1],
    ]);
  });
  test('places by side and slot for any layout (a 1v5 horde)', () => {
    const ctx = new FakeBattleContext();
    const player = ctx.addBattler({ side: 'player', slot: 0 });
    const foes = [4, 2, 0, 3, 1].map(slot => ctx.addBattler({ side: 'enemy', slot }));
    expect(foes.map(b => b.index)).toEqual([9, 5, 1, 7, 3]);
    expect(ctx.battler(9).slot).toBe(4);
    // allies / opponents are in field order, not the order they were added
    expect(ctx.opponents(player).map(b => b.index)).toEqual([1, 3, 5, 7, 9]);
    expect(ctx.allies(foes[0]).map(b => b.slot)).toEqual([0, 1, 2, 3]);
  });
  test('a spec\'s side or slot never contradicts its index; indexes are unique', () => {
    const ctx = new FakeBattleContext();
    expect(ctx.addBattler({ side: 1 }).index).toBe(1);
    expect(ctx.addBattler({ side: 'player', slot: 3 })).toMatchObject({ index: 6, side: 'player', slot: 3 });
    expect(() => ctx.addBattler({ index: 6 })).toThrow('taken');
  });
});

describe('field position helpers', () => {
  test('index = slot * 2 + side, and back', () => {
    for (let i = 0; i < 12; i++) {
      expect(battlerIndexOf(sideOfIndex(i), slotOfIndex(i))).toBe(i);
      expect(positionOf(i)).toEqual({ side: i % 2, slot: Math.floor(i / 2) });
    }
  });
  test('field order is ascending index', () => {
    expect([7, 0, 9, 2, 1].sort(compareFieldIndex)).toEqual([0, 1, 2, 7, 9]);
  });
});
