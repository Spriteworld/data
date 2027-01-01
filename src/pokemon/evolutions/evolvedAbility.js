/**
 * The ability a Pokémon has after it evolves. A species has up to three ability slots: 0, 1 and 'hidden'. An evolving
 * Pokémon keeps its slot and has what the new species has there.
 */
import { abilitySlotFromPersonality } from '../personality.js';

/** @typedef {0|1|'hidden'} AbilitySlot */

/** A species' abilities by slot: `{ regular: [name, name?], hidden: name|null }`. */
function slotsOf(dex, species) {
  const named = (dex.getEntry(species)?.abilities ?? []).filter(a => a?.name);
  return { regular: named.filter(a => !a.hidden).map(a => a.name), hidden: named.find(a => a.hidden)?.name ?? null };
}

/** What a species has in a slot. One without a hidden ability gives a hidden slot a regular one, by the personality. */
function abilityIn({ regular, hidden }, slot, personality) {
  if (slot === 'hidden' && hidden) return hidden;
  const at = slot === 'hidden' ? abilitySlotFromPersonality(personality) : slot;
  return regular[at] ?? regular[0] ?? null;
}

/**
 * The slot a stored Pokémon's ability is in: the one it evolved with (`abilitySlot`) while that still gives its ability,
 * else where its species has the ability. Where the species has only one regular ability, the personality's lowest bit
 * says which of two an evolution gives: it is set when the Pokémon is made, and never shown.
 * @param {import('../storedMon.js').StoredMon} mon
 * @param {import('../../dex/dex.js').Dex} dex
 * @returns {AbilitySlot|null} null when its species doesn't have the ability
 */
export function abilitySlotOf(mon, dex) {
  if (!mon?.ability) return null;
  const personality = mon.personality ?? 0;
  const has = slotsOf(dex, mon.species);
  if (mon.abilitySlot != null && abilityIn(has, mon.abilitySlot, personality) === mon.ability) return mon.abilitySlot;
  const at = has.regular.indexOf(mon.ability);
  if (at < 0) return has.hidden === mon.ability ? 'hidden' : null;
  return has.regular.length > 1 ? at : abilitySlotFromPersonality(personality);
}

/**
 * The ability a Pokémon has once it evolves into `into`, and its slot, which is kept with it: a species in the middle
 * of the line may have fewer abilities than the one after it.
 * @param {import('../storedMon.js').StoredMon} mon - as it is before evolving
 * @param {number|string} into - species
 * @param {import('../../dex/dex.js').Dex} dex
 * @returns {{ability: string, abilitySlot: AbilitySlot}|null} null when it keeps the ability it has: it has none (before
 *   Generation 3), or one its species doesn't
 */
export function evolvedAbility(mon, into, dex) {
  const abilitySlot = abilitySlotOf(mon, dex);
  if (abilitySlot == null) return null;
  const ability = abilityIn(slotsOf(dex, into), abilitySlot, mon.personality ?? 0);
  return ability ? { ability, abilitySlot } : null;
}

/**
 * The ability of a Pokémon that evolved but still has the one from before, which its species doesn't have: what it has
 * by the slot it had then, through each evolution since.
 * @param {import('../storedMon.js').StoredMon} mon
 * @param {import('../../dex/dex.js').Dex} dex
 * @returns {{ability: string, abilitySlot: AbilitySlot}|null} null when its ability is its species', or no earlier one's
 */
export function outgrownAbility(mon, dex) {
  if (!mon?.ability || abilitySlotOf(mon, dex) != null) return null;
  for (const from of dex.getPreEvolutions(mon.species)) {
    const before = { ...mon, species: from };
    const then = evolvedAbility({ ...before, ...outgrownAbility(before, dex) }, mon.species, dex);
    if (then) return then;
  }
  return null;
}
