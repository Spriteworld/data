import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../../moves/moveDefs.js';
import { VOLATILE } from '../../volatile.js';
import { getHeldItem, normalizeItemId, holdEffectOf, heldItemName, heldItemRunsOn, kingsRockAffects } from './heldItems.js';
import applyHeldItem from './applyHeldItem.js';
import { dislikesFlavor } from './attrs/restoreAttrs.js';

/** Context with the holder at index 0 and a foe at index 1. */
function setup({ generation = 3, rng = [], holder = {}, foe = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng });
  const h = ctx.addBattler({ index: 0, ...holder });
  const f = ctx.addBattler({ index: 1, ...foe });
  return { ctx, h, f, run: (hook, extra = {}) => applyHeldItem(hook, { ctx, holder: h, ...extra }) };
}
const keys = ctx => ctx.messages.map(m => m.key);

describe('getHeldItem', () => {
  test('normalizes any spelling of an item', () => {
    expect(normalizeItemId("King's Rock")).toBe('kings_rock');
    expect(normalizeItemId('KINGS_ROCK')).toBe('kings_rock');
    expect(normalizeItemId('BrightPowder')).toBe('bright_powder');
    expect(normalizeItemId('sitrus')).toBe('sitrus_berry');
    expect(normalizeItemId(null)).toBe('');
  });

  test('reads the hold effect and param for the generation', () => {
    expect(getHeldItem('kings_rock', 3)).toMatchObject({ id: 'kings_rock', holdEffect: 'FLINCH', param: 10 });
    expect(getHeldItem('kings_rock', 2)).toMatchObject({ holdEffect: 'FLINCH', param: 30 });
    expect(getHeldItem('BRIGHTPOWDER', 2).holdEffect).toBe('BRIGHTPOWDER');
    expect(getHeldItem('bright_powder', 3).holdEffect).toBe('EVASION_UP');
    expect(holdEffectOf('mysteryberry', 2)).toBe('RESTORE_PP');
  });

  test('Gen 1 uses the Gen 2 table (heldItems battle feature); items with no effect are null', () => {
    expect(getHeldItem('leftovers', 1)).toEqual(getHeldItem('leftovers', 2));
    expect(getHeldItem('rare_candy', 3)).toBeNull();
    expect(getHeldItem('sitrus_berry', 2)).toBeNull();
  });

  test('Gen 4+: type boosters give 20%, and Sitrus Berry a quarter of max HP; Gen 3 is unchanged', () => {
    expect(['charcoal', 'sea_incense'].map(id => getHeldItem(id, 3).param)).toEqual([10, 5]);
    expect(['charcoal', 'sea_incense'].map(id => getHeldItem(id, 4).param)).toEqual([20, 20]);
    expect(getHeldItem('sitrus_berry', 3)).toMatchObject({ param: 30 });
    expect(getHeldItem('sitrus_berry', 9)).toMatchObject({ param: 25, percent: true });
    expect(getHeldItem('oran_berry', 9)).toMatchObject({ param: 10 });
  });

  test('names come from the generation, then Gen 3, then the id', () => {
    expect(heldItemName('kings_rock', 3)).toBe("KING'S ROCK");
    expect(heldItemName('sitrus_berry', 2)).toBe('SITRUS BERRY');
    expect(heldItemName('rare_candy', 3)).toBe('RARE CANDY');
  });

  test('attrs are attached by hold effect', () => {
    expect(heldItemRunsOn('leftovers', 'leftovers', 3)).toBe(true);
    expect(heldItemRunsOn('lum_berry', 'moveEnd', 3)).toBe(true);
    expect(heldItemRunsOn('charcoal', 'endTurn', 3)).toBe(false);
    expect(getHeldItem('charcoal', 3).attrs).toEqual([]);
  });

  test("King's Rock moves: Gen 3 flag, Gen 2 effect scripts", () => {
    expect(kingsRockAffects(getMoveDef('tackle', 3), 3)).toBe(true);
    expect(kingsRockAffects(getMoveDef('thunderbolt', 3), 3)).toBe(false);
    expect(kingsRockAffects(getMoveDef('tackle', 2), 2)).toBe(true);
    expect(kingsRockAffects(getMoveDef('thunderbolt', 2), 2)).toBe(false);
  });
});

describe('restore items', () => {
  test('Gen 3 Sitrus Berry: at half HP, heals 30 and is used up', () => {
    const s = setup({ holder: { item: 'sitrus_berry', hp: 50 } });
    expect(s.run('endTurn', { moveTurn: false })).toBe(true);
    expect(s.h.hp).toBe(80);
    expect(s.h.item).toBeNull();
    expect(s.h.usedItem).toBe('sitrus_berry');
    expect(keys(s.ctx)).toEqual(['itemRestoredHealth']);
  });

  test('Gen 4+ Sitrus Berry heals a quarter of max HP, rounded down', () => {
    const s = setup({ generation: 4, holder: { item: 'sitrus_berry', hp: 50, maxHp: 203 } });
    expect(s.run('endTurn', { moveTurn: false })).toBe(true);
    expect(s.h.hp).toBe(100);
  });

  test('Gen 3 HP berries wait for the end-of-turn pass, not the move-turn pass', () => {
    const s = setup({ holder: { item: 'sitrus_berry', hp: 50 } });
    expect(s.run('endTurn', { moveTurn: true })).toBe(false);
    expect(s.run('endTurn', { moveTurn: false })).toBe(true);
  });

  test('Gen 3 HP berries need HP at or below half', () => {
    expect(setup({ holder: { item: 'oran_berry', hp: 51 } }).run('endTurn')).toBe(false);
  });

  test('Gen 2 Berry needs HP strictly below half', () => {
    expect(setup({ generation: 2, holder: { item: 'berry', hp: 50 } }).run('endTurn')).toBe(false);
    const s = setup({ generation: 2, holder: { item: 'berry', hp: 49 } });
    expect(s.run('endTurn')).toBe(true);
    expect(s.h.hp).toBe(59);
    expect(keys(s.ctx)).toEqual(['recoveredUsingItem']);
  });

  test('Leftovers heal 1/16 and stay', () => {
    const s = setup({ holder: { item: 'leftovers', hp: 10, maxHp: 160 } });
    expect(s.run('leftovers')).toBe(true);
    expect(s.h.hp).toBe(20);
    expect(s.h.item).toBe('leftovers');
    expect(s.run('endTurn')).toBe(false);
    expect(setup({ holder: { item: 'leftovers' } }).run('leftovers')).toBe(false);
  });

  test('Leppa Berry gives the first empty move 10 PP', () => {
    const s = setup({ holder: { item: 'leppa_berry', moveSlots: [{ id: 33, pp: 5, maxPp: 35 }, { id: 45, pp: 0, maxPp: 40 }] } });
    expect(s.run('ppRestore')).toBe(true);
    expect(s.h.moveSlots[1].pp).toBe(10);
    expect(s.ctx.messages[0]).toEqual({ key: 'itemRestoredPp', params: expect.objectContaining({ move: 45 }) });
  });

  test('Mysteryberry restores 5 PP, capped at the move maximum', () => {
    const s = setup({ generation: 2, holder: { item: 'mysteryberry', moveSlots: [{ id: 33, pp: 0, maxPp: 3 }] } });
    s.run('ppRestore');
    expect(s.h.moveSlots[0].pp).toBe(3);
    expect(keys(s.ctx)).toEqual(['recoveredPpUsing']);
  });

  test('Figy Berry heals 1/8 and confuses a nature that dislikes spicy food', () => {
    const s = setup({ holder: { item: 'figy_berry', hp: 40, maxHp: 80, nature: 'BOLD' } });
    s.run('endTurn');
    expect(s.h.hp).toBe(50);
    expect(s.h.hasTag(VOLATILE.CONFUSED)).toBe(true);
    expect(keys(s.ctx)).toEqual(['itemRestoredHealth', 'itemTooFlavored']);
    const calm = setup({ holder: { item: 'figy_berry', hp: 40, maxHp: 80, nature: 'HARDY' } });
    calm.run('endTurn');
    expect(calm.h.hasTag(VOLATILE.CONFUSED)).toBe(false);
  });

  test('dislikesFlavor follows the lowered stat', () => {
    expect(dislikesFlavor('BOLD', 'SPICY')).toBe(true);
    expect(dislikesFlavor('ADAMANT', 'DRY')).toBe(true);
    expect(dislikesFlavor('ADAMANT', 'SPICY')).toBe(false);
    expect(dislikesFlavor('SERIOUS', 'SPICY')).toBe(false);
    expect(dislikesFlavor(null, 'SPICY')).toBe(false);
  });

  test('Liechi Berry: +1 Attack at 1/4 HP', () => {
    expect(setup({ holder: { item: 'liechi_berry', hp: 26 } }).run('endTurn')).toBe(false);
    const s = setup({ holder: { item: 'liechi_berry', hp: 25 } });
    expect(s.run('endTurn')).toBe(true);
    expect(s.h.stages.attack).toBe(1);
    expect(keys(s.ctx)).toEqual(['itemStatRose']);
    expect(setup({ holder: { item: 'liechi_berry', hp: 25, stages: { attack: 6 } } }).run('endTurn')).toBe(false);
  });

  test('Gluttony: a quarter-HP pinch Berry is eaten at half HP', () => {
    expect(setup({ holder: { item: 'liechi_berry', hp: 50 } }).run('endTurn')).toBe(false);
    const s = setup({ holder: { item: 'liechi_berry', hp: 50, ability: 'GLUTTONY' } });
    expect(s.run('endTurn')).toBe(true);
    expect(s.h.stages.attack).toBe(1);
    expect(setup({ holder: { item: 'liechi_berry', hp: 51, ability: 'GLUTTONY' } }).run('endTurn')).toBe(false);
  });

  test('Lansat Berry: Focus Energy', () => {
    const s = setup({ holder: { item: 'lansat_berry', hp: 10 } });
    s.run('endTurn');
    expect(s.h.hasTag(VOLATILE.FOCUS_ENERGY)).toBe(true);
  });

  test('Starf Berry: +2 to a random stat that can rise, rerolling maxed ones', () => {
    const s = setup({ rng: [0, 2], holder: { item: 'starf_berry', hp: 10, stages: { attack: 6 } } });
    s.run('endTurn');
    expect(s.h.stages.speed).toBe(2);
    expect(keys(s.ctx)).toEqual(['itemStatSharplyRose']);
  });
});

describe('cure items', () => {
  test('Cheri Berry cures paralysis after a move', () => {
    const s = setup({ holder: { item: 'cheri_berry', status: 'PARALYZED' } });
    expect(s.run('moveEnd')).toBe(true);
    expect(s.h.status).toBeNull();
    expect(keys(s.ctx)).toEqual(['itemCuredParalysis']);
    expect(setup({ holder: { item: 'cheri_berry', status: 'BURNED' } }).run('moveEnd')).toBe(false);
  });

  test('Pecha Berry cures Toxic too; Chesto ends Nightmare', () => {
    const tox = setup({ holder: { item: 'pecha_berry', status: 'TOXIC' } });
    expect(tox.run('endTurn', { moveTurn: true })).toBe(true);
    const slp = setup({ holder: { item: 'chesto_berry', status: 'SLEEP', tags: { NIGHTMARE: {} } } });
    slp.run('moveEnd');
    expect(slp.h.hasTag(VOLATILE.NIGHTMARE)).toBe(false);
  });

  test('Gen 2 status berries use the Gen 2 text', () => {
    const s = setup({ generation: 2, holder: { item: 'przcureberry', status: 'PARALYZED' } });
    s.run('moveEnd');
    expect(keys(s.ctx)).toEqual(['recoveredUsingItem']);
  });

  test('Persim / Bitter Berry snap the holder out of confusion', () => {
    const s = setup({ holder: { item: 'persim_berry', tags: { CONFUSED: { turns: 3 } } } });
    s.run('moveEnd');
    expect(s.h.hasTag(VOLATILE.CONFUSED)).toBe(false);
    expect(keys(s.ctx)).toEqual(['itemSnappedOut']);
    const g2 = setup({ generation: 2, holder: { item: 'bitter_berry', tags: { CONFUSED: {} } } });
    g2.run('moveEnd');
    expect(keys(g2.ctx)).toEqual(['itemHealedConfusion']);
  });

  test('Mental Herb cures infatuation', () => {
    const s = setup({ holder: { item: 'mental_herb', tags: { INFATUATED: {} } } });
    s.run('moveEnd');
    expect(s.ctx.messages[0]).toEqual({ key: 'itemCuredProblem', params: expect.objectContaining({ status: 'love' }) });
  });

  test('Lum Berry: one problem names it, two normalize the status', () => {
    const one = setup({ holder: { item: 'lum_berry', status: 'BURNED' } });
    one.run('moveEnd');
    expect(one.ctx.messages[0]).toEqual({ key: 'itemCuredProblem', params: expect.objectContaining({ status: 'burn' }) });
    const two = setup({ holder: { item: 'lum_berry', status: 'POISONED', tags: { CONFUSED: {} } } });
    two.run('moveEnd');
    expect(keys(two.ctx)).toEqual(['itemNormalizedStatus']);
    expect(two.h.status).toBeNull();
    expect(two.h.hasTag(VOLATILE.CONFUSED)).toBe(false);
  });

  test('MiracleBerry: confusion alone gets the confusion text', () => {
    const s = setup({ generation: 2, holder: { item: 'miracleberry', tags: { CONFUSED: {} } } });
    s.run('moveEnd');
    expect(keys(s.ctx)).toEqual(['itemHealedConfusion']);
  });

  test('White Herb resets lowered stats only', () => {
    const s = setup({ holder: { item: 'white_herb', stages: { attack: -2, defense: 1 } } });
    expect(s.run('switchIn')).toBe(true);
    expect(s.h.stages).toMatchObject({ attack: 0, defense: 1 });
    expect(s.h.item).toBeNull();
    expect(keys(s.ctx)).toEqual(['itemRestoredStatus']);
  });

  test('items do nothing for a fainted holder', () => {
    expect(setup({ holder: { item: 'lum_berry', status: 'BURNED', hp: 0 } }).run('moveEnd')).toBe(false);
  });
});

describe('battle items', () => {
  const tackle = getMoveDef('tackle', 3);

  test("King's Rock: 10% flinch on flagged moves (label kingsRock)", () => {
    const s = setup({ rng: [9], holder: { item: 'kings_rock' } });
    expect(s.run('afterDamage', { target: s.f, move: tackle, damage: 10 })).toBe(true);
    expect(s.f.hasTag(VOLATILE.FLINCHED)).toBe(true);
    expect(s.ctx.rng.calls).toEqual([['int', 100, 9]]);
    expect(setup({ rng: [10], holder: { item: 'kings_rock' } }).run('afterDamage', { target: setup().f, move: tackle, damage: 10 })).toBe(false);
  });

  test("King's Rock: not through a Substitute, not on a fainted target, not on unflagged moves", () => {
    const s = setup({ holder: { item: 'kings_rock' } });
    expect(s.run('afterDamage', { target: s.f, move: tackle, damage: 10, behindSubstitute: true })).toBe(false);
    expect(s.run('afterDamage', { target: s.f, move: getMoveDef('thunderbolt', 3), damage: 10 })).toBe(false);
    s.f.hp = 0;
    expect(s.run('afterDamage', { target: s.f, move: tackle, damage: 10 })).toBe(false);
    expect(s.ctx.rng.calls).toEqual([]);
  });

  test("Gen 2 King's Rock rolls 30/256", () => {
    const s = setup({ generation: 2, rng: [29], holder: { item: 'kings_rock' } });
    expect(s.run('afterDamage', { target: s.f, move: getMoveDef('tackle', 2), damage: 10 })).toBe(true);
    expect(s.ctx.rng.calls).toEqual([['int', 256, 29]]);
  });

  test('Shell Bell heals 1/8 of the damage dealt', () => {
    const s = setup({ holder: { item: 'shell_bell', hp: 50 } });
    s.run('afterDamage', { target: s.f, move: tackle, damage: 40 });
    expect(s.h.hp).toBe(55);
    expect(setup({ holder: { item: 'shell_bell' } }).run('afterDamage', { target: setup().f, move: tackle, damage: 40 })).toBe(false);
  });

  test('Focus Band rolls only for a lethal hit and reports the hang-on text', () => {
    const safe = setup({ holder: { item: 'focus_band', hp: 50 } });
    expect(safe.run('preventFaint', { damage: 49 })).toBe(false);
    expect(safe.ctx.rng.calls).toEqual([]);
    const p = { damage: 50 };
    const s = setup({ rng: [9], holder: { item: 'focus_band', hp: 50 } });
    expect(applyHeldItem('preventFaint', Object.assign(p, { ctx: s.ctx, holder: s.h }))).toBe(true);
    expect(p.hungOn).toEqual({ key: 'hungOnUsing', params: { pokemon: s.h, item: 'focus_band' } });
    expect(s.h.item).toBe('focus_band');
  });

  test('Gen 2 Focus Band: 30/256 and the Gen 2 text', () => {
    const p = { damage: 99 };
    const s = setup({ generation: 2, rng: [29], holder: { item: 'focus_band', hp: 50 } });
    applyHeldItem('preventFaint', Object.assign(p, { ctx: s.ctx, holder: s.h }));
    expect(p.hungOn.key).toBe('hungOnWith');
  });

  test('Choice Band locks the first move (not Struggle)', () => {
    const s = setup({ holder: { item: 'choice_band' } });
    expect(s.run('afterMove', { move: getMoveDef('struggle', 3) })).toBe(false);
    expect(s.run('afterMove', { move: tackle })).toBe(true);
    expect(s.h.getTag(VOLATILE.CHOICE_LOCKED)).toEqual({ moveId: 33 });
    expect(s.run('afterMove', { move: getMoveDef('growl', 3) })).toBe(false);
  });

  test('Amulet Coin doubles the prize for the player side only', () => {
    const s = setup({ holder: { item: 'amulet_coin' } });
    s.run('switchIn');
    expect(s.ctx.prizeDoubled).toBe(true);
    const foe = setup();
    applyHeldItem('switchIn', { ctx: foe.ctx, holder: foe.ctx.addBattler({ index: 3, item: 'amulet_coin' }) });
    expect(foe.ctx.prizeDoubled).toBe(false);
  });

  test('Berserk Gene: +2 Attack and confusion, used up', () => {
    const s = setup({ generation: 2, holder: { item: 'berserk_gene' } });
    s.run('switchIn');
    expect(s.h.stages.attack).toBe(2);
    expect(s.h.hasTag(VOLATILE.CONFUSED)).toBe(true);
    expect(s.h.item).toBeNull();
    expect(keys(s.ctx)[0]).toBe('itemActivated');
  });
});
