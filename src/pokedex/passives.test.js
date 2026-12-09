import { SPECIES_PASSIVES, getSpeciesPassive } from './passives.js';
import { getAbility, getAvailableAbility } from '../abilities/abilityDefs.js';
import { withFeatures } from '../mechanics/features.js';
import { abilityIs, is } from '../mechanics/util.js';
import { hasAbility } from '../abilities/applyAbAttrs.js';
import { abilityBlocks } from '../abilities/abilityBlocks.js';
import { calcMoveDamage } from '../pokemon/utilities/calcDamage';
import { getHitChance } from '../mechanics/accuracy.js';
import { STATUS } from '../status.js';

describe('getSpeciesPassive', () => {
  test('every national dex species has PokeRogue\'s passive', () => {
    for (let id = 1; id <= 1025; id++) expect(typeof getSpeciesPassive(id)).toBe('string');
    expect(getSpeciesPassive(11)).toBe('STURDY'); // Metapod
    expect(getSpeciesPassive(41)).toBe('INTIMIDATE'); // Zubat
  });

  test('a form map gives that form\'s passive, form 0 for the rest', () => {
    expect(SPECIES_PASSIVES[3]).toEqual({ 0: 'GRASSY_SURGE', 1: 'SEED_SOWER', 2: 'FLOWER_VEIL' });
    expect(getSpeciesPassive(3)).toBe('GRASSY_SURGE');
    expect(getSpeciesPassive(3, 1)).toBe('SEED_SOWER');
    expect(getSpeciesPassive(3, 9)).toBe('GRASSY_SURGE');
  });

  test('unknown species have none', () => {
    expect(getSpeciesPassive(0)).toBeNull();
    expect(getSpeciesPassive(5000)).toBeNull();
  });

  test('a later-gen passive is not available in a Gen 3 battle (getAvailableAbility), only from its abilityGen', () => {
    expect(getSpeciesPassive(4)).toBe('SHEER_FORCE');
    expect(getAvailableAbility('SHEER_FORCE', 3)).toBeNull();
    expect(getAvailableAbility('SHEER_FORCE', withFeatures(3, { abilityGen: 5 })).id).toBe('SHEER_FORCE');
    expect(getAvailableAbility('STURDY', 3)).not.toBeNull();
    expect(getAbility('SHEER_FORCE', 3)).not.toBeNull(); // a species' own ability is never gated
  });
});

describe('a passive counts wherever the ability does', () => {
  test('is / abilityIs / hasAbility take the passive', () => {
    expect(is(['OVERGROW', 'Huge Power'], 'HUGE_POWER')).toBe(true);
    expect(is(['OVERGROW', null], 'HUGE_POWER')).toBe(false);
    expect(abilityIs({ ability: 'OVERGROW', passive: 'STURDY' }, 'STURDY')).toBe(true);
    expect(abilityIs({ ability: 'STURDY' }, 'STURDY')).toBe(true);
    expect(abilityIs(null, 'STURDY')).toBe(false);
    expect(hasAbility({ ability: 'OVERGROW', passive: 'LEVITATE' }, 'LEVITATE')).toBe(true);
    expect(hasAbility({ ability: 'OVERGROW', passive: null }, 'LEVITATE')).toBe(false);
  });

  test('abilityBlocks takes a list', () => {
    expect(abilityBlocks(['OVERGROW', 'LIMBER'], { status: STATUS.PARALYZE }, 3)).toBe(true);
    expect(abilityBlocks(['OVERGROW', 'LIMBER'], { status: STATUS.SLEEP }, 3)).toBe(false);
  });

  test('damage: a Huge Power passive doubles Attack; a Levitate passive dodges Ground', () => {
    const side = o => ({ types: ['NORMAL'], hp: 100, maxHp: 100, stats: { attack: 100, defense: 100, spAttack: 100, spDefense: 100 }, ...o });
    const hit = (attacker, defender, moveType = 'NORMAL') => calcMoveDamage({
      level: 50, power: 80, moveType, attacker: side(attacker), defender: side(defender),
    }, 3);
    const plain = hit({ ability: 'OVERGROW' }, {}).damage;
    expect(hit({ ability: ['OVERGROW', 'HUGE_POWER'] }, {}).damage).toBeGreaterThan(plain * 1.8);
    expect(hit({ ability: 'HUGE_POWER' }, {}).damage).toBe(hit({ ability: ['OVERGROW', 'HUGE_POWER'] }, {}).damage);
    expect(hit({}, { ability: ['BLAZE', 'LEVITATE'] }, 'GROUND').damage).toBe(0);
  });

  test('accuracy: a Compound Eyes passive', () => {
    const hit = attackerAbility => getHitChance({ accuracy: 70, attackerAbility }, 3).threshold;
    expect(hit(['OVERGROW', 'COMPOUND_EYES'])).toBe(hit('COMPOUND_EYES'));
    expect(hit(['OVERGROW', 'COMPOUND_EYES'])).toBeGreaterThan(hit('OVERGROW'));
  });
});
