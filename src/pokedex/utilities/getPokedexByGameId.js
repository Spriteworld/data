import { GAME_DEXES, NATIONAL_DEXES } from '../gameDexes.js';
import { GENERATION_RANGES } from '../generations.js';
import { dexForGame } from './games.js';

const {
  rby: DEX_RBY, gsc: DEX_GSC, rse: DEX_RSE, dp: DEX_DP, plat: DEX_PLAT, hgss: DEX_HGSS, bw: DEX_BW,
  b2w2: DEX_B2W2, xy: DEX_XY, oras: DEX_ORAS, sm: DEX_SM, usum: DEX_USUM, lgpe: DEX_LGPE,
  swsh: DEX_SWSH, sv: DEX_SV,
} = GAME_DEXES;
const { 4: DEX_GEN4, 5: DEX_GEN5, 6: DEX_GEN6, 7: DEX_GEN7, 8: DEX_GEN8, 9: DEX_GEN9 } = NATIONAL_DEXES;

/**
 * Given a Game ID, returns the corresponding Pokedex
 * @param  {string} gameId - A GAMES value
 * @return {object}
 * @throws if gameId is invalid
 */
export function getPokedexByGameId(gameId) {
  const dex = dexForGame(gameId);
  if (!dex) throw 'GameId "' + gameId + '" is invalid!';
  return dex;
}

/**
 * Per generation: the dexes merged in order (later keys win), then the dexes that fill in
 * species the merge lacks (by nat_dex_id, first hit wins), e.g. Diancie … Volcanion,
 * which no Gen 6 regional dex lists. The national files come last: they hold every species.
 */
const GENERATION_DEXES = {
  1: [[DEX_RBY]],
  2: [[DEX_RBY, DEX_GSC]],
  3: [[DEX_RBY, DEX_GSC, DEX_RSE]],
  4: [[DEX_RBY, DEX_GSC, DEX_RSE, DEX_DP], [DEX_PLAT, DEX_HGSS, DEX_GEN4]],
  5: [[DEX_RBY, DEX_GSC, DEX_RSE, DEX_DP, DEX_BW], [DEX_B2W2, DEX_GEN5]],
  6: [[DEX_RBY, DEX_GSC, DEX_RSE, DEX_DP, DEX_BW, DEX_XY], [DEX_ORAS, DEX_GEN6]],
  7: [[DEX_SM], [DEX_USUM, DEX_LGPE, DEX_GEN7]],
  8: [[DEX_SWSH], [DEX_GEN8]],
  9: [[DEX_SV], [DEX_GEN9]],
};

/**
 * Returns an array of all Pokémon *introduced* in the given generation,
 * sourced from the canonical game data for that generation and filtered
 * to that generation's nat_dex_id range. Sorted ascending by nat_dex_id.
 * Every species of the range is present (see GENERATION_DEXES).
 * @param  {number|'all'} generation - Generation number (1–9), or 'all' for the whole Gen 9 dex
 * @return {object[]}
 * @throws if generation is invalid
 */
export function getPokedexByGeneration(generation) {
  if (generation === 'all') return Object.values(DEX_GEN9);

  const range = typeof generation === 'number' ? GENERATION_RANGES[generation] : undefined;
  if (!range || !GENERATION_DEXES[generation]) throw `Generation "${generation}" is invalid!`;
  const inRange = p => p.nat_dex_id >= range.min && p.nat_dex_id <= range.max;

  const [merged, fillers = []] = GENERATION_DEXES[generation];
  const list = Object.values(Object.assign({}, ...merged)).filter(inRange);
  const have = new Set(list.map(p => p.nat_dex_id));
  for (const dex of fillers) {
    for (const p of Object.values(dex)) {
      if (inRange(p) && !have.has(p.nat_dex_id)) { list.push(p); have.add(p.nat_dex_id); }
    }
  }
  return list.sort((a, b) => a.nat_dex_id - b.nat_dex_id);
}
