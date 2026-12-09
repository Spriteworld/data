import { GAME_DEX as RBY } from './rby.js';
import { GAME_DEX as GSC } from './gsc.js';
import { GAME_DEX as RSE } from './rse.js';
import { GAME_DEX as FRLG } from './frlg.js';
import { GAME_DEX as DP } from './dp.js';
import { GAME_DEX as PLAT } from './plat.js';
import { GAME_DEX as HGSS } from './hgss.js';
import { GAME_DEX as BW } from './bw.js';
import { GAME_DEX as B2W2 } from './b2w2.js';
import { GAME_DEX as XY } from './xy.js';
import { GAME_DEX as ORAS } from './oras.js';
import { GAME_DEX as SM } from './sm.js';
import { GAME_DEX as USUM } from './usum.js';
import { GAME_DEX as LGPE } from './lgpe.js';
import { GAME_DEX as SWSH } from './swsh.js';
import { GAME_DEX as SV } from './sv.js';
import { GAME_DEX as CHAMPIONS } from './champions.js';
import { POKEDEX as GEN1 } from './gen_1.js';
import { POKEDEX as GEN2 } from './gen_2.js';
import { POKEDEX as GEN3 } from './gen_3.js';
import { POKEDEX as GEN4 } from './gen_4.js';
import { POKEDEX as GEN5 } from './gen_5.js';
import { POKEDEX as GEN6 } from './gen_6.js';
import { POKEDEX as GEN7 } from './gen_7.js';
import { POKEDEX as GEN8 } from './gen_8.js';
import { POKEDEX as GEN9 } from './gen_9.js';

/**
 * Species data is stored once per generation, by national id, in the national files
 * (gen_N.js: POKEDEX). A game file (rby.js … sv.js, champions.js: GAME_DEX) holds the game's regional dex in
 * regional order, each entry only the regional `id`, `nat_dex_id`, `form` (when not the default)
 * and the fields where the game differs from the national entry (a Mega or regional form's
 * types and stats, B&W's four Gen 5 differences, …). This module merges the two into the
 * full per-game POKEDEX objects the rest of the package reads.
 *
 * The same rule is in scripts/lib/dexFile.mjs (mergeGameEntry), which the generators use.
 */

/** National dexes by generation. */
export const NATIONAL_DEXES = Object.freeze({
  1: GEN1, 2: GEN2, 3: GEN3, 4: GEN4, 5: GEN5, 6: GEN6, 7: GEN7, 8: GEN8, 9: GEN9,
});

const clone = v => (v === null || typeof v !== 'object' ? v
  : Array.isArray(v) ? v.map(clone) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])));

/**
 * Full entries for a game file: each stored entry over its species' national entry.
 * Nested values are copied, so no two entries share an object.
 * @param {object} gameDex - A game file's GAME_DEX
 * @param {object} nationalDex - The national POKEDEX of the game's generation
 * @returns {object} key → full entry, in the game file's order
 */
export function mergeGameDex(gameDex, nationalDex) {
  const byId = new Map(Object.values(nationalDex).map(e => [e.nat_dex_id, e]));
  return Object.fromEntries(Object.entries(gameDex).map(([key, { id, nat_dex_id, form = '', ...own }]) =>
    [key, { id, ...clone(byId.get(nat_dex_id) ?? {}), nat_dex_id, form, ...clone(own) }]));
}

/** Game file → [its GAME_DEX, its generation]. */
const FILES = {
  rby: [RBY, 1], gsc: [GSC, 2], rse: [RSE, 3], frlg: [FRLG, 3], dp: [DP, 4], plat: [PLAT, 4],
  hgss: [HGSS, 4], bw: [BW, 5], b2w2: [B2W2, 5], xy: [XY, 6], oras: [ORAS, 6], sm: [SM, 7],
  usum: [USUM, 7], lgpe: [LGPE, 7], swsh: [SWSH, 8], sv: [SV, 9], champions: [CHAMPIONS, 9],
};

/**
 * The full regional dex of each game file (rby, gsc, rse, frlg, dp, plat, hgss, bw, b2w2, xy,
 * oras, sm, usum, lgpe, swsh, sv, champions): key → entry with the regional `id`, `nat_dex_id`, `form`
 * and the species fields. utilities/games.js maps game ids to these.
 * @type {Readonly<Record<string, object>>}
 */
export const GAME_DEXES = Object.freeze(Object.fromEntries(Object.entries(FILES).map(([name, [dex, gen]]) =>
  [name, mergeGameDex(dex, NATIONAL_DEXES[gen])])));

/** The generation whose national file a game file builds on. */
export const GAME_DEX_GENERATION = Object.freeze(Object.fromEntries(Object.entries(FILES).map(([n, [, g]]) => [n, g])));
