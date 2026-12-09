import { feature } from './features.js';

/**
 * Pickup: after a won battle, each party Pokémon whose own ability is Pickup and that holds nothing
 * finds an item 1 time in 10 (fainted ones too). The `pickupTable` battle feature picks the table.
 * Item ids are data's snake_case ids (docs/items.md); TMs follow the HM pattern ('tm44_rest').
 */

/**
 * Emerald (pokeemerald Cmd_pickup): rand = Random() % 100, row = min(9, (level − 1) / 10). The first
 * PROBABILITIES entry above rand picks PICKUP_ITEMS[row + j]; rand 99 / 98 pick RARE_ITEMS[row] /
 * RARE_ITEMS[row + 1] instead.
 */
export const PICKUP_EMERALD = Object.freeze({
  items: Object.freeze([
    'potion', 'antidote', 'super_potion', 'great_ball', 'repel', 'escape_rope', 'x_attack', 'full_heal',
    'ultra_ball', 'hyper_potion', 'rare_candy', 'protein', 'revive', 'hp_up', 'full_restore', 'max_revive',
    'pp_up', 'max_elixir',
  ]),
  rare: Object.freeze([
    'hyper_potion', 'nugget', 'kings_rock', 'full_restore', 'ether', 'white_herb', 'tm44_rest', 'elixir',
    'tm01_focus_punch', 'leftovers', 'tm26_earthquake',
  ]),
  probabilities: Object.freeze([30, 40, 50, 60, 70, 80, 90, 94, 98]),
});

/**
 * FireRed / LeafGreen (pokefirered Cmd_pickup): rand = Random() % 100; the first of the first 15
 * entries whose chance is above rand, else the last (Belue Berry). The level doesn't matter.
 */
export const PICKUP_FRLG = Object.freeze([
  ['oran_berry', 15], ['cheri_berry', 25], ['chesto_berry', 35], ['pecha_berry', 45], ['rawst_berry', 55],
  ['aspear_berry', 65], ['persim_berry', 75], ['tm10_hidden_power', 80], ['pp_up', 85], ['rare_candy', 90],
  ['nugget', 95], ['spelon_berry', 96], ['pamtre_berry', 97], ['watmel_berry', 98], ['durin_berry', 99],
  ['belue_berry', 1],
].map(e => Object.freeze(e)));

/**
 * The item a Pickup roll finds, from rand = Random() % 100.
 * @param {number} rand - 0..99
 * @param {number} level
 * @param {'emerald'|'frlg'} [table='emerald']
 * @returns {string} item id
 */
export function pickupItem(rand, level, table = 'emerald') {
  if (table === 'frlg') {
    for (let j = 0; j < PICKUP_FRLG.length - 1; j++) if (PICKUP_FRLG[j][1] > rand) return PICKUP_FRLG[j][0];
    return PICKUP_FRLG[PICKUP_FRLG.length - 1][0];
  }
  const row = Math.min(9, Math.floor((Math.max(1, level) - 1) / 10));
  if (rand === 99 || rand === 98) return PICKUP_EMERALD.rare[row + (99 - rand)];
  const j = PICKUP_EMERALD.probabilities.findIndex(p => p > rand);
  return PICKUP_EMERALD.items[row + j];
}

/**
 * Roll Pickup for one party Pokémon that qualifies (Pickup ability, no held item): 1 in 10, then the
 * table. Two rolls on success, one on failure, like the games.
 * @param {{level:number}} mon
 * @param {{int:function(number):number}} rng
 * @param {number|object} generation - Reads the pickupTable battle feature
 * @returns {string|null} item id, or null when nothing was found
 */
export function rollPickup(mon, rng, generation) {
  if (rng.int(10) !== 0) return null;
  return pickupItem(rng.int(100), mon.level ?? 1, feature(generation, 'pickupTable'));
}
