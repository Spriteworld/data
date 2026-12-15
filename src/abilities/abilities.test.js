import { withFeatures } from '../mechanics/features.js';
import { STATUS } from '../status.js';
import FakeBattleContext from '../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moves/moveDefs.js';
import AbAttr from './AbAttr.js';
import applyAbAttrs, { fieldHasAbility } from './applyAbAttrs.js';
import { getAbility, abilityRunsOn, GEN3_ABILITY_KEYS } from './abilityDefs.js';
import { FormulaAbAttr, NoBattleEffectAbAttr } from './attrs/markerAttrs.js';
import { isLoafing } from './attrs/endTurnAttrs.js';
import DrainAttr from '../moves/attrs/DrainAttr.js';
import StatusEffectAttr from '../moves/attrs/StatusEffectAttr.js';
import * as gen3Dex from '../pokedex/gen_3.js';
import { normalizeKey } from '../mechanics/util.js';

const move = name => getMoveDef(name, 3);
const keys = ctx => ctx.messages.map(m => m.key);

/** A 2-battler Gen 3 field: player 0 (holder by default) vs enemy 1. */
function setup(holderSpec = {}, foeSpec = {}, opts = {}) {
  const ctx = new FakeBattleContext({ generation: 3, ...opts });
  const holder = ctx.addBattler({ index: 0, ...holderSpec });
  const foe = ctx.addBattler({ index: 1, ...foeSpec });
  return { ctx, holder, foe };
}

// ─── Registry ───────────────────────────────────────────────────────────────

describe('getAbility', () => {
  test('registers all 76 Gen 3 abilities', () => {
    expect(GEN3_ABILITY_KEYS).toHaveLength(76);
    for (const key of GEN3_ABILITY_KEYS) {
      const def = getAbility(key, 3);
      expect(def.attrs.length).toBeGreaterThan(0);
    }
  });

  test('resolves every ability named in the Gen 3 dex', () => {
    const names = new Set();
    const walk = v => {
      if (!v || typeof v !== 'object') return;
      if (Array.isArray(v.abilities)) v.abilities.forEach(a => { const n = typeof a === 'string' ? a : a?.name; if (n) names.add(n); });
      Object.values(v).forEach(walk);
    };
    walk(gen3Dex);
    expect(names.size).toBeGreaterThan(50);
    const missing = [...names].filter(n => normalizeKey(n) !== 'NONE' && !getAbility(n, 3));
    expect(missing).toEqual([]);
  });

  test('normalises names and is null with the abilities feature off (default below Gen 3)', () => {
    expect(getAbility('Wonder Guard', 3).id).toBe('WONDER_GUARD');
    expect(getAbility('wonder-guard', 3).name).toBe('Wonder Guard');
    expect(getAbility('WONDER_GUARD', 2)).toBeNull();
    expect(getAbility('WONDER_GUARD', withFeatures(3, { abilities: false }))).toBeNull();
    expect(getAbility('WONDER_GUARD', withFeatures(2, { abilities: true })).id).toBe('WONDER_GUARD');
    expect(getAbility('NOT_AN_ABILITY', 3)).toBeNull();
    expect(getAbility(null, 3)).toBeNull();
  });

  test('marker abilities have no hooks', () => {
    expect(getAbility('HUGE_POWER').attrs[0]).toBeInstanceOf(FormulaAbAttr);
    expect(getAbility('STENCH').attrs[0]).toBeInstanceOf(NoBattleEffectAbAttr);
    expect(abilityRunsOn('HUGE_POWER', 'switchIn')).toBe(false);
    expect(abilityRunsOn('DRIZZLE', 'switchIn')).toBe(true);
  });
});

describe('applyAbAttrs', () => {
  test('returns false for a battler without an ability', () => {
    const { ctx, holder } = setup();
    expect(applyAbAttrs('switchIn', { ctx, holder })).toBe(false);
  });

  test('fieldHasAbility looks at both sides', () => {
    const { ctx, holder } = setup({}, { ability: 'DAMP' });
    expect(fieldHasAbility(ctx, holder, 'DAMP')).toBe(true);
    expect(fieldHasAbility(ctx, holder, 'CLOUD_NINE')).toBe(false);
  });
});

// ─── Switch-in ──────────────────────────────────────────────────────────────

describe('WeatherOnSwitchInAbAttr', () => {
  test('Drizzle sets permanent rain in Gen 3 and shows the ability', () => {
    const { ctx, holder } = setup({ ability: 'DRIZZLE' });
    expect(applyAbAttrs('switchIn', { ctx, holder })).toBe(true);
    expect(ctx.fieldWeather).toEqual({ weather: 'RAIN', turns: null });
    expect(keys(ctx)).toEqual(['abilityMadeItRain']);
    expect(ctx.shownAbilities).toEqual([[0, 'DRIZZLE']]);
  });

  test('replaces move rain but not permanent rain', () => {
    const { ctx, holder } = setup({ ability: 'DRIZZLE' });
    ctx.setWeather('RAIN', { turns: 3 });
    expect(applyAbAttrs('switchIn', { ctx, holder })).toBe(true);
    expect(ctx.fieldWeather.turns).toBeNull();
    expect(applyAbAttrs('switchIn', { ctx, holder })).toBe(false);
  });

  test('lasts 5 turns from Gen 6', () => {
    const { ctx, holder } = setup({ ability: 'DROUGHT' }, {}, { generation: { gen: 6 } });
    applyAbAttrs('switchIn', { ctx, holder });
    expect(ctx.fieldWeather).toEqual({ weather: 'SUN', turns: 5 });
  });
});

describe('IntimidateAbAttr', () => {
  test('lowers each foe\'s Attack on pass 0 only', () => {
    const { ctx, holder, foe } = setup({ ability: 'INTIMIDATE' });
    expect(applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 1 })).toBe(false);
    applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 0 });
    expect(foe.stages.attack).toBe(-1);
    expect(keys(ctx)).toEqual(['cutsAttack']);
  });

  test('Hyper Cutter prevents it; a Substitute skips the foe; Mist is ignored', () => {
    const { ctx, holder, foe } = setup({ ability: 'INTIMIDATE' }, { ability: 'HYPER_CUTTER' });
    const sub = ctx.addBattler({ index: 3, tags: { SUBSTITUTE: { hp: 10 } } });
    applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 0 });
    expect(foe.stages.attack).toBe(0);
    expect(sub.stages.attack).toBe(0);
    expect(keys(ctx)).toEqual(['preventedFromWorking']);

    const m = setup({ ability: 'INTIMIDATE' });
    m.ctx.sideConditions.enemy.MIST = { turns: 5 };
    applyAbAttrs('pendingSwitchIn', { ctx: m.ctx, holder: m.holder, pass: 0 });
    expect(m.foe.stages.attack).toBe(-1);
  });
});

describe('PokeRogue passives', () => {
  test('a Hyper Cutter passive stops Intimidate and is the ability shown', () => {
    const { ctx, holder, foe } = setup({ ability: 'INTIMIDATE' }, { ability: 'OVERGROW', passive: 'HYPER_CUTTER' });
    applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 0 });
    expect(foe.stages.attack).toBe(0);
    expect(ctx.shownAbilities).toContainEqual([foe.index, 'HYPER_CUTTER']);
    expect(ctx.messages.at(-1)).toMatchObject({ key: 'preventedFromWorking' });
  });

  test('a Limber passive blocks paralysis through abilityBlocks', () => {
    const { ctx, foe } = setup({}, { ability: 'OVERGROW', passive: 'LIMBER' });
    expect(ctx.trySetStatus(foe, STATUS.PARALYZE)).toBe(false);
    expect(foe.status).toBeNull();
    const plain = setup({}, { ability: 'OVERGROW' });
    expect(plain.ctx.trySetStatus(plain.foe, STATUS.PARALYZE)).toBe(true);
  });

  test('fieldHasAbility sees a passive', () => {
    const { ctx, holder } = setup({}, { ability: 'OVERGROW', passive: 'CLOUD_NINE' });
    expect(fieldHasAbility(ctx, holder, 'CLOUD_NINE')).toBe(true);
    expect(fieldHasAbility(ctx, holder, 'AIR_LOCK')).toBe(false);
  });
});

describe('IntimidateAbAttr / TraceAbAttr in a triple (adjacent foes only)', () => {
  // Holder on the player's left (0); foes 1 (far right from it), 3 (centre), 5 (facing it).
  const triple = ability => {
    const ctx = new FakeBattleContext({ generation: 3, adjacency: 'line' });
    const holder = ctx.addBattler({ index: 0, ability });
    const far = ctx.addBattler({ index: 1, ability: 'LEVITATE' });
    const centre = ctx.addBattler({ index: 3, ability: null });
    const facing = ctx.addBattler({ index: 5, ability: null });
    return { ctx, holder, far, centre, facing };
  };

  test('Intimidate skips the foe on the far side', () => {
    const { ctx, holder, far, centre, facing } = triple('INTIMIDATE');
    applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 0 });
    expect([far, centre, facing].map(b => b.stages.attack)).toEqual([0, -1, -1]);
  });

  test('Trace can\'t copy the far foe', () => {
    const { ctx, holder } = triple('TRACE');
    expect(applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 1 })).toBe(false);
    expect(holder.ability).toBe('TRACE');
  });
});

describe('TraceAbAttr', () => {
  test('copies the foe\'s ability on pass 1', () => {
    const { ctx, holder } = setup({ ability: 'TRACE' }, { ability: 'LEVITATE' });
    applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 1 });
    expect(holder.ability).toBe('LEVITATE');
    expect(ctx.messages[0]).toMatchObject({ key: 'traced', params: { ability: 'LEVITATE' } });
  });

  test('stays pending with no foe to copy', () => {
    const { ctx, holder } = setup({ ability: 'TRACE' }, { ability: null });
    expect(applyAbAttrs('pendingSwitchIn', { ctx, holder, pass: 1 })).toBe(false);
    expect(holder.ability).toBe('TRACE');
  });
});

describe('ForecastAbAttr', () => {
  test('Castform takes the weather\'s type, and Normal without weather', () => {
    const { ctx, holder } = setup({ ability: 'FORECAST', species: 'CASTFORM' }, {}, { weather: 'RAIN' });
    applyAbAttrs('formCheck', { ctx, holder });
    expect(holder.types).toEqual(['WATER']);
    expect(keys(ctx)).toEqual(['castformTransformed']);
    ctx.weather = null;
    applyAbAttrs('formCheck', { ctx, holder });
    expect(holder.types).toEqual(['NORMAL']);
    expect(applyAbAttrs('formCheck', { ctx, holder })).toBe(false);
  });

  test('does nothing for another species', () => {
    const { ctx, holder } = setup({ ability: 'FORECAST', species: 'PIKACHU' }, {}, { weather: 'SUN' });
    expect(applyAbAttrs('formCheck', { ctx, holder })).toBe(false);
  });
});

// ─── Move blocks ────────────────────────────────────────────────────────────

describe('SoundBlockAbAttr', () => {
  test('Soundproof blocks sound moves only', () => {
    const { ctx, holder, foe } = setup({ ability: 'SOUNDPROOF' });
    const p = { ctx, holder, user: foe, move: move('GROWL') };
    applyAbAttrs('moveBlock', p);
    expect(p.blocked).toBe(true);
    expect(keys(ctx)).toEqual(['soundproofBlocks']);
    const q = { ctx, holder, user: foe, move: move('TACKLE') };
    applyAbAttrs('moveBlock', q);
    expect(q.blocked).toBeUndefined();
  });
});

describe('TypeAbsorbHealAbAttr', () => {
  test('Volt Absorb heals 1/4 from an Electric move', () => {
    const { ctx, holder, foe } = setup({ ability: 'VOLT_ABSORB', hp: 50 });
    const p = { ctx, holder, user: foe, move: move('THUNDERBOLT'), moveType: 'ELECTRIC' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBe(true);
    expect(holder.hp).toBe(75);
    expect(keys(ctx)).toEqual(['restoredHpUsingAbility']);
  });

  test('at full HP it makes the move useless; status moves are not absorbed', () => {
    const { ctx, holder, foe } = setup({ ability: 'VOLT_ABSORB' });
    applyAbAttrs('absorb', { ctx, holder, user: foe, move: move('THUNDERBOLT'), moveType: 'ELECTRIC' });
    expect(keys(ctx)).toEqual(['madeMoveUseless']);
    const p = { ctx, holder, user: foe, move: move('THUNDER_WAVE'), moveType: 'ELECTRIC' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBeUndefined();
  });
});

describe('AbAttr since / until (abilityGen)', () => {
  const attr = (opts) => new AbAttr({ trigger: 'switchIn', ...opts });

  test('no range: every abilityGen', () => {
    expect([3, 5, 9].map(g => attr().appliesIn(withFeatures(3, { abilityGen: g })))).toEqual([true, true, true]);
  });

  test('since and until are both inclusive, read from abilityGen, not the battle generation', () => {
    const a = attr({ since: 4, until: 6 });
    expect([3, 4, 6, 7].map(g => a.appliesIn(withFeatures(9, { abilityGen: g })))).toEqual([false, true, true, false]);
    expect(a.appliesIn(3)).toBe(false);
    expect(a.appliesIn(5)).toBe(true);
  });

  test('abilityRunsOn skips an attr the rules leave out', () => {
    expect(abilityRunsOn('LIGHTNING_ROD', 'absorb', 3)).toBe(false);
    expect(abilityRunsOn('LIGHTNING_ROD', 'absorb', withFeatures(3, { abilityGen: 5 }))).toBe(true);
  });
});

describe('TypeAbsorbStatAbAttr (Lightning Rod, abilityGen 5+)', () => {
  const gen5 = { rules: withFeatures(3, { abilityGen: 5 }) };

  test('absorbs any Electric move, Thunder Wave too, and raises Sp. Atk', () => {
    const { ctx, holder, foe } = setup({ ability: 'LIGHTNING_ROD' }, {}, gen5);
    const p = { ctx, holder, user: foe, move: move('THUNDER_WAVE'), moveType: 'ELECTRIC' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBe(true);
    expect(holder.stages.spAttack).toBe(1);
    expect(keys(ctx)).toEqual(['abilityRaisedStat']);
  });

  test('at +6: "made MOVE ineffective!"', () => {
    const { ctx, holder, foe } = setup({ ability: 'LIGHTNING_ROD', stages: { spAttack: 6 } }, {}, gen5);
    const p = { ctx, holder, user: foe, move: move('THUNDERBOLT'), moveType: 'ELECTRIC' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBe(true);
    expect(keys(ctx)).toEqual(['madeMoveIneffective']);
  });

  test('before abilityGen 5 Lightning Rod absorbs nothing', () => {
    for (const rules of [undefined, withFeatures(4, {}), withFeatures(5, { abilityGen: 4 })]) {
      const { ctx, holder, foe } = setup({ ability: 'LIGHTNING_ROD' }, {}, { rules });
      const p = { ctx, holder, user: foe, move: move('THUNDERBOLT'), moveType: 'ELECTRIC' };
      applyAbAttrs('absorb', p);
      expect(p.blocked).toBeUndefined();
    }
  });
});

describe('FlashFireAbAttr', () => {
  test('absorbs any Fire move and powers up once', () => {
    const { ctx, holder, foe } = setup({ ability: 'FLASH_FIRE' });
    const p = { ctx, holder, user: foe, move: move('WILL_O_WISP'), moveType: 'FIRE' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBe(true);
    expect(holder.hasTag('FLASH_FIRE')).toBe(true);
    applyAbAttrs('absorb', { ctx, holder, user: foe, move: move('EMBER'), moveType: 'FIRE' });
    expect(keys(ctx)).toEqual(['flashFireRaised', 'madeMoveIneffective']);
  });

  test('a frozen holder does not absorb', () => {
    const { ctx, holder, foe } = setup({ ability: 'FLASH_FIRE', status: 'FROZEN' });
    const p = { ctx, holder, user: foe, move: move('EMBER'), moveType: 'FIRE' };
    applyAbAttrs('absorb', p);
    expect(p.blocked).toBeUndefined();
  });
});

describe('StatusMoveBlockAbAttr', () => {
  test('Limber stops Thunder Wave before the Substitute check', () => {
    const { ctx, holder, foe } = setup({ ability: 'LIMBER' });
    const early = { ctx, holder, user: foe, move: move('THUNDER_WAVE'), stage: 'afterSubstitute' };
    applyAbAttrs('statusMoveBlock', early);
    expect(early.blocked).toBeUndefined();
    const p = { ctx, holder, user: foe, move: move('THUNDER_WAVE'), stage: 'beforeSubstitute' };
    applyAbAttrs('statusMoveBlock', p);
    expect(p.blocked).toBe(true);
    expect(keys(ctx)).toEqual(['preventsParalysis']);
  });

  test('Insomnia: sleep moves "stayed awake", Yawn "made it ineffective"', () => {
    const { ctx, holder, foe } = setup({ ability: 'INSOMNIA' });
    applyAbAttrs('statusMoveBlock', { ctx, holder, user: foe, move: move('HYPNOSIS'), stage: 'afterSubstitute' });
    applyAbAttrs('statusMoveBlock', { ctx, holder, user: foe, move: move('YAWN'), stage: 'beforeSubstitute' });
    expect(keys(ctx)).toEqual(['stayedAwake', 'abilityMadeItIneffective']);
  });

  test('Own Tempo stops Swagger\'s confusion after the stat raise', () => {
    const { ctx, holder, foe } = setup({ ability: 'OWN_TEMPO' });
    const p = { ctx, holder, user: foe, move: move('SWAGGER'), stage: 'afterStatRaise' };
    applyAbAttrs('statusMoveBlock', p);
    expect(p.blocked).toBe(true);
  });
});

// ─── Status immunity ────────────────────────────────────────────────────────

describe('StatusImmunityAbAttr', () => {
  test('a primary status is blocked with text, a secondary one silently', () => {
    const { ctx, holder, foe } = setup({ ability: 'IMMUNITY' });
    expect(ctx.trySetStatus(holder, 'POISONED', { source: foe })).toBe(false);
    expect(ctx.trySetStatus(holder, 'TOXIC', { source: foe, fromSecondary: true })).toBe(false);
    expect(keys(ctx)).toEqual(['preventsPoisoning']);
    expect(holder.status).toBeNull();
  });

  test('sleep and freeze blocks are silent', () => {
    const { ctx, holder, foe } = setup({ ability: 'MAGMA_ARMOR' });
    expect(ctx.trySetStatus(holder, 'FROZEN', { source: foe })).toBe(false);
    expect(ctx.messages).toEqual([]);
  });

  test('blocking another ability\'s status prints the ability-vs-ability text', () => {
    const { ctx, holder, foe } = setup({ ability: 'LIMBER' }, { ability: 'STATIC' });
    ctx.trySetStatus(holder, 'PARALYZED', { source: foe, byAbility: true, sourceAbility: 'STATIC', certain: true });
    expect(ctx.messages[0]).toMatchObject({ key: 'abilityPreventsAbility', params: { otherAbility: 'STATIC' } });
  });

  test('cureCheck cures a status it got anyway', () => {
    const { ctx, holder } = setup({ ability: 'INSOMNIA', status: 'SLEEP', tags: { NIGHTMARE: {} } });
    applyAbAttrs('cureCheck', { ctx, holder });
    expect(holder.status).toBeNull();
    expect(holder.hasTag('NIGHTMARE')).toBe(false);
    expect(ctx.messages[0]).toMatchObject({ key: 'abilityCuredProblem', params: { status: 'sleep' } });
  });
});

describe('TagImmunityAbAttr', () => {
  test('Own Tempo blocks confusion; Inner Focus blocks flinching', () => {
    const { ctx, holder, foe } = setup({ ability: 'OWN_TEMPO' });
    expect(ctx.addTag(holder, 'CONFUSED', { turns: 3 }, { source: foe })).toBe(false);
    expect(keys(ctx)).toEqual(['preventsConfusion']);
    const f = setup({ ability: 'INNER_FOCUS' });
    expect(f.ctx.addTag(f.holder, 'FLINCHED', {}, { source: f.foe, fromSecondary: true })).toBe(false);
    expect(f.ctx.messages).toEqual([]);
  });

  test('Oblivious cures infatuation on cureCheck', () => {
    const { ctx, holder } = setup({ ability: 'OBLIVIOUS', tags: { INFATUATED: { sourceIndex: 1 } } });
    applyAbAttrs('cureCheck', { ctx, holder });
    expect(holder.hasTag('INFATUATED')).toBe(false);
  });
});

describe('StatDropImmunityAbAttr', () => {
  test('Clear Body stops a primary drop once per move with text', () => {
    const { ctx, holder, foe } = setup({ ability: 'CLEAR_BODY' });
    const applied = ctx.changeStatStages(holder, { attack: -1, defense: -1 }, { source: foe });
    expect(applied).toEqual({ attack: 0, defense: 0 });
    expect(keys(ctx)).toEqual(['preventsAllStatLoss']);
  });

  test('a secondary drop is silent; self drops are not blocked', () => {
    const { ctx, holder, foe } = setup({ ability: 'WHITE_SMOKE' });
    ctx.changeStatStages(holder, { spDefense: -1 }, { source: foe, fromSecondary: true });
    expect(ctx.messages).toEqual([]);
    ctx.changeStatStages(holder, { spAttack: -2 }, { source: holder, self: true });
    expect(holder.stages.spAttack).toBe(-2);
  });

  test('Hyper Cutter and Keen Eye guard one stat', () => {
    const { ctx, holder, foe } = setup({ ability: 'KEEN_EYE' });
    const applied = ctx.changeStatStages(holder, { accuracy: -1 }, { source: foe });
    expect(applied.accuracy).toBe(0);
    expect(ctx.messages[0]).toMatchObject({ key: 'preventsStatLoss', params: { stat: 'accuracy' } });
    ctx.changeStatStages(holder, { evasion: -1 }, { source: foe });
    expect(holder.stages.evasion).toBe(-1);
  });
});

describe('ShieldDustAbAttr', () => {
  test('blocks secondary effects but not primary or ability-caused ones', () => {
    const { ctx, holder, foe } = setup({ ability: 'SHIELD_DUST' });
    expect(ctx.trySetStatus(holder, 'BURNED', { source: foe, fromSecondary: true })).toBe(false);
    expect(ctx.addTag(holder, 'FLINCHED', {}, { source: foe, fromSecondary: true })).toBe(false);
    expect(ctx.changeStatStages(holder, { speed: -1 }, { source: foe, fromSecondary: true }).speed).toBe(0);
    expect(ctx.trySetStatus(holder, 'POISONED', { source: foe, fromSecondary: true, byAbility: true })).toBe(true);
  });
});

describe('SynchronizeAbAttr', () => {
  test('passes paralysis back, and Toxic as regular poison', () => {
    const { ctx, holder, foe } = setup({ ability: 'SYNCHRONIZE' });
    applyAbAttrs('afterStatus', { ctx, holder, status: 'PARALYZED', source: foe });
    expect(foe.status).toBe('PARALYZED');
    const t = setup({ ability: 'SYNCHRONIZE' });
    applyAbAttrs('afterStatus', { ctx: t.ctx, holder: t.holder, status: 'TOXIC', source: t.foe });
    expect(t.foe.status).toBe('POISONED');
  });

  test('does not pass sleep or a self-inflicted status', () => {
    const { ctx, holder, foe } = setup({ ability: 'SYNCHRONIZE' });
    expect(applyAbAttrs('afterStatus', { ctx, holder, status: 'SLEEP', source: foe })).toBe(false);
    expect(applyAbAttrs('afterStatus', { ctx, holder, status: 'BURNED', source: holder })).toBe(false);
  });

  test('ignores the source\'s Safeguard', () => {
    const { ctx, holder, foe } = setup({ ability: 'SYNCHRONIZE' });
    ctx.sideConditions.enemy.SAFEGUARD = { turns: 5 };
    applyAbAttrs('afterStatus', { ctx, holder, status: 'BURNED', source: foe });
    expect(foe.status).toBe('BURNED');
  });
});

// ─── Contact ────────────────────────────────────────────────────────────────

describe('ContactStatusAbAttr', () => {
  const hit = (ctx, holder, foe, name = 'TACKLE', extra = {}) =>
    applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move(name), damage: 10, ...extra });

  test('Static paralyzes a contact attacker on a 1-in-3 roll', () => {
    const { ctx, holder, foe } = setup({ ability: 'STATIC' }, {}, { rng: [0] });
    hit(ctx, holder, foe);
    expect(foe.status).toBe('PARALYZED');
  });

  test('no roll for non-contact moves, Substitute hits or a missed roll', () => {
    const { ctx, holder, foe } = setup({ ability: 'FLAME_BODY' }, {}, { rng: [1, 0] });
    hit(ctx, holder, foe, 'EMBER');
    hit(ctx, holder, foe, 'TACKLE', { behindSubstitute: true });
    expect(ctx.rng.calls).toEqual([]);
    hit(ctx, holder, foe);
    expect(foe.status).toBeNull();
  });

  test('Effect Spore rerolls 0 and picks poison on 2', () => {
    const { ctx, holder, foe } = setup({ ability: 'EFFECT_SPORE' }, {}, { rng: [0, 0, 2] });
    hit(ctx, holder, foe);
    expect(foe.status).toBe('POISONED');
  });
});

describe('RoughSkinAbAttr', () => {
  test('hurts a contact attacker by 1/16', () => {
    const { ctx, holder, foe } = setup({ ability: 'ROUGH_SKIN' }, { maxHp: 160 });
    applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('SCRATCH'), damage: 5 });
    expect(foe.hp).toBe(150);
    expect(keys(ctx)).toEqual(['roughSkinHurt']);
  });
});

describe('CuteCharmAbAttr', () => {
  test('infatuates an attacker of the opposite gender', () => {
    const { ctx, holder, foe } = setup({ ability: 'CUTE_CHARM', gender: 'FEMALE' }, { gender: 'MALE' }, { rng: [0] });
    applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('TACKLE'), damage: 5 });
    expect(foe.getTag('INFATUATED')).toEqual({ sourceIndex: 0 });
  });

  test('not the same gender', () => {
    const { ctx, holder, foe } = setup({ ability: 'CUTE_CHARM', gender: 'MALE' }, { gender: 'MALE' }, { rng: [0] });
    applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('TACKLE'), damage: 5 });
    expect(foe.hasTag('INFATUATED')).toBe(false);
  });
});

describe('ColorChangeAbAttr', () => {
  test('takes the damaging move\'s type', () => {
    const { ctx, holder, foe } = setup({ ability: 'COLOR_CHANGE' });
    applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('EMBER'), moveType: 'FIRE', damage: 5 });
    expect(holder.types).toEqual(['FIRE']);
    expect(applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('EMBER'), moveType: 'FIRE', damage: 5 })).toBe(false);
  });
  test('a Terastallized holder keeps its Tera type', () => {
    const { ctx, holder, foe } = setup({ ability: 'COLOR_CHANGE' });
    Object.assign(holder, { teraType: 'NORMAL', types: ['NORMAL'] });
    expect(applyAbAttrs('afterHit', { ctx, holder, user: foe, move: move('EMBER'), moveType: 'FIRE', damage: 5 })).toBe(false);
    expect(holder.types).toEqual(['NORMAL']);
  });
});

// ─── End of turn ────────────────────────────────────────────────────────────

describe('RainDishAbAttr', () => {
  test('heals 1/16 in rain only', () => {
    const { ctx, holder } = setup({ ability: 'RAIN_DISH', maxHp: 160, hp: 100 }, {}, { weather: 'RAIN' });
    applyAbAttrs('endTurn', { ctx, holder });
    expect(holder.hp).toBe(110);
    ctx.weather = null;
    expect(applyAbAttrs('endTurn', { ctx, holder })).toBe(false);
  });
});

describe('ShedSkinAbAttr', () => {
  test('cures on a 1-in-3 roll', () => {
    const { ctx, holder } = setup({ ability: 'SHED_SKIN', status: 'BURNED' }, {}, { rng: [1, 0] });
    applyAbAttrs('endTurn', { ctx, holder });
    expect(holder.status).toBe('BURNED');
    applyAbAttrs('endTurn', { ctx, holder });
    expect(holder.status).toBeNull();
    expect(ctx.messages[0].params.status).toBe('burn');
  });
});

describe('SpeedBoostAbAttr', () => {
  test('raises Speed except on the turn it switched in, up to +6', () => {
    const { ctx, holder } = setup({ ability: 'SPEED_BOOST', isFirstTurn: true });
    expect(applyAbAttrs('endTurn', { ctx, holder })).toBe(false);
    holder.isFirstTurn = false;
    applyAbAttrs('endTurn', { ctx, holder });
    expect(holder.stages.speed).toBe(1);
    holder.stages.speed = 6;
    expect(applyAbAttrs('endTurn', { ctx, holder })).toBe(false);
  });
});

describe('TruantAbAttr', () => {
  test('a lead acts on turn 1 and loafs on turn 2', () => {
    const { ctx, holder } = setup({ ability: 'TRUANT' });
    applyAbAttrs('switchIn', { ctx, holder, battleStart: true });
    const t1 = { ctx, holder };
    applyAbAttrs('beforeMove', t1);
    expect(t1.blocked).toBeUndefined();
    applyAbAttrs('endTurn', { ctx, holder });
    expect(isLoafing(holder)).toBe(true);
    const t2 = { ctx, holder };
    applyAbAttrs('beforeMove', t2);
    expect(t2.blocked).toBe(true);
    expect(keys(ctx)).toEqual(['loafingAround']);
  });

  test('a mid-battle switch-in acts on its next turn', () => {
    const { ctx, holder } = setup({ ability: 'TRUANT' });
    applyAbAttrs('switchIn', { ctx, holder });
    applyAbAttrs('endTurn', { ctx, holder });
    expect(isLoafing(holder)).toBe(false);
  });
});

describe('DampAbAttr', () => {
  test('stops Explosion', () => {
    const { ctx, holder, foe } = setup({ ability: 'DAMP' });
    const p = { ctx, holder, user: foe, move: move('EXPLOSION') };
    applyAbAttrs('preExplode', p);
    expect(p.blocked).toBe(true);
    expect(keys(ctx)).toEqual(['preventsUsage']);
  });
});

describe('NaturalCureAbAttr', () => {
  test('cures silently on switch-out', () => {
    const { ctx, holder } = setup({ ability: 'NATURAL_CURE', status: 'PARALYZED' });
    applyAbAttrs('switchOut', { ctx, holder });
    expect(holder.status).toBeNull();
    expect(ctx.messages).toEqual([]);
  });
});

// ─── Abilities read by move attrs ───────────────────────────────────────────

describe('Liquid Ooze (DrainAttr)', () => {
  test('the drainer loses the HP instead', () => {
    const { ctx, holder, foe } = setup({ hp: 50 }, { ability: 'LIQUID_OOZE' });
    new DrainAttr(1 / 2).apply({ ctx, user: holder, target: foe, damage: 20 });
    expect(holder.hp).toBe(40);
    expect(keys(ctx)).toEqual(['suckedUpOoze']);
  });

  test('not for Dream Eater', () => {
    const { ctx, holder, foe } = setup({ hp: 50 }, { ability: 'LIQUID_OOZE' });
    new DrainAttr(1 / 2, { liquidOoze: false }).apply({ ctx, user: holder, target: foe, damage: 20 });
    expect(holder.hp).toBe(60);
  });
});

describe('Serene Grace (MoveAttr.rollChance)', () => {
  test('doubles the effect chance', () => {
    const { ctx, holder, foe } = setup({ ability: 'SERENE_GRACE' }, {}, { rng: [15] });
    const attr = new StatusEffectAttr('PARALYZED', { secondary: true });
    expect(attr.rollChance({ ctx, user: holder, target: foe, move: { effectChance: 10 } })).toBe(true);
    const plain = setup({}, {}, { rng: [15] });
    expect(attr.rollChance({ ctx: plain.ctx, user: plain.holder, target: plain.foe, move: { effectChance: 10 } })).toBe(false);
  });
});
