import { abilityBlocks } from './abilityBlocks.js';
import { STATUS } from '../status.js';
import { VOLATILE } from '../volatile.js';
import { GEN_1, GEN_3 } from '../pokedex/generations';
import { withFeatures } from '../mechanics/features.js';

describe('abilityBlocks', () => {
  test('status immunities by kind (Toxic counts as poison)', () => {
    expect(abilityBlocks('LIMBER', { status: STATUS.PARALYZE }, GEN_3)).toBe(true);
    expect(abilityBlocks('IMMUNITY', { status: STATUS.TOXIC }, GEN_3)).toBe(true);
    expect(abilityBlocks('LIMBER', { status: STATUS.BURN }, GEN_3)).toBe(false);
  });

  test('volatile tags, sound moves and stat drops', () => {
    expect(abilityBlocks('OWN_TEMPO', { tag: VOLATILE.CONFUSED }, GEN_3)).toBe(true);
    expect(abilityBlocks('SOUNDPROOF', { sound: true }, GEN_3)).toBe(true);
    expect(abilityBlocks('CLEAR_BODY', { statDrop: 'speed' }, GEN_3)).toBe(true);
    expect(abilityBlocks('KEEN_EYE', { statDrop: 'accuracy' }, GEN_3)).toBe(true);
    expect(abilityBlocks('KEEN_EYE', { statDrop: 'attack' }, GEN_3)).toBe(false);
  });

  test('absorbing abilities: Volt Absorb takes damaging moves only, Flash Fire any Fire move unless frozen', () => {
    expect(abilityBlocks('VOLT_ABSORB', { moveType: 'ELECTRIC', damaging: true }, GEN_3)).toBe(true);
    expect(abilityBlocks('VOLT_ABSORB', { moveType: 'ELECTRIC', damaging: false }, GEN_3)).toBe(false);
    expect(abilityBlocks('FLASH_FIRE', { moveType: 'FIRE' }, GEN_3)).toBe(true);
    expect(abilityBlocks('FLASH_FIRE', { moveType: 'FIRE', holderStatus: STATUS.FROZEN }, GEN_3)).toBe(false);
  });

  test('Lightning Rod absorbs only from abilityGen 5', () => {
    expect(abilityBlocks('LIGHTNING_ROD', { moveType: 'ELECTRIC', damaging: true }, GEN_3)).toBe(false);
    expect(abilityBlocks('LIGHTNING_ROD', { moveType: 'ELECTRIC', damaging: true },
      withFeatures(GEN_3, { abilityGen: 4 }))).toBe(false);
    expect(abilityBlocks('LIGHTNING_ROD', { moveType: 'ELECTRIC', damaging: true },
      withFeatures(GEN_3, { abilityGen: 5 }))).toBe(true);
  });

  test('no ability (Gen 1–2, none, unknown) blocks nothing', () => {
    expect(abilityBlocks('LIMBER', { status: STATUS.PARALYZE }, GEN_1)).toBe(false);
    expect(abilityBlocks(null, { status: STATUS.PARALYZE }, GEN_3)).toBe(false);
  });
});
