/**
 * Overworld stat items on a stored Pokémon (docs/StoredMon.md): vitamins, PP Up and PP Max.
 * Each helper returns `{ ok, mon }`: `ok: false` means "It won't have any effect." and `mon` is unchanged.
 * The input is never mutated.
 */
import { genNumber } from '../mechanics/util.js';
import { levelUpFriendship } from '../mechanics/exp.js';
import { getMoveDef } from '../moves/moveDefs.js';
import { storedStats } from './storedStats.js';
import { maxPp, toStoredStats, STORED_STAT_KEYS } from './storedMon.js';

/** Vitamin item id → the stored stat it raises. Gen 1/2 Calcium raises Special; Zinc is Gen 3+. */
export const VITAMIN_STATS = Object.freeze({
  hp_up: 'hp', protein: 'attack', iron: 'defense', calcium: 'spAttack', zinc: 'spDefense', carbos: 'speed',
});

/** pokeemerald EV_ITEM_RAISE_LIMIT and MAX_TOTAL_EVS. */
export const VITAMIN_EV_LIMIT = 100;
export const MAX_TOTAL_EVS = 510;

/** pokecrystal VitaminEffect: refused once the stat exp high byte is 100 or more. */
export const VITAMIN_STAT_EXP_LIMIT = 100 * 256;

/** Max HP of a stored Pokémon with these EVs, or null when the species isn't known. */
function maxHpOf(mon, evs, generation) {
  return storedStats(mon, generation, { evs })?.hp ?? null;
}

/**
 * Use a vitamin (HP Up, Protein, Iron, Calcium, Zinc, Carbos).
 * - Gen 3+ (pokeemerald ExecuteTableBasedItemEffect): +10 EVs, refused when the stat already has 100 or more or the
 *   total is 510; capped at 100 in the stat and 510 in total.
 * - Gen 1/2 (pokecrystal VitaminEffect): +2560 stat exp (10 on the high byte), refused once the high byte is 100.
 *   Calcium raises Special; there is no Zinc.
 * - Friendship (Gen 2+): +5 below 100, +3 below 200, else +2; Gen 3 Soothe Bell ×1.5, Luxury Ball +1, and +1
 *   where the Pokémon was met (`place`).
 * - When `hp` is set (the Pokémon is hurt), HP Up raises it by the max HP gained, as CalculateMonStats does.
 * @param {import('./storedMon.js').StoredMon} mon
 * @param {string} itemId - data item id ('carbos')
 * @param {number|object} [generation=3]
 * @param {{place?: string|null}} [opts] - where the player is, named as `metLocation` is
 * @returns {{ok:boolean, mon:object}}
 */
export function applyVitamin(mon, itemId, generation = 3, { place = null } = {}) {
  const gen = genNumber(generation);
  let stat = VITAMIN_STATS[itemId];
  if (!stat || !mon) return { ok: false, mon };
  if (gen <= 2 && stat === 'spDefense') return { ok: false, mon };
  if (gen <= 2 && stat === 'spAttack') stat = 'special';

  const evs = toStoredStats(mon.evs);
  if (gen <= 2) {
    const cur = stat === 'special' ? (evs.special ?? evs.spAttack ?? 0) : evs[stat];
    if (cur >= VITAMIN_STAT_EXP_LIMIT) return { ok: false, mon };
    evs[stat] = Math.min(65535, cur + 2560);
  } else {
    const total = STORED_STAT_KEYS.reduce((s, k) => s + (evs[k] ?? 0), 0);
    if (total >= MAX_TOTAL_EVS || evs[stat] >= VITAMIN_EV_LIMIT) return { ok: false, mon };
    const add = Math.min(10, VITAMIN_EV_LIMIT - evs[stat], MAX_TOTAL_EVS - total);
    evs[stat] += add;
  }

  const out = { ...mon, evs };
  if (gen >= 2) {
    out.friendship = levelUpFriendship(mon.friendship ?? 70, {
      holdEffect: holdEffectOf(mon.item), ball: mon.ball, atMetLocation: !!place && mon.metLocation === place,
    }, gen);
  }
  if (stat === 'hp' && typeof mon.hp === 'number' && mon.hp > 0) {
    const before = maxHpOf(mon, toStoredStats(mon.evs), gen);
    const after = maxHpOf(mon, evs, gen);
    if (before != null && after != null) out.hp = Math.max(1, mon.hp + (after - before));
  }
  return { ok: true, mon: out };
}

function holdEffectOf(item) {
  return String(item ?? '').toLowerCase() === 'soothe_bell' ? 'FRIENDSHIP_UP' : undefined;
}

/**
 * Use a PP Up or PP Max on one move.
 * - PP Up adds one PP Up (max 3); PP Max (Gen 3+) sets 3. Current PP rises by the max PP gained.
 * - Refused when the move already has 3, when its max PP is below 5 (Gen 3+, pokeemerald: Sketch), on Sketch
 *   (Gen 2, pokecrystal), and PP Max before Gen 3.
 * @param {import('./storedMon.js').StoredMon} mon - moves in the stored shape (`{id, pp, ppUps}`)
 * @param {number} moveIndex
 * @param {'pp_up'|'pp_max'} itemId
 * @param {number|object} [generation=3]
 * @returns {{ok:boolean, mon:object}}
 */
export function applyPpUp(mon, moveIndex, itemId, generation = 3) {
  const gen = genNumber(generation);
  const slot = mon?.moves?.[moveIndex];
  if (!slot || (itemId !== 'pp_up' && itemId !== 'pp_max')) return { ok: false, mon };
  if (itemId === 'pp_max' && gen <= 2) return { ok: false, mon };
  const def = getMoveDef(slot.id ?? slot.name, gen);
  if (!def) return { ok: false, mon };
  const ups = slot.ppUps ?? 0;
  const before = maxPp(def.pp, ups, gen);
  if (ups >= 3) return { ok: false, mon };
  if (gen >= 3 && before < 5) return { ok: false, mon };
  if (gen === 2 && def.name?.toUpperCase() === 'SKETCH') return { ok: false, mon };

  const next = itemId === 'pp_max' ? 3 : ups + 1;
  const after = maxPp(def.pp, next, gen);
  const moves = mon.moves.map((m, i) => (i === moveIndex ? { ...m, ppUps: next, pp: (m.pp ?? before) + (after - before) } : m));
  return { ok: true, mon: { ...mon, moves } };
}
