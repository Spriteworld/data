import fs from 'fs';
import path from 'path';
import { getBattleItemEffect, battleItemIds, battleItemOutcome, battleItemFails } from './battleEffects.js';
import Items from '../index.js';

const mon = (o = {}) => ({ hp: 50, maxHp: 100, status: null, active: true, moves: [{ pp: 5, maxPp: 35 }, { pp: 10, maxPp: 10 }], stages: {}, ...o });

describe('getBattleItemEffect', () => {
  test('Sitrus Berry: 30 HP in Gen 3, a quarter of max HP from Gen 4', () => {
    const target = { hp: 50, maxHp: 203 };
    const heal = gen => battleItemOutcome(getBattleItemEffect('sitrus_berry', gen), target, { generation: gen }).hp;
    expect([3, 4, 9].map(heal)).toEqual([30, 50, 50]);
  });

  test('reads any spelling and is null for items with no battle use', () => {
    expect(getBattleItemEffect('Super Potion', 3)).toEqual(expect.objectContaining({ id: 'super_potion', use: 'medicine', hp: 50 }));
    expect(getBattleItemEffect('PARALYZE_HEAL', 3).id).toBe('parlyz_heal');
    expect(getBattleItemEffect('ELIXER', 2).id).toBe('elixir');
    expect(getBattleItemEffect('repel', 3)).toBeNull();
    expect(getBattleItemEffect('fluffy_tail', 2)).toBeNull();
  });

  test('X Accuracy is a stage in Gen 3 and a flag in Gen 1/2', () => {
    expect(getBattleItemEffect('x_accuracy', 3).stages).toEqual({ accuracy: 1 });
    expect(getBattleItemEffect('x_accuracy', 2).xAccuracy).toBe(true);
    expect(getBattleItemEffect('x_accuracy', 1).xAccuracy).toBe(true);
  });

  test('Gen 2 Burnt Berry thaws and Ice Berry heals a burn (pokecrystal heal_status.asm)', () => {
    expect(getBattleItemEffect('burnt_berry', 2).cure).toEqual(['FREEZE']);
    expect(getBattleItemEffect('ice_berry', 2).cure).toEqual(['BURN']);
  });

  test('Full Heal ends confusion from Gen 2, not in Gen 1', () => {
    expect(getBattleItemEffect('full_heal', 1).cure).not.toContain('CONFUSION');
    expect(getBattleItemEffect('full_heal', 2).cure).toContain('CONFUSION');
    expect(getBattleItemEffect('full_heal', 3).cure).toContain('CONFUSION');
  });

  test('effects are frozen and BaseItem.battleEffect reads them', () => {
    expect(Object.isFrozen(getBattleItemEffect('potion', 3))).toBe(true);
    expect(new Items.Potion().getEffect(3).hp).toBe(20);
    expect(new Items.Bicycle().getEffect(3)).toBeNull();
  });
});

describe('battleItemFails', () => {
  const fx = (id, gen = 3) => getBattleItemEffect(id, gen);

  test('potions need missing HP and a conscious target', () => {
    expect(battleItemFails(fx('potion'), mon())).toBe(false);
    expect(battleItemFails(fx('potion'), mon({ hp: 100 }))).toBe(true);
    expect(battleItemFails(fx('potion'), mon({ hp: 0 }))).toBe(true);
    expect(battleItemOutcome(fx('potion'), mon({ hp: 90 })).hp).toBe(10);
  });

  test('Revive works only on a fainted Pokémon and heals half', () => {
    expect(battleItemFails(fx('revive'), mon())).toBe(true);
    expect(battleItemOutcome(fx('revive'), mon({ hp: 0, maxHp: 81 })).hp).toBe(40);
    expect(battleItemOutcome(fx('max_revive'), mon({ hp: 0, maxHp: 81 })).hp).toBe(81);
  });

  test('status medicine needs the matching status; Toxic counts as poison', () => {
    expect(battleItemFails(fx('antidote'), mon({ status: 'TOXIC' }))).toBe(false);
    expect(battleItemFails(fx('antidote'), mon({ status: 'BURNED' }))).toBe(true);
    expect(battleItemOutcome(fx('full_heal'), mon({ status: 'SLEEP', confused: true })).cure).toEqual(['SLEEP', 'CONFUSION']);
  });

  test('confusion and infatuation cures need the active battler', () => {
    expect(battleItemFails(fx('yellow_flute'), mon({ confused: true }))).toBe(false);
    expect(battleItemFails(fx('yellow_flute'), mon({ confused: true, active: false }))).toBe(true);
    expect(battleItemFails(fx('red_flute'), mon({ infatuated: true }))).toBe(false);
  });

  test('Full Restore at full HP still cures a status', () => {
    expect(battleItemFails(fx('full_restore'), mon({ hp: 100, status: 'PARALYZED' }))).toBe(false);
    expect(battleItemFails(fx('full_restore'), mon({ hp: 100 }))).toBe(true);
  });

  test('Ether restores one chosen move, Elixir every move', () => {
    expect(battleItemOutcome(fx('ether'), mon(), { moveIndex: 0 }).pp).toEqual([0]);
    expect(battleItemFails(fx('ether'), mon(), { moveIndex: 1 })).toBe(true);
    expect(battleItemOutcome(fx('elixir'), mon()).pp).toEqual([0]);
  });

  test('Gen 3 X items are refused at +6; Gen 1/2 X stats are always used', () => {
    expect(battleItemFails(fx('x_attack'), mon({ stages: { attack: 6 } }))).toBe(true);
    expect(battleItemFails(fx('x_attack', 2), mon({ stages: { attack: 6 } }))).toBe(false);
    expect(battleItemFails(fx('x_attack', 1), mon({ stages: { attack: 6 } }))).toBe(false);
  });

  test('Dire Hit and Guard Spec are refused when already active, except in Gen 1', () => {
    expect(battleItemFails(fx('dire_hit'), mon({ focusEnergy: true }))).toBe(true);
    expect(battleItemFails(fx('guard_spec', 2), mon({ mist: true }))).toBe(true);
    expect(battleItemFails(fx('guard_spec', 1), mon({ mist: true }))).toBe(false);
    expect(battleItemFails(fx('x_accuracy', 2), mon({ xAccuracy: true }))).toBe(true);
  });
});

// ─── pokeemerald cross-check ────────────────────────────────────────────────

const DECOMPS = path.resolve(__dirname, '../../../decomps/pokeemerald');
const ITEMS_H = path.join(DECOMPS, 'src/data/items.h');
const EFFECTS_H = path.join(DECOMPS, 'src/data/pokemon/item_effects.h');
const available = fs.existsSync(ITEMS_H) && fs.existsSync(EFFECTS_H);

/** ITEM_PARALYZE_HEAL → data id. */
const dataId = c => ({ PARALYZE_HEAL: 'parlyz_heal' }[c] ?? c.toLowerCase());
const camel = c => c.split('_').map(w => w[0] + w.slice(1).toLowerCase()).join('');

(available ? describe : describe.skip)('Gen 3 table matches pokeemerald', () => {
  if (!available) return; // describe.skip still runs this body: the files are missing
  const items = fs.readFileSync(ITEMS_H, 'utf8');
  const effects = fs.readFileSync(EFFECTS_H, 'utf8');
  const uses = {};
  let current = null;
  for (const line of items.split('\n')) {
    const m = line.match(/^\s{4}\[ITEM_(\w+)\]/);
    if (m) current = m[1];
    const f = line.match(/battleUseFunc = ItemUseInBattle_(\w+)/);
    if (f && current) uses[current] = f[1];
  }
  const KIND = { Medicine: 'medicine', PPRecovery: 'pp', StatIncrease: 'stat', Escape: 'escape' };
  const bagItems = Object.entries(uses).filter(([, f]) => KIND[f]);

  test('every battle-usable item is in the table with the same use kind', () => {
    const ids = battleItemIds(3);
    for (const [c, f] of bagItems) {
      expect([c, getBattleItemEffect(dataId(c), 3)?.use]).toEqual([c, KIND[f]]);
    }
    expect(ids.length).toBe(bagItems.length);
  });

  test('HP, PP and cures match item_effects.h', () => {
    let checked = 0;
    for (const [c] of bagItems) {
      const block = effects.match(new RegExp(`gItemEffect_${camel(c)}\\[\\d+\\] = \\{([^}]*)\\}`))?.[1];
      if (!block) continue;
      checked++;
      const fx = getBattleItemEffect(dataId(c), 3);
      const b6 = block.match(/\[6\] = (\w+)/)?.[1];
      if (/HEAL_HP/.test(block)) {
        const want = b6 === 'ITEM6_HEAL_HP_FULL' ? 'full' : b6 === 'ITEM6_HEAL_HP_HALF' ? 'half' : Number(b6);
        expect([c, fx.hp]).toEqual([c, want]);
        expect([c, !!fx.revive]).toEqual([c, /ITEM4_REVIVE/.test(block)]);
      }
      if (/HEAL_PP/.test(block)) {
        expect([c, fx.pp]).toEqual([c, b6 === 'ITEM6_HEAL_PP_FULL' ? 'full' : Number(b6)]);
        expect([c, fx.ppOne]).toEqual([c, /HEAL_PP_ONE/.test(block)]);
      }
      const STATUS3 = { SLEEP: 'SLEEP', POISON: 'POISON', BURN: 'BURN', FREEZE: 'FREEZE', PARALYSIS: 'PARALYSIS', CONFUSION: 'CONFUSION' };
      const byte3 = block.match(/\[3\] = ([\w |]+)/)?.[1] ?? '';
      const cures = byte3.includes('STATUS_ALL') ? Object.values(STATUS3)
        : Object.keys(STATUS3).filter(k => byte3.includes(`ITEM3_${k}`));
      if (/INFATUATION/.test(block)) cures.push('INFATUATION');
      expect([c, [...(fx.cure ?? [])].sort()]).toEqual([c, cures.sort()]);
    }
    expect(checked).toBeGreaterThan(40);
  });
});
