import { genNumber, idiv } from './util.js';
import { feature } from './features.js';
import { EXPERIENCE_TABLES } from '../pokemon/experience/experienceTables.js';

// ─── Post-faint EXP distribution (Gen 1–3) ───

const SPLIT_BOOST = (x) => x + (x >> 1); // pokered / pokecrystal BoostExp

/**
 * Who gets EXP for a defeated foe, and how much, following each game's own routine:
 *   Gen 1 pokered GainExperience · Gen 2 pokecrystal GiveExperiencePoints · Gen 3 pokeemerald Cmd_getexp.
 *
 * Gen 1: the foe's base stats and base exp are divided by the number of living participants (when 2+);
 *   each gets stat exp = those divided base stats (HP, Atk, Def, Spd, Special) and
 *   exp = baseExp·level/7, ×1.5 traded ("a boosted"), ×1.5 trainer. No minimum. (EXP. ALL is not modelled.)
 * Gen 2: as Gen 1 (Special stat exp comes from the SpAtk base), plus Lucky Egg (×1.5 after trainer).
 *   When a living party member holds an Exp. Share, the base stats and base exp are halved first;
 *   living participants share one half, then living holders share the other half in a second pass.
 *   A Pokémon that both took part and holds the Exp. Share gets two grants.
 * Gen 3: calc = baseExp·level/7. Living participants split it (min 1); with any living holder, participants
 *   split calc/2 and holders split calc/2 (each min 1; a holder that took part gets both, in one grant).
 *   Level 100 and fainted Pokémon get nothing. Then ×1.5 Lucky Egg, ×1.5 trainer, ×1.5 traded.
 *   EVs are the foe's full EV yield, not divided.
 * `useModernExpSplit` battle feature (pokeemerald-expansion B_SPLIT_EXP, Gen 6+): nothing is divided. Every
 *   participant gets the full EXP (Gen 1–2: the full data, even with a holder) and each Exp. Share holder half of it
 *   (Gen 3+: calc/2, min 1; Gen 1–2: the halved data).
 * `useModernScaledExp` battle feature (B_SCALED_EXP, Gen 5 and 7+): baseExp·level/5 instead of /7, and each grant,
 *   after its boosts, is scaled by the level gap: exp·⌊(2L+10)^2.5⌋/⌊(L+Lp+10)^2.5⌋ + 1 (L the foe's level, Lp the
 *   receiver's; expansion ApplyExperienceMultipliers). Stat exp and EVs are not scaled.
 * `expMultiplier` battle feature (default 1): each grant's EXP ×N after every other boost, floored, at least 1 when
 *   N > 0 (0 gives none). EVs and stat exp are not changed.
 * `expShare` battle feature: 'hold-item' is the above. Otherwise (Gen 6+ Exp. Share, pokeemerald-expansion
 *   I_EXP_SHARE_ITEM) the held item does nothing; while the share is on ('always-on', or 'key-item' / 'toggle' with
 *   `p.expShareOn` not false) participants get what they would with no Exp. Share and every other living party member
 *   gets half the undivided EXP (Gen 3+: calc/2, min 1; Gen 1–2: halved base stats and base exp, not divided by their
 *   count). While it is off only participants get EXP.
 *
 * @param {object} p
 * @param {number}  p.baseExp   - Foe's base experience yield
 * @param {number}  p.level     - Foe's level
 * @param {object}  p.baseStats - Foe's base stats {hp, attack, defense, spAttack, spDefense, speed, special?}
 * @param {object}  [p.evYield] - Foe's EV yield (Gen 3)
 * @param {boolean} [p.trainer]
 * @param {boolean} [p.expShareOn=true] - 'key-item' / 'toggle' Exp. Share: whether it is on this battle
 * @param {Array<{participant?:boolean, expShare?:boolean, luckyEgg?:boolean, traded?:boolean, fainted?:boolean, level:number}>} p.receivers
 *   The player's party in party order.
 * @param {number|object} [generation=3]
 * @returns {Array<{index:number, exp:number, boosted:boolean, evs?:object, statExp?:object}>}
 *   Grants in the order the game prints them. Gen 1–2 grants carry `statExp`, Gen 3 grants `evs`.
 */
export function splitExp(p, generation = 3) {
  const gen = genNumber(generation);
  const mode = feature(generation, 'expShare');
  const share = mode === 'hold-item' ? 'held' : mode === 'always-on' || p.expShareOn !== false ? 'party' : 'none';
  const opts = { divide: !feature(generation, 'useModernExpSplit'), scaled: feature(generation, 'useModernScaledExp') };
  const grants = gen <= 2 ? splitExpGen12(p, gen, share, opts) : splitExpGen3(p, share, opts);
  const mult = feature(generation, 'expMultiplier');
  if (mult === 1) return grants;
  // expMultiplier: a world's EXP rate, after every other boost; a grant that had EXP keeps at least 1.
  return grants.map(g => ({ ...g, exp: g.exp > 0 && mult > 0 ? Math.max(1, Math.floor(g.exp * mult)) : 0 }));
}

/** ⌊x^2.5⌋ (pokeemerald-expansion sExperienceScalingFactors). */
const scalingFactor = (x) => Math.floor(Math.pow(x, 2.5));

/** B_SCALED_EXP: a grant scaled by the gap between the foe's level and the receiver's, + 1. */
function scaleExp(exp, foeLevel, level) {
  return Math.floor(exp * scalingFactor(2 * foeLevel + 10) / scalingFactor(foeLevel + level + 10)) + 1;
}

function splitExpGen12(p, gen, share, { divide, scaled }) {
  const alive = p.receivers.map((r, index) => ({ ...r, index })).filter(r => !r.fainted);
  const special = gen === 1 ? (p.baseStats.special ?? p.baseStats.spAttack) : p.baseStats.spAttack;
  const base = {
    hp: p.baseStats.hp, attack: p.baseStats.attack, defense: p.baseStats.defense,
    speed: p.baseStats.speed, special, baseExp: p.baseExp,
  };
  const halve = (data) => Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v >> 1]));
  if (share === 'party') {
    return [...pass(alive.filter(r => r.participant), base, divide), ...pass(alive.filter(r => !r.participant), halve(base), false)];
  }
  const holders = gen === 2 && share === 'held' ? alive.filter(r => r.expShare) : [];
  const halved = holders.length ? halve(base) : base;
  return [...pass(alive.filter(r => r.participant), divide ? halved : base, divide), ...pass(holders, halved, divide)];

  function pass(group, data, split) {
    const n = split ? group.length : 1;
    const d = n >= 2 ? Object.fromEntries(Object.entries(data).map(([k, v]) => [k, idiv(v, n)])) : data;
    return group.map(r => {
      let exp = idiv(d.baseExp * p.level, scaled ? 5 : 7);
      if (r.traded) exp = SPLIT_BOOST(exp);
      if (p.trainer) exp = SPLIT_BOOST(exp);
      if (gen === 2 && r.luckyEgg) exp = SPLIT_BOOST(exp);
      if (scaled) exp = scaleExp(exp, p.level, r.level);
      return {
        index: r.index, exp, boosted: !!r.traded,
        statExp: { hp: d.hp, attack: d.attack, defense: d.defense, speed: d.speed, special: d.special },
      };
    });
  }
}

function splitExpGen3(p, share, { divide, scaled }) {
  const modernShare = share === 'party';
  const alive = p.receivers.map((r, index) => ({ ...r, index }))
    .filter(r => !r.fainted)
    .map(r => (share === 'held' ? r : { ...r, expShare: modernShare && !r.participant }));
  const viaSentIn = alive.filter(r => r.participant).length;
  const viaExpShare = alive.filter(r => r.expShare).length;
  const calc = idiv(p.baseExp * p.level, scaled ? 5 : 7);
  const half = idiv(calc, 2);
  const sentInExp = !divide ? Math.max(1, calc)
    : Math.max(1, viaSentIn ? idiv(viaExpShare && !modernShare ? half : calc, viaSentIn) : 0);
  const shareExp = viaExpShare ? Math.max(1, modernShare || !divide ? half : idiv(half, viaExpShare)) : 0;
  const evs = { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0, ...(p.evYield ?? {}) };
  return alive
    .filter(r => (r.participant || r.expShare) && r.level < 100)
    .map(r => {
      let exp = (r.participant ? sentInExp : 0) + (r.expShare ? shareExp : 0);
      if (r.luckyEgg) exp = idiv(exp * 150, 100);
      if (p.trainer) exp = idiv(exp * 150, 100);
      if (r.traded) exp = idiv(exp * 150, 100);
      if (scaled) exp = scaleExp(exp, p.level, r.level);
      return { index: r.index, exp, boosted: !!r.traded, evs: { ...evs } };
    });
}

/** Gen 3 EV order (pokeemerald MonGainEVs). */
const EV_ORDER = ['hp', 'attack', 'defense', 'speed', 'spAttack', 'spDefense'];

/**
 * Gen 3+ EV gain from one defeated foe (pokeemerald MonGainEVs): stats in HP, Atk, Def, Spe, SpA, SpD order;
 * each yield ×2 with Pokérus and ×2 with the Macho Brace, clamped to the 510 total then 255 per stat.
 * @param {object} evs - {hp, attack, defense, spAttack, spDefense, speed}
 * @param {object} yields - The foe's EV yield, same keys
 * @param {{pokerus?:boolean, machoBrace?:boolean}} [opts]
 * @param {number|object} [generation=3]
 * @returns {object} The new EVs (input untouched)
 */
export function gainEvs(evs, yields, { pokerus = false, machoBrace = false } = {}, generation = 3) {
  void generation;
  const out = { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0, ...evs };
  let total = EV_ORDER.reduce((s, k) => s + out[k], 0);
  for (const k of EV_ORDER) {
    if (total >= 510) break;
    let add = (yields?.[k] ?? 0) * (pokerus ? 2 : 1) * (machoBrace ? 2 : 1);
    if (total + add > 510) add = 510 - total;
    if (out[k] + add > 255) add = 255 - out[k];
    out[k] += add;
    total += add;
  }
  return out;
}

/**
 * Gen 1–2 stat exp gain: each stat += gain (×2 with Pokérus, Gen 2), capped at 65535.
 * @param {object} statExp - {hp, attack, defense, speed, special}
 * @param {object} gains   - Same keys (splitExp's `statExp`)
 * @param {{pokerus?:boolean}} [opts]
 * @param {number|object} [generation=2]
 * @returns {object}
 */
export function gainStatExp(statExp, gains, { pokerus = false } = {}, generation = 2) {
  const mult = pokerus && genNumber(generation) >= 2 ? 2 : 1;
  const out = { hp: 0, attack: 0, defense: 0, speed: 0, special: 0, ...statExp };
  for (const k of ['hp', 'attack', 'defense', 'speed', 'special']) {
    out[k] = Math.min(65535, out[k] + (gains?.[k] ?? 0) * mult);
  }
  return out;
}

/**
 * Friendship after a level-up (Gen 2 pokecrystal HAPPINESS_GAINLEVEL, Gen 3 pokeemerald AdjustFriendship
 * FRIENDSHIP_EVENT_GROW_LEVEL): +5 below 100, +3 below 200, else +2; Gen 3 Soothe Bell ×1.5 (rounded down),
 * then +1 when caught in a Luxury Ball and +1 where it was met. Clamped to 255. Gen 1 has no friendship (returned unchanged).
 * @param {number} friendship
 * @param {{holdEffect?:string, ball?:string, atMetLocation?:boolean}} [opts] - holdEffect 'FRIENDSHIP_UP' = Soothe Bell
 * @param {number|object} [generation=3]
 */
export function levelUpFriendship(friendship, { holdEffect, ball, atMetLocation = false } = {}, generation = 3) {
  const gen = genNumber(generation);
  if (gen <= 1) return friendship;
  let mod = friendship < 100 ? 5 : friendship < 200 ? 3 : 2;
  if (gen >= 3 && holdEffect === 'FRIENDSHIP_UP') mod = idiv(150 * mod, 100);
  let f = friendship + mod;
  if (gen >= 3 && isLuxuryBall(ball)) f += 1;
  if (gen >= 3 && atMetLocation) f += 1;
  return clampFriendship(f);
}

const clampFriendship = (f) => Math.max(0, Math.min(255, f));
const isLuxuryBall = (ball) => String(ball ?? '').toUpperCase().replace(/[^A-Z]/g, '') === 'LUXURYBALL';

/**
 * Friendship gained from walking (Gen 3 AdjustFriendship FRIENDSHIP_EVENT_WALKING): +1, then +1 when caught in a
 * Luxury Ball and +1 where it was met. Soothe Bell's ×1.5 rounds back down to 1, so it does nothing here. How often
 * it comes is the caller's: pokefirered flips a coin per Pokémon every 128 steps, pokecrystal StepHappiness gives it
 * every 512. Gen 2 only has the +1. Clamped to 255. Gen 1 has no friendship (returned unchanged).
 * @param {number} friendship
 * @param {{ball?:string, atMetLocation?:boolean}} [opts]
 * @param {number|object} [generation=3]
 */
export function walkingFriendship(friendship, { ball, atMetLocation = false } = {}, generation = 3) {
  const gen = genNumber(generation);
  if (gen <= 1) return friendship;
  let f = friendship + 1;
  if (gen >= 3 && isLuxuryBall(ball)) f += 1;
  if (gen >= 3 && atMetLocation) f += 1;
  return clampFriendship(f);
}

/**
 * Friendship after fainting outside battle, from poison (Gen 3 FRIENDSHIP_EVENT_FAINT_OUTSIDE_BATTLE, Gen 2
 * HAPPINESS_POISONFAINT): −5, or −10 from 200 up. Clamped to 0. Gen 1 has no friendship.
 * @param {number} friendship
 * @param {number|object} [generation=3]
 */
export function poisonFaintFriendship(friendship, generation = 3) {
  if (genNumber(generation) <= 1) return friendship;
  return clampFriendship(friendship - (friendship >= 200 ? 10 : 5));
}

// ─── Levels and EXP totals ───

/**
 * Total EXP at the start of a level for a growth rate (level 1 = 0).
 * @param {string} growth - GROWTH value
 * @param {number} level - 1–100
 */
export function expForLevel(growth, level) {
  const table = EXPERIENCE_TABLES[growth];
  if (!table) throw new Error(`Unknown growth rate "${growth}"`);
  return table[Math.max(1, Math.min(100, level)) - 1];
}

/**
 * The level a total EXP reaches (1–100).
 * @param {string} growth
 * @param {number} exp
 */
export function levelForExp(growth, exp) {
  const table = EXPERIENCE_TABLES[growth];
  if (!table) throw new Error(`Unknown growth rate "${growth}"`);
  let level = 1;
  while (level < 100 && exp >= table[level]) level++;
  return level;
}

/** EXP capped at the level-100 total (pokered / pokecrystal / pokeemerald all clamp it). */
export function capExp(growth, exp) {
  return Math.min(exp, expForLevel(growth, 100));
}
