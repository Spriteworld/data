/**
 * Gen 4 and Gen 5 abilities (gen4Abilities.js, gen5Abilities.js) and the Gen 4 / Gen 5 versions of
 * Gen 3 abilities (attrs with `since` / `until`, picked by the abilityGen battle feature).
 */
import { withFeatures } from '../mechanics/features.js';
import FakeBattleContext from '../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moves/moveDefs.js';
import applyAbAttrs from './applyAbAttrs.js';
import {
  getAbility, abilityRunsOn, GEN3_ABILITY_KEYS, GEN4_ABILITY_KEYS, GEN5_ABILITY_KEYS, LATER_ABILITY_KEYS, ABILITY_KEYS,
} from './abilityDefs.js';
import { abilityBlocks } from './abilityBlocks.js';
import { untraceable } from './attrs/switchInAttrs.js';
import { forewarnPower } from './attrs/fieldAttrs.js';
import { isBerry } from './attrs/endTurnAttrs.js';
import { battlerWeight } from '../moves/attrs/powerAttrs.js';

const move = name => getMoveDef(name, 5);
const keys = ctx => ctx.messages.map(m => m.key);

/** Player 0 (holder) vs enemy 1, with `opts.generation` (default 5). */
function setup(holderSpec = {}, foeSpec = {}, opts = {}) {
  const ctx = new FakeBattleContext({ generation: 5, ...opts });
  const holder = ctx.addBattler({ index: 0, ...holderSpec });
  const foe = ctx.addBattler({ index: 1, ...foeSpec });
  return { ctx, holder, foe };
}

/** A hit from `foe` on `holder` as the engine reports it at move end. */
const hit = (ctx, holder, user, name, extra = {}) => {
  const m = move(name);
  return applyAbAttrs('afterHit', { ctx, holder, user, move: m, moveType: m.type, damage: 10, ...extra });
};

// ─── Registry ───────────────────────────────────────────────────────────────

describe('Gen 4 / Gen 5 registry', () => {
  test('47 Gen 4 and 41 Gen 5 abilities, each with attrs and its generation', () => {
    expect(GEN4_ABILITY_KEYS).toHaveLength(47);
    expect(GEN5_ABILITY_KEYS).toHaveLength(41);
    expect(ABILITY_KEYS).toHaveLength(76 + 47 + 41 + LATER_ABILITY_KEYS.length);
    for (const [list, gen] of [[GEN3_ABILITY_KEYS, 3], [GEN4_ABILITY_KEYS, 4], [GEN5_ABILITY_KEYS, 5]]) {
      for (const key of list) {
        const def = getAbility(key, 5);
        expect(def.gen).toBe(gen);
        expect(def.attrs.length).toBeGreaterThan(0);
      }
    }
  });

  test('later abilities exist in a Gen 3 battle too (the species data decides who has one)', () => {
    expect(getAbility('Mold Breaker', 3).name).toBe('Mold Breaker');
    expect(getAbility('MOXIE', 2)).toBeNull();
  });
});

// ─── Gen 3 abilities that changed ───────────────────────────────────────────

describe('Gen 3 abilities across abilityGen', () => {
  test('Static: 1 in 3 in Gen 3, 30 in 100 from Gen 4', () => {
    let s = setup({ ability: 'STATIC' }, {}, { generation: 3, rng: [0] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.status).toBe('PARALYZED');
    expect(s.ctx.rng.calls[0]).toEqual(['int', 3, 0]);

    s = setup({ ability: 'STATIC' }, {}, { generation: 4, rng: [29] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.status).toBe('PARALYZED');
    s = setup({ ability: 'STATIC' }, {}, { generation: 4, rng: [30] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.status).toBeNull();
  });

  test('Effect Spore from Gen 4: 30 in 100, then sleep / poison / paralysis', () => {
    const s = setup({ ability: 'EFFECT_SPORE' }, {}, { generation: 4, rng: [10, 2] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.status).toBe('PARALYZED');
  });

  test('Cute Charm from Gen 4: 30 in 100', () => {
    const s = setup({ ability: 'CUTE_CHARM', gender: 'FEMALE' }, {}, { generation: 4, rng: [29] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.hasTag('INFATUATED')).toBe(true);
  });

  test('Rough Skin: maxHP/16 in Gen 3, maxHP/8 from Gen 4; Iron Barbs maxHP/8', () => {
    for (const [ability, gen, left] of [['ROUGH_SKIN', 3, 150], ['ROUGH_SKIN', 4, 140], ['IRON_BARBS', 5, 140]]) {
      const s = setup({ ability }, { maxHp: 160 }, { generation: gen });
      hit(s.ctx, s.holder, s.foe, 'SCRATCH');
      expect(s.foe.hp).toBe(left);
      expect(keys(s.ctx)).toEqual(['roughSkinHurt']);
    }
  });

  test('Volt Absorb takes Thunder Wave from Gen 4; Water Absorb takes status moves from Gen 5', () => {
    const tw = move('THUNDER_WAVE');
    const soak = { id: 9999, type: 'WATER', power: null, category: 'STATUS', flags: [] };
    const absorb = (ability, m, generation) => {
      const s = setup({ ability, hp: 50 }, {}, { generation });
      return applyAbAttrs('absorb', { ctx: s.ctx, holder: s.holder, user: s.foe, move: m, moveType: m.type });
    };
    expect(absorb('VOLT_ABSORB', tw, 3)).toBe(false);
    expect(absorb('VOLT_ABSORB', tw, 4)).toBe(true);
    expect(absorb('WATER_ABSORB', soak, 4)).toBe(false);
    expect(absorb('WATER_ABSORB', soak, 5)).toBe(true);
    expect(abilityBlocks('VOLT_ABSORB', { moveType: 'ELECTRIC', damaging: false }, 3)).toBe(false);
    expect(abilityBlocks('VOLT_ABSORB', { moveType: 'ELECTRIC', damaging: false }, 4)).toBe(true);
  });

  test('Flash Fire works while frozen from Gen 5', () => {
    const ember = move('EMBER');
    for (const [gen, expected] of [[4, false], [5, true]]) {
      const s = setup({ ability: 'FLASH_FIRE', status: 'FROZEN' }, {}, { generation: gen });
      expect(applyAbAttrs('absorb', { ctx: s.ctx, holder: s.holder, user: s.foe, move: ember, moveType: 'FIRE' })).toBe(expected);
      expect(abilityBlocks('FLASH_FIRE', { moveType: 'FIRE', holderStatus: 'FROZEN' }, gen)).toBe(expected);
    }
  });

  test('Synchronize passes Toxic on as Toxic from Gen 5', () => {
    for (const [gen, expected] of [[4, 'POISONED'], [5, 'TOXIC']]) {
      const s = setup({ ability: 'SYNCHRONIZE' }, {}, { generation: gen });
      applyAbAttrs('afterStatus', { ctx: s.ctx, holder: s.holder, status: 'TOXIC', source: s.foe });
      expect(s.foe.status).toBe(expected);
    }
  });

  test('Shed Skin: 1 in 3 up to Gen 4, 30 in 100 from Gen 5', () => {
    const s4 = setup({ ability: 'SHED_SKIN', status: 'BURNED' }, {}, { generation: 4, rng: [1] });
    applyAbAttrs('endTurn', { ctx: s4.ctx, holder: s4.holder });
    expect(s4.holder.status).toBe('BURNED');
    const s5 = setup({ ability: 'SHED_SKIN', status: 'BURNED' }, {}, { generation: 5, rng: [29] });
    applyAbAttrs('endTurn', { ctx: s5.ctx, holder: s5.holder });
    expect(s5.holder.status).toBeNull();
  });

  test('Pressure announces itself from Gen 4', () => {
    for (const [gen, expected] of [[3, []], [4, ['exertingPressure']]]) {
      const s = setup({ ability: 'PRESSURE' }, {}, { generation: gen });
      applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
      expect(keys(s.ctx)).toEqual(expected);
    }
  });

  test('Sand Veil ignores sandstorm damage from Gen 4', () => {
    expect(abilityBlocks('SAND_VEIL', { weatherDamage: 'SANDSTORM' }, 3)).toBe(false);
    expect(abilityBlocks('SAND_VEIL', { weatherDamage: 'SANDSTORM' }, 4)).toBe(true);
  });

  test('Stench flinches 1 in 10 from Gen 5', () => {
    expect(abilityRunsOn('STENCH', 'afterAttack', 4)).toBe(false);
    const s = setup({ ability: 'STENCH' }, {}, { rng: [0] });
    applyAbAttrs('afterAttack', { ctx: s.ctx, holder: s.holder, target: s.foe, move: move('TACKLE'), damage: 10 });
    expect(s.foe.hasTag('FLINCHED')).toBe(true);
    const fake = setup({ ability: 'STENCH' }, {}, { rng: [0] });
    applyAbAttrs('afterAttack', { ctx: fake.ctx, holder: fake.holder, target: fake.foe, move: move('BITE'), damage: 10 });
    expect(fake.foe.hasTag('FLINCHED')).toBe(false);
  });

  test('Trace: copies anything in Gen 3; refuses Trace / Multitype / Forecast from Gen 4, more from Gen 5', () => {
    expect(untraceable(3).size).toBe(0);
    expect([...untraceable(4)].sort()).toEqual(['FORECAST', 'MULTITYPE', 'TRACE']);
    expect(untraceable(5).has('ILLUSION')).toBe(true);
    const s = setup({ ability: 'TRACE' }, { ability: 'TRACE' }, { generation: 4 });
    expect(applyAbAttrs('pendingSwitchIn', { ctx: s.ctx, holder: s.holder, pass: 1 })).toBe(false);
    const s3 = setup({ ability: 'TRACE' }, { ability: 'TRACE' }, { generation: 3 });
    applyAbAttrs('pendingSwitchIn', { ctx: s3.ctx, holder: s3.holder, pass: 1 });
    expect(s3.holder.ability).toBe('TRACE');
    expect(keys(s3.ctx)).toContain('traced');
  });
});

// ─── Gen 4 ──────────────────────────────────────────────────────────────────

describe('Gen 4: absorbing and weather', () => {
  test('Motor Drive: Electric moves raise Speed instead', () => {
    const s = setup({ ability: 'MOTOR_DRIVE' }, {}, { generation: 4 });
    const m = move('THUNDER_WAVE');
    expect(applyAbAttrs('absorb', { ctx: s.ctx, holder: s.holder, user: s.foe, move: m, moveType: 'ELECTRIC' })).toBe(true);
    expect(s.holder.stages.speed).toBe(1);
  });

  test('Dry Skin: absorbs Water, heals 1/8 in rain, loses 1/8 in sun', () => {
    const s = setup({ ability: 'DRY_SKIN', hp: 50 }, {}, { generation: 4 });
    const surf = move('SURF');
    expect(applyAbAttrs('absorb', { ctx: s.ctx, holder: s.holder, user: s.foe, move: surf, moveType: 'WATER' })).toBe(true);
    expect(s.holder.hp).toBe(75);
    s.ctx.weather = 'RAIN';
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.hp).toBe(87);
    s.ctx.weather = 'SUN';
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.hp).toBe(75);
    expect(keys(s.ctx).slice(-1)).toEqual(['hurtByOwnAbility']);
  });

  test('Ice Body heals 1/16 in hail (not at full HP); Solar Power costs 1/8 in sun', () => {
    const ice = setup({ ability: 'ICE_BODY', hp: 50 }, {}, { generation: 4, weather: 'HAIL' });
    applyAbAttrs('endTurn', { ctx: ice.ctx, holder: ice.holder });
    expect(ice.holder.hp).toBe(56);
    const full = setup({ ability: 'ICE_BODY' }, {}, { generation: 4, weather: 'HAIL' });
    expect(applyAbAttrs('endTurn', { ctx: full.ctx, holder: full.holder })).toBe(false);
    const sol = setup({ ability: 'SOLAR_POWER' }, {}, { generation: 4, weather: 'SUN' });
    applyAbAttrs('endTurn', { ctx: sol.ctx, holder: sol.holder });
    expect(sol.holder.hp).toBe(88);
  });

  test('weather damage immunities', () => {
    expect(abilityBlocks('ICE_BODY', { weatherDamage: 'HAIL' }, 4)).toBe(true);
    expect(abilityBlocks('ICE_BODY', { weatherDamage: 'SANDSTORM' }, 4)).toBe(false);
    expect(abilityBlocks('SNOW_CLOAK', { weatherDamage: 'HAIL' }, 4)).toBe(true);
    expect(abilityBlocks('MAGIC_GUARD', { weatherDamage: 'SANDSTORM' }, 4)).toBe(true);
    expect(abilityBlocks('OVERCOAT', { weatherDamage: 'HAIL' }, 5)).toBe(true);
    expect(abilityBlocks('SAND_RUSH', { weatherDamage: 'SANDSTORM' }, 5)).toBe(true);
    expect(abilityBlocks('SAND_FORCE', { weatherDamage: 'HAIL' }, 5)).toBe(false);
  });

  test('Hydration cures a status at the end of a turn in rain', () => {
    const s = setup({ ability: 'HYDRATION', status: 'SLEEP' }, {}, { generation: 4, weather: 'RAIN' });
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.status).toBeNull();
    expect(keys(s.ctx)).toEqual(['abilityCuredProblem']);
  });

  test('Leaf Guard: no status in sun', () => {
    const s = setup({ ability: 'LEAF_GUARD' }, {}, { generation: 4, weather: 'SUN' });
    expect(s.ctx.trySetStatus(s.holder, 'BURNED', { source: s.foe })).toBe(false);
    s.ctx.weather = null;
    expect(s.ctx.trySetStatus(s.holder, 'BURNED', { source: s.foe })).toBe(true);
    expect(abilityBlocks('LEAF_GUARD', { status: 'PARALYZED', weather: 'SUN' }, 4)).toBe(true);
    expect(abilityBlocks('LEAF_GUARD', { status: 'PARALYZED' }, 4)).toBe(false);
  });

  test('Snow Warning summons hail', () => {
    const s = setup({ ability: 'SNOW_WARNING' }, {}, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(s.ctx.weather).toBe('HAIL');
    expect(keys(s.ctx)).toEqual(['abilityWhippedUpHailstorm']);
  });

  test('Bad Dreams: each sleeping foe loses 1/8', () => {
    const s = setup({ ability: 'BAD_DREAMS' }, { status: 'SLEEP', maxHp: 80 }, { generation: 4 });
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.foe.hp).toBe(70);
    expect(keys(s.ctx)).toEqual(['tormented']);
  });
});

describe('Gen 4: switch-in', () => {
  test('Download: Attack +1 against lower Defense, else Sp. Atk +1', () => {
    const a = setup({ ability: 'DOWNLOAD' }, { stats: { defense: 80, spDefense: 100 } }, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: a.ctx, holder: a.holder });
    expect(a.holder.stages).toMatchObject({ attack: 1, spAttack: 0 });
    const b = setup({ ability: 'DOWNLOAD' }, {}, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: b.ctx, holder: b.holder });
    expect(b.holder.stages).toMatchObject({ attack: 0, spAttack: 1 });
  });

  test('Mold Breaker breaks the mold', () => {
    const s = setup({ ability: 'MOLD_BREAKER' }, {}, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(keys(s.ctx)).toEqual(['breaksTheMold']);
  });

  test('Anticipation shudders at a super-effective move, an OHKO move, or (Gen 4) Explosion', () => {
    const run = (moves, generation = 4, types = ['NORMAL']) => {
      const s = setup({ ability: 'ANTICIPATION', types }, { moveIds: moves.map(n => move(n).id) }, { generation });
      applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
      return keys(s.ctx);
    };
    expect(run(['TACKLE'])).toEqual([]);
    expect(run(['LOW_KICK'])).toEqual(['shuddered']);
    expect(run(['FISSURE'], 4, ['FIRE'])).toEqual(['shuddered']);
    expect(run(['EXPLOSION'], 4)).toEqual(['shuddered']);
    expect(run(['EXPLOSION'], 5)).toEqual([]);
  });

  test('Forewarn reveals the strongest foe move', () => {
    expect(forewarnPower(move('FISSURE'))).toBe(150);
    expect(forewarnPower(move('METAL_BURST'))).toBe(120);
    expect(forewarnPower(move('LOW_KICK'))).toBe(80);
    const s = setup({ ability: 'FOREWARN' }, { moveIds: [move('TACKLE').id, move('SURF').id] }, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(s.ctx.messages[0]).toMatchObject({ key: 'forewarnAlerted', params: { move: move('SURF').id, target: s.foe } });
  });

  test('Frisk reveals a foe\'s held item', () => {
    const s = setup({ ability: 'FRISK' }, { item: 'leftovers' }, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(s.ctx.messages[0]).toMatchObject({ key: 'friskedItem', params: { item: 'leftovers' } });
    const none = setup({ ability: 'FRISK' }, {}, { generation: 4 });
    expect(applyAbAttrs('switchIn', { ctx: none.ctx, holder: none.holder })).toBe(false);
  });

  test('Slow Start: five turns, then it gets going', () => {
    const s = setup({ ability: 'SLOW_START' }, {}, { generation: 4 });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.getTag('SLOW_START')).toEqual({ turns: 5 });
    for (let i = 0; i < 4; i++) applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.getTag('SLOW_START')).toEqual({ turns: 1 });
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.hasTag('SLOW_START')).toBe(false);
    expect(keys(s.ctx)).toEqual(['cantGetGoing', 'gotItsActTogether']);
  });

  test('Flower Gift: Cherrim\'s Sunshine form in sun', () => {
    const s = setup({ ability: 'FLOWER_GIFT', species: 'CHERRIM' }, {}, { generation: 4, weather: 'SUN' });
    applyAbAttrs('formCheck', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.form).toBe('SUNSHINE');
    s.ctx.weather = null;
    applyAbAttrs('formCheck', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.form).toBeNull();
  });
});

describe('Gen 4: when hit', () => {
  test('Anger Point maxes Attack on a critical hit', () => {
    const s = setup({ ability: 'ANGER_POINT' }, {}, { generation: 4 });
    expect(hit(s.ctx, s.holder, s.foe, 'TACKLE')).toBe(false);
    hit(s.ctx, s.holder, s.foe, 'TACKLE', { crit: true });
    expect(s.holder.stages.attack).toBe(6);
    expect(keys(s.ctx)).toEqual(['maxedAttack']);
  });

  test('Steadfast: Speed +1 on flinching', () => {
    const s = setup({ ability: 'STEADFAST' }, {}, { generation: 4 });
    applyAbAttrs('afterFlinch', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.stages.speed).toBe(1);
  });

  test('Aftermath: a contact KO costs the attacker 1/4, unless Damp is out', () => {
    const s = setup({ ability: 'AFTERMATH', hp: 0 }, {}, { generation: 4 });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.hp).toBe(75);
    const alive = setup({ ability: 'AFTERMATH' }, {}, { generation: 4 });
    expect(hit(alive.ctx, alive.holder, alive.foe, 'TACKLE')).toBe(false);
    const damp = setup({ ability: 'AFTERMATH', hp: 0 }, { ability: 'DAMP' }, { generation: 4 });
    expect(hit(damp.ctx, damp.holder, damp.foe, 'TACKLE')).toBe(false);
  });
});

// ─── Gen 5 ──────────────────────────────────────────────────────────────────

describe('Gen 5: when hit', () => {
  test('Justified, Rattled and Weak Armor', () => {
    const j = setup({ ability: 'JUSTIFIED' });
    hit(j.ctx, j.holder, j.foe, 'BITE');
    expect(j.holder.stages.attack).toBe(1);
    const r = setup({ ability: 'RATTLED' });
    hit(r.ctx, r.holder, r.foe, 'SHADOW_BALL');
    expect(r.holder.stages.speed).toBe(1);
    expect(hit(r.ctx, r.holder, r.foe, 'TACKLE')).toBe(false);
    const w = setup({ ability: 'WEAK_ARMOR' });
    hit(w.ctx, w.holder, w.foe, 'TACKLE');
    expect(w.holder.stages).toMatchObject({ defense: -1, speed: 1 });
    expect(hit(w.ctx, w.holder, w.foe, 'SURF')).toBe(false);
    expect(hit(w.ctx, w.holder, w.foe, 'TACKLE', { behindSubstitute: true })).toBe(false);
  });

  test('Cursed Body disables the move 3 in 10', () => {
    const s = setup({ ability: 'CURSED_BODY' }, { moveIds: [move('TACKLE').id] }, { rng: [2] });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.getTag('DISABLED')).toEqual({ moveId: move('TACKLE').id, turns: 4 });
    const miss = setup({ ability: 'CURSED_BODY' }, { moveIds: [move('TACKLE').id] }, { rng: [3] });
    expect(hit(miss.ctx, miss.holder, miss.foe, 'TACKLE')).toBe(false);
  });

  test('Mummy spreads on contact, not onto Multitype', () => {
    const s = setup({ ability: 'MUMMY' }, { ability: 'BLAZE' });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect(s.foe.ability).toBe('MUMMY');
    expect(keys(s.ctx)).toEqual(['abilityBecame']);
    const m = setup({ ability: 'MUMMY' }, { ability: 'MULTITYPE' });
    expect(hit(m.ctx, m.holder, m.foe, 'TACKLE')).toBe(false);
    expect(hit(s.ctx, s.holder, s.foe, 'SURF')).toBe(false);
  });

  test('Pickpocket steals on contact when empty-handed', () => {
    const s = setup({ ability: 'PICKPOCKET' }, { item: 'leftovers' });
    hit(s.ctx, s.holder, s.foe, 'TACKLE');
    expect([s.holder.item, s.foe.item]).toEqual(['leftovers', null]);
    const sticky = setup({ ability: 'PICKPOCKET' }, { item: 'leftovers', ability: 'STICKY_HOLD' });
    expect(hit(sticky.ctx, sticky.holder, sticky.foe, 'TACKLE')).toBe(false);
  });

  test('Defiant: Attack +2 when a foe lowers a stat, not after its own drop', () => {
    const s = setup({ ability: 'DEFIANT' });
    s.ctx.changeStatStages(s.holder, { defense: -1 }, { source: s.foe });
    expect(s.holder.stages).toMatchObject({ defense: -1, attack: 2 });
    s.ctx.changeStatStages(s.holder, { speed: -1 }, { source: s.holder, self: true });
    expect(s.holder.stages.attack).toBe(2);
  });

  test('Big Pecks: Defense can\'t be lowered', () => {
    const s = setup({ ability: 'BIG_PECKS' });
    expect(s.ctx.changeStatStages(s.holder, { defense: -1 }, { source: s.foe })).toEqual({ defense: 0 });
  });

  test('Telepathy dodges an ally\'s damaging move', () => {
    const ctx = new FakeBattleContext({ generation: 5 });
    const holder = ctx.addBattler({ index: 0, ability: 'TELEPATHY' });
    const ally = ctx.addBattler({ index: 2 });
    const p = { ctx, holder, user: ally, move: move('EARTHQUAKE') };
    expect(applyAbAttrs('moveBlock', p)).toBe(true);
    expect(p.blocked).toBe(true);
    expect(abilityBlocks('TELEPATHY', { allyMove: true, damaging: true }, 5)).toBe(true);
  });

  test('Sap Sipper: Grass moves raise Attack', () => {
    const s = setup({ ability: 'SAP_SIPPER' });
    const m = move('RAZOR_LEAF');
    applyAbAttrs('absorb', { ctx: s.ctx, holder: s.holder, user: s.foe, move: m, moveType: 'GRASS' });
    expect(s.holder.stages.attack).toBe(1);
  });
});

describe('Gen 5: attacking', () => {
  test('Moxie: Attack +1 on a KO', () => {
    const s = setup({ ability: 'MOXIE' }, { hp: 0 });
    applyAbAttrs('afterAttack', { ctx: s.ctx, holder: s.holder, target: s.foe, move: move('TACKLE'), damage: 10 });
    expect(s.holder.stages.attack).toBe(1);
  });

  test('Poison Touch poisons 3 in 10 on contact', () => {
    const s = setup({ ability: 'POISON_TOUCH' }, {}, { rng: [2] });
    applyAbAttrs('afterAttack', { ctx: s.ctx, holder: s.holder, target: s.foe, move: move('TACKLE'), damage: 10 });
    expect(s.foe.status).toBe('POISONED');
    const special = setup({ ability: 'POISON_TOUCH' }, {}, { rng: [0] });
    applyAbAttrs('afterAttack', { ctx: special.ctx, holder: special.holder, target: special.foe, move: move('SURF'), damage: 10 });
    expect(special.foe.status).toBeNull();
  });
});

describe('Gen 5: stat stages through the ctx', () => {
  test('Contrary inverts; Simple doubles from abilityGen 5', () => {
    const c = setup({ ability: 'CONTRARY' });
    c.ctx.changeStatStages(c.holder, { attack: 2, speed: -1 }, { source: c.holder, self: true });
    expect(c.holder.stages).toMatchObject({ attack: -2, speed: 1 });
    const s = setup({ ability: 'SIMPLE' });
    s.ctx.changeStatStages(s.holder, { attack: 1 }, { source: s.holder, self: true });
    expect(s.holder.stages.attack).toBe(2);
    const s4 = setup({ ability: 'SIMPLE' }, {}, { generation: 4 });
    s4.ctx.changeStatStages(s4.holder, { attack: 1 }, { source: s4.holder, self: true });
    expect(s4.holder.stages.attack).toBe(1);
  });

  test('Moody: +2 on one stat, −1 on another', () => {
    const s = setup({ ability: 'MOODY' }, {}, { rng: [0, 0] });
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.stages).toMatchObject({ attack: 2, defense: -1 });
  });
});

describe('Gen 5: end of turn and switching', () => {
  test('Harvest: a used Berry comes back half the time, always in sun', () => {
    expect(isBerry('sitrus_berry')).toBe(true);
    expect(isBerry('leftovers')).toBe(false);
    const s = setup({ ability: 'HARVEST', usedItem: 'sitrus_berry' }, {}, { rng: [1] });
    expect(applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder })).toBe(false);
    const sun = setup({ ability: 'HARVEST', usedItem: 'sitrus_berry' }, {}, { weather: 'SUN' });
    applyAbAttrs('endTurn', { ctx: sun.ctx, holder: sun.holder });
    expect(sun.holder.item).toBe('sitrus_berry');
    expect(keys(sun.ctx)).toEqual(['harvestedItem']);
  });

  test('Healer cures an ally 3 in 10', () => {
    const ctx = new FakeBattleContext({ generation: 5, rng: [2] });
    const holder = ctx.addBattler({ index: 0, ability: 'HEALER' });
    const ally = ctx.addBattler({ index: 2, status: 'BURNED' });
    applyAbAttrs('endTurn', { ctx, holder });
    expect(ally.status).toBeNull();
    expect(keys(ctx)).toEqual(['healerCured']);
  });

  test('Regenerator heals 1/3 on switching out', () => {
    const s = setup({ ability: 'REGENERATOR', hp: 10 });
    applyAbAttrs('switchOut', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.hp).toBe(43);
  });

  test('Zen Mode: Darmanitan turns Fire / Psychic at half HP and back above', () => {
    const s = setup({ ability: 'ZEN_MODE', species: 'DARMANITAN', types: ['FIRE'], hp: 50 });
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect([s.holder.form, s.holder.types]).toEqual(['ZEN', ['FIRE', 'PSYCHIC']]);
    s.holder.hp = 80;
    applyAbAttrs('endTurn', { ctx: s.ctx, holder: s.holder });
    expect([s.holder.form, s.holder.types]).toEqual([null, ['FIRE']]);
  });

  test('Unnerve, Turboblaze and Teravolt announce themselves', () => {
    for (const [ability, key] of [['UNNERVE', 'tooNervousToEat'], ['TURBOBLAZE', 'radiatingBlazingAura'], ['TERAVOLT', 'radiatingBurstingAura']]) {
      const s = setup({ ability });
      applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
      expect(keys(s.ctx)).toEqual([key]);
    }
  });
});

describe('Gen 5: disguises', () => {
  test('Imposter transforms into the foe opposite', () => {
    const s = setup({ ability: 'IMPOSTER', species: 'DITTO' }, { species: 'GARCHOMP', types: ['DRAGON', 'GROUND'], moveIds: [move('EARTHQUAKE').id] });
    applyAbAttrs('switchIn', { ctx: s.ctx, holder: s.holder });
    expect(s.holder.species).toBe('GARCHOMP');
    expect(s.holder.moveSlots).toEqual([{ id: move('EARTHQUAKE').id, pp: 5, maxPp: 5 }]);
    const sub = setup({ ability: 'IMPOSTER' }, { tags: { SUBSTITUTE: { hp: 25 } } });
    expect(applyAbAttrs('switchIn', { ctx: sub.ctx, holder: sub.holder })).toBe(false);
  });

  test('Illusion takes the last healthy party member\'s look until a hit lands', () => {
    const ctx = new FakeBattleContext({ generation: 5 });
    const holder = ctx.addBattler({ index: 0, ability: 'ILLUSION', species: 'ZOROARK' });
    const foe = ctx.addBattler({ index: 1 });
    holder.party = [holder, { index: 10, species: 'PIDGEY', hp: 0 }, { index: 11, species: 'RATTATA', name: 'Rat', hp: 20 }, { index: 12, species: 'ZUBAT', hp: 0, fainted: true }];
    applyAbAttrs('switchIn', { ctx, holder });
    expect(holder.getTag('ILLUSION')).toEqual({ species: 'RATTATA', name: 'Rat' });
    hit(ctx, holder, foe, 'TACKLE', { behindSubstitute: true });
    expect(holder.hasTag('ILLUSION')).toBe(true);
    hit(ctx, holder, foe, 'TACKLE');
    expect(holder.hasTag('ILLUSION')).toBe(false);
    expect(keys(ctx)).toEqual(['illusionWoreOff']);
  });
});

// ─── Formula helpers ────────────────────────────────────────────────────────

describe('battlerWeight', () => {
  test('Heavy Metal doubles, Light Metal halves; Mold Breaker ignores both', () => {
    expect(battlerWeight({ weight: 50, ability: 'HEAVY_METAL' })).toBe(100);
    expect(battlerWeight({ weight: 50, ability: 'LIGHT_METAL' })).toBe(25);
    expect(battlerWeight({ weight: 0.1, ability: 'LIGHT_METAL' })).toBe(0.1);
    expect(battlerWeight({ weight: 50, ability: 'HEAVY_METAL' }, { ability: 'MOLD_BREAKER' })).toBe(50);
  });
});

describe('abilityGen versions read from the rules object', () => {
  test('a Gen 3 battle with abilityGen 5 uses the Gen 5 Rough Skin', () => {
    const rules = withFeatures(3, { abilityGen: 5 });
    const s = setup({ ability: 'ROUGH_SKIN' }, { maxHp: 160 }, { generation: 3, rules });
    hit(s.ctx, s.holder, s.foe, 'SCRATCH');
    expect(s.foe.hp).toBe(140);
  });
});
