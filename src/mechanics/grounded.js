import { abilityIs, is, normalizeKey } from './util.js';
import { VOLATILE } from '../volatile.js';

/**
 * Whether a battler stands on the ground: hit by Ground moves, Spikes and terrains
 * (pokeemerald-expansion IsBattlerGrounded).
 * @param {import('./context.js').BattlerView} b
 * @param {{ gravity?: boolean }} [field]
 */
export function isGrounded(b, field = {}) {
  if (is(b.holdEffect, 'IRON_BALL') || field.gravity) return true;
  if ([VOLATILE.INGRAIN, VOLATILE.SMACKED_DOWN].some(t => b.hasTag(t))) return true;
  if ([VOLATILE.MAGNET_RISE, VOLATILE.TELEKINESIS].some(t => b.hasTag(t))) return false;
  if (is(b.holdEffect, 'AIR_BALLOON') || abilityIs(b, 'LEVITATE')) return false;
  return !b.types.some(t => normalizeKey(t) === 'FLYING');
}
