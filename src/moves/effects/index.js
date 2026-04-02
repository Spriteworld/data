import { STATUS } from '../../status.js';
import { STATS } from '../../stats.js';
import { STAT_DISPLAY_NAMES } from '../statStages.js';
import { GENDERS } from '../../genders.js';
import { TYPES } from '../../types/definitions.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns true if the Pokémon already has any primary status condition. */
function hasStatus(pokemon) {
  return Object.values(pokemon.status).some(v => v > 0);
}

/**
 * Applies a primary status condition, respecting ability- and type-based immunity.
 * If `source` is provided and the target has Synchronize, the same status is passed
 * back to the source (one level only — source is passed as null to prevent chains).
 * Sets modifiers.burn for CalcDamage compatibility.
 * @param {object} pokemon - The Pokémon receiving the status.
 * @param {string} condition - STATUS constant.
 * @param {object|null} [source] - The Pokémon whose move caused the status (for Synchronize).
 * @return {boolean} false if the application failed (already statused or immune).
 */
function applyStatus(pokemon, condition, source = null) {
  if (hasStatus(pokemon)) return false;

  // Ability-based immunity
  if (condition === STATUS.SLEEP &&
      (pokemon.hasAbility?.('Insomnia') || pokemon.hasAbility?.('Vital Spirit'))) return false;
  if (condition === STATUS.PARALYZE && pokemon.hasAbility?.('Limber')) return false;
  if (condition === STATUS.BURN    && pokemon.hasAbility?.('Water Veil')) return false;
  if (condition === STATUS.FROZEN  && pokemon.hasAbility?.('Magma Armor')) return false;
  if ((condition === STATUS.POISON || condition === STATUS.TOXIC) &&
      pokemon.hasAbility?.('Immunity')) return false;

  // Type-based immunity
  if ((condition === STATUS.POISON || condition === STATUS.TOXIC) &&
      ((pokemon.types ?? []).includes(TYPES.POISON) ||
       (pokemon.types ?? []).includes(TYPES.STEEL))) return false;
  if (condition === STATUS.BURN && (pokemon.types ?? []).includes(TYPES.FIRE)) return false;

  pokemon.status[condition] = 1;
  if (condition === STATUS.BURN) pokemon.modifiers.burn = true;

  // Synchronize — pass burn/paralyze/poison/toxic back to the move's user.
  if (source && source !== pokemon && pokemon.hasAbility?.('Synchronize')) {
    const SYNC_CONDITIONS = [STATUS.BURN, STATUS.PARALYZE, STATUS.POISON, STATUS.TOXIC];
    if (SYNC_CONDITIONS.includes(condition)) {
      applyStatus(source, condition, null); // null = no chaining
    }
  }

  return true;
}

const STATUS_MESSAGES = {
  [STATUS.BURN]:     name => `${name} was burned!`,
  [STATUS.PARALYZE]: name => `${name} was paralyzed! It may be unable to move!`,
  [STATUS.POISON]:   name => `${name} was poisoned!`,
  [STATUS.TOXIC]:    name => `${name} was badly poisoned!`,
  [STATUS.FROZEN]:   name => `${name} was frozen solid!`,
  [STATUS.SLEEP]:    name => `${name} fell asleep!`,
};

/**
 * Returns true if the Pokémon's ability blocks an opponent-caused stat reduction.
 * Does NOT block self-inflicted drops (those pass target === 'self').
 */
function isStatDropBlocked(pokemon, stat) {
  if (!pokemon.hasAbility) return false;
  if (pokemon.hasAbility('Clear Body') || pokemon.hasAbility('White Smoke')) return true;
  if (pokemon.hasAbility('Hyper Cutter') && stat === STATS.ATTACK) return true;
  if (pokemon.hasAbility('Keen Eye')     && stat === 'ACCURACY') return true;
  return false;
}

// ─── Effect factories ──────────────────────────────────────────────────────────

/**
 * Creates an effect for STATUS moves — always applies the condition when the move hits.
 * Sleep is set to a random 1–7 turn duration.
 * @param {string} condition - STATUS constant
 * @return {function}
 */
export function primaryStatus(condition) {
  return function onEffect(attacker, defender, info) {
    if (!applyStatus(defender, condition, attacker)) return null;
    if (condition === STATUS.SLEEP) {
      defender.status[condition] = Math.floor(Math.random() * 7) + 1;
    }
    return { message: STATUS_MESSAGES[condition](defender.getName()) };
  };
}

/**
 * Tri Attack: 20% chance to inflict burn, freeze, or paralysis (chosen randomly).
 * @return {function}
 */
export function triAttack() {
  const conditions = [STATUS.BURN, STATUS.FROZEN, STATUS.PARALYZE];
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= 20) return null;
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    if (!applyStatus(defender, condition, attacker)) return null;
    return { message: STATUS_MESSAGES[condition](defender.getName()) };
  };
}

/**
 * Creates a secondary effect — applies condition at given % chance only when the move
 * deals damage (not a STATUS move or a type-immune hit).
 * @param {string} condition - STATUS constant
 * @param {number} chance - percentage (0–100)
 * @return {function}
 */
export function secondaryStatus(condition, chance) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= chance) return null;
    if (!applyStatus(defender, condition, attacker)) return null;
    return { message: STATUS_MESSAGES[condition](defender.getName()) };
  };
}

/**
 * Recoil effect — the attacker takes a fraction of the damage it dealt.
 * @param {number} fraction - e.g. 1/3 for Double-Edge, 1/4 for Take Down
 * @return {function}
 */
export function recoil(fraction) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (attacker.hasAbility?.('Rock Head')) return null;
    const recoilDmg = Math.floor(info.damage * fraction);
    attacker.takeDamage(recoilDmg);
    return { message: `${attacker.getName()} was hurt by recoil!`, recoil: recoilDmg };
  };
}

/**
 * Drain effect — the attacker recovers a fraction of the damage it dealt.
 * @param {number} fraction - e.g. 0.5 for Absorb/Mega Drain/Giga Drain
 * @return {function}
 */
export function drain(fraction) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    const healAmt = Math.floor(info.damage * fraction);
    attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + healAmt);
    return { message: `${defender.getName()} had its energy drained!`, heal: healAmt };
  };
}

/**
 * Flinch effect — the defender cannot act this turn if it hasn't moved yet.
 * Only meaningful when the attacker moves first; BeforeAction's speed ordering
 * ensures the flinch flag is checked before the slower Pokémon acts.
 * @param {number} chance - percentage (0–100)
 * @return {function}
 */
export function flinch(chance) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= chance) return null;
    if (defender.hasAbility?.('Inner Focus')) return null;
    defender.flinched = true;
    return null; // message shown by ApplyActions, not here
  };
}

/**
 * Stat stage change effect — always fires on a STATUS move hit.
 * Use for Growl, Swords Dance, etc. where the stat change IS the move.
 *
 * @param {Array<{target: 'self'|'foe', stat: string, delta: number}>} changes
 * @return {function}
 */
export function stageChange(changes) {
  return function onEffect(attacker, defender, info) {
    const messages = [];
    for (const { target, stat, delta } of changes) {
      const mon = target === 'foe' ? defender : attacker;
      if (typeof mon.applyStageChange !== 'function') continue;
      if (target === 'foe' && delta < 0 && isStatDropBlocked(mon, stat)) {
        messages.push(`${mon.getName()}'s ability prevents stat reductions!`);
        continue;
      }
      const result = mon.applyStageChange(stat, delta);
      if (result?.message) messages.push(result.message);
    }
    return messages.length > 0 ? { message: messages.join(' ') } : null;
  };
}

/**
 * Secondary stat stage change — fires at a given % chance on a damaging move hit.
 * Use for Iron Tail (30% Def drop), Metal Claw (10% Atk raise), etc.
 *
 * @param {number} chance - percentage (0–100)
 * @param {Array<{target: 'self'|'foe', stat: string, delta: number}>} changes
 * @return {function}
 */
export function secondaryStageChange(chance, changes) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= chance) return null;
    const messages = [];
    for (const { target, stat, delta } of changes) {
      const mon = target === 'foe' ? defender : attacker;
      if (typeof mon.applyStageChange !== 'function') continue;
      if (target === 'foe' && delta < 0 && isStatDropBlocked(mon, stat)) {
        messages.push(`${mon.getName()}'s ability prevents stat reductions!`);
        continue;
      }
      const result = mon.applyStageChange(stat, delta);
      if (result?.message) messages.push(result.message);
    }
    return messages.length > 0 ? { message: messages.join(' ') } : null;
  };
}

/**
 * Yawn — the defender grows drowsy and falls asleep at the end of the following turn.
 * Fails if the target already has a primary status condition or is already drowsy.
 * The countdown (yawnCounter) is ticked down in applyEndOfTurnStatus.
 * @return {function}
 */
export function yawn() {
  return function onEffect(attacker, defender, _info) {
    if (hasStatus(defender)) return { message: 'But it failed!' };
    if ((defender.volatileStatus?.yawnCounter ?? 0) > 0) return { message: 'But it failed!' };
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.yawnCounter = 2;
    return { message: `${defender.getName()} grew drowsy!` };
  };
}

/**
 * Wish — restores 50 % of the user's max HP to the active Pokémon in that slot
 * at the end of the following turn. Fails if a wish is already pending.
 * The countdown (wishPending) is ticked down in applyEndOfTurnStatus.
 * @return {function}
 */
export function wish() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.volatileStatus?.wishPending) return { message: 'But it failed!' };
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.wishPending = {
      healAmount: Math.max(1, Math.floor(attacker.maxHp / 2)),
      turnsLeft: 2,
    };
    return { message: `${attacker.getName()} made a wish!` };
  };
}

/**
 * Magic Coat — reflects the next status move aimed at the user back to the attacker.
 * Sets magicCoat on the user; the reflection is handled in BattlePokemon.attack().
 * @return {function}
 */
export function magicCoat() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.magicCoat = true;
    return { message: `${attacker.getName()} shrouded itself with Magic Coat!` };
  };
}

/**
 * Attract — infatuates the defender if they are the opposite gender to the attacker.
 * Fails if either Pokémon is genderless, same gender, or defender is already infatuated.
 * An infatuated Pokémon has a 50% chance each turn to be immobilised by love
 * (checked in ApplyActions pre-attack).
 * @return {function}
 */
export function attract() {
  return function onEffect(attacker, defender, _info) {
    const ag = attacker.gender;
    const dg = defender.gender;
    if (!ag || !dg) return { message: 'But it failed!' };
    if (ag === GENDERS.GENDERLESS || dg === GENDERS.GENDERLESS) return { message: 'But it failed!' };
    if (ag === dg) return { message: 'But it failed!' };
    if (defender.volatileStatus?.infatuated) return { message: 'But it failed!' };
    if (defender.hasAbility?.('Oblivious')) return { message: `${defender.getName()} is too oblivious to fall in love!` };
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.infatuated = true;
    return { message: `${defender.getName()} fell in love!` };
  };
}

/**
 * Rest — the user heals to full HP and falls asleep for exactly 2 turns.
 * Clears any existing primary status condition before applying sleep.
 * Fails if the user is already asleep or already at full HP.
 * @return {function}
 */
export function rest() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.status[STATUS.SLEEP] > 0) return { message: 'But it failed!' };
    if (attacker.currentHp >= attacker.maxHp) return { message: 'But it failed!' };

    // Clear all primary status conditions (including burn modifier).
    for (const key of Object.keys(attacker.status)) {
      attacker.status[key] = 0;
    }
    if (attacker.modifiers) attacker.modifiers.burn = false;

    // Restore to full HP, then sleep for exactly 2 turns.
    attacker.currentHp = attacker.maxHp;
    attacker.status[STATUS.SLEEP] = 2;

    return { message: `${attacker.getName()} slept and became healthy!` };
  };
}

/**
 * Encore — forces the defender to repeat their last move for 2–6 turns.
 * Fails if the defender has no last move, used Encore last, or the last move has 0 PP.
 * @return {function}
 */
export function encore() {
  return function onEffect(attacker, defender, _info) {
    const last = defender.lastUsedMove;
    if (!last) return { message: 'But it failed!' };
    if (last.name.toLowerCase() === 'encore') return { message: 'But it failed!' };
    if (last.pp.current === 0) return { message: 'But it failed!' };
    if (defender.volatileStatus?.encored) return { message: 'But it failed!' };
    const turnsLeft = Math.floor(Math.random() * 5) + 2; // 2–6 turns
    defender.volatileStatus.encored = { move: last, turnsLeft };
    return { message: `${defender.getName()} got an Encore!` };
  };
}

/**
 * Disable — randomly disables one of the defender's moves that has PP remaining.
 * The disabled move cannot be selected for 2–8 turns.
 * Fails if the defender has no moves with PP, or already has a move disabled.
 * @return {function}
 */
export function disable() {
  return function onEffect(_attacker, defender, _info) {
    if (defender.volatileStatus?.disabledMove) {
      return { message: 'But it failed!' };
    }
    const usable = (defender.getMoves?.() ?? []).filter(m => m.pp.current > 0);
    if (usable.length === 0) return { message: 'But it failed!' };
    const move = usable[Math.floor(Math.random() * usable.length)];
    const turnsLeft = Math.floor(Math.random() * 7) + 2; // 2–8 turns
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.disabledMove = { move, turnsLeft };
    return { message: `${defender.getName()}'s ${move.name} was disabled!` };
  };
}

/**
 * Baton Pass — signals the battle scene to trigger an immediate forced switch.
 * The battle scene is responsible for transferring stat stages and leech seed
 * from the outgoing Pokémon to the incoming one.
 * @return {function}
 */
export function batonPass() {
  return function onEffect(_attacker, _defender, _info) {
    return { batonPass: true };
  };
}

/**
 * Leech Seed — seeds the defender; seeded Pokémon lose 1/8 max HP per turn,
 * which is transferred to the opposing Pokémon. Applied by applyEndOfTurnStatus.
 * Has no effect if the defender is already seeded.
 * @return {function}
 */
export function leechSeed() {
  return function onEffect(attacker, defender, _info) {
    if (defender.volatileStatus?.leechSeed) {
      return { message: `${defender.getName()} is already seeded!` };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.leechSeed = true;
    return { message: `${defender.getName()} was seeded!` };
  };
}

/**
 * Weather — sets a weather condition on the field for 5 turns.
 * Returns a signal; ApplyActions owns the weather state.
 * @param {'rain'|'sun'|'sandstorm'|'hail'} type
 * @return {function}
 */
export function setWeather(type) {
  return function onEffect(_attacker, _defender, _info) {
    return { setWeather: type };
  };
}

/**
 * Trap — binds the defender for 2–5 turns, dealing 1/16 max HP per turn.
 * The trapped Pokémon cannot switch out. Condition cleared by applyEndOfTurnStatus.
 * Fails if the defender is already trapped.
 * @return {function}
 */
export function trap() {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (defender.volatileStatus?.trapped) return null;
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.trapped = {
      sourceName: attacker.getName(),
      turnsLeft: Math.floor(Math.random() * 4) + 2,
    };
    return { message: `${defender.getName()} was trapped!` };
  };
}

/**
 * Light Screen — raises a screen on the attacker's side that halves incoming
 * special damage for 5 turns. Returns a signal; ApplyActions owns the state.
 * @return {function}
 */
export function lightScreen() {
  return function onEffect(_attacker, _defender, _info) {
    return { lightScreen: true };
  };
}

/**
 * Reflect — raises a screen on the attacker's side that halves incoming
 * physical damage for 5 turns. Returns a signal; ApplyActions owns the state.
 * @return {function}
 */
export function reflect() {
  return function onEffect(_attacker, _defender, _info) {
    return { reflect: true };
  };
}

/**
 * Spikes — lays one layer of spikes on the defender's side (max 3).
 * Returns a signal; ApplyActions owns the hazard state and applies damage on switch-in.
 * @return {function}
 */
export function spikes() {
  return function onEffect(_attacker, _defender, _info) {
    return { setHazard: 'spikes' };
  };
}

/**
 * Toxic Spikes — lays one layer of toxic spikes on the defender's side (max 2).
 * 1 layer poisons; 2 layers badly poison. Absorbed by Poison-types switching in.
 * Returns a signal; ApplyActions owns the hazard state and applies status on switch-in.
 * @return {function}
 */
export function toxicSpikes() {
  return function onEffect(_attacker, _defender, _info) {
    return { setHazard: 'toxicSpikes' };
  };
}

/**
 * Stealth Rock — places a rock hazard on the defender's side (one instance).
 * Damages switch-ins based on Rock-type effectiveness against the incoming Pokémon.
 * Returns a signal; ApplyActions owns the hazard state and applies damage on switch-in.
 * @return {function}
 */
export function stealthRock() {
  return function onEffect(_attacker, _defender, _info) {
    return { setHazard: 'stealthRock' };
  };
}

/**
 * Confuse — sets confusedTurns on the defender (2–5 turns).
 * Fails if the defender is already confused.
 * @return {function}
 */
export function confuse() {
  return function onEffect(_attacker, defender, _info) {
    if (defender.hasAbility?.('Own Tempo')) return { message: `${defender.getName()}'s Own Tempo prevents confusion!` };
    if ((defender.volatileStatus?.confusedTurns ?? 0) > 0) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.confusedTurns = Math.floor(Math.random() * 4) + 2;
    return { message: `${defender.getName()} became confused!` };
  };
}

/**
 * Self-Destruct / Explosion — the user faints immediately after attacking.
 * Called via onEffect so the defender already has the damage applied.
 * @return {function}
 */
export function selfDestruct() {
  return function onEffect(attacker, _defender, _info) {
    attacker.takeDamage(attacker.currentHp);
    return { message: `${attacker.getName()} fainted!` };
  };
}

/**
 * Heal HP — restores a fraction of the user's max HP.
 * Fails if the user is already at full HP.
 * Used by Recover, Soft-Boiled, Milk Drink, Slack Off.
 * @param {number} fraction - e.g. 0.5 for 50%
 * @return {function}
 */
export function healHp(fraction) {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.currentHp >= attacker.maxHp) {
      return { message: 'But it failed!' };
    }
    const healAmount = Math.max(1, Math.floor(attacker.maxHp * fraction));
    attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + healAmount);
    return { message: `${attacker.getName()} recovered HP!` };
  };
}

/**
 * Refresh — cures the user's burn, poison, or paralysis.
 * Fails if the user has no curable non-sleep status condition.
 * @return {function}
 */
export function refresh() {
  return function onEffect(attacker, _defender, _info) {
    const CURABLE_LABELS = {
      [STATUS.BURN]:     'burn',
      [STATUS.POISON]:   'poison',
      [STATUS.TOXIC]:    'poison',
      [STATUS.PARALYZE]: 'paralysis',
    };
    const cured = Object.keys(CURABLE_LABELS).find(s => (attacker.status?.[s] ?? 0) > 0);
    if (!cured) return { message: 'But it failed!' };
    attacker.status[cured] = 0;
    if (cured === STATUS.BURN && attacker.modifiers) attacker.modifiers.burn = false;
    return { message: `${attacker.getName()} cured its ${CURABLE_LABELS[cured]}!` };
  };
}

/**
 * Aromatherapy / Heal Bell — cures all primary status conditions for every party member.
 * Requires attacker.team to be set (by Team.js); falls back to curing the user only.
 * @return {function}
 */
export function aromatherapy() {
  return function onEffect(attacker, _defender, _info) {
    const members = attacker.team?.pokemon ?? [attacker];
    for (const mon of members) {
      for (const s of Object.keys(mon.status || {})) {
        if (mon.status[s] > 0) mon.status[s] = 0;
      }
      if (mon.modifiers) mon.modifiers.burn = false;
    }
    return { message: `${attacker.getName()} healed the team's status conditions!` };
  };
}

/**
 * Weather-conditional healing — heals 2/3 max HP in sun, 1/4 in rain/sandstorm/hail,
 * 1/2 otherwise. Reads info.weather.type (set by Pokemon.attack() before calling onEffect).
 * Fails if the user is already at full HP.
 * Used by Morning Sun, Synthesis, Moonlight.
 * @return {function}
 */
export function weatherHeal() {
  return function onEffect(attacker, _defender, info) {
    if (attacker.currentHp >= attacker.maxHp) return { message: 'But it failed!' };
    const w = info.weather?.type;
    let fraction;
    if (w === 'sun')                                            fraction = 2 / 3;
    else if (w === 'rain' || w === 'sandstorm' || w === 'hail') fraction = 1 / 4;
    else                                                        fraction = 1 / 2;
    const healAmount = Math.max(1, Math.floor(attacker.maxHp * fraction));
    attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + healAmount);
    return { message: `${attacker.getName()} recovered HP!` };
  };
}

/**
 * Stockpile — stores energy up to 3 times, raising Defense and Special Defense by 1 each use.
 * Fails when already at 3 stocks.
 * @return {function}
 */
export function stockpile() {
  return function onEffect(attacker, _defender, _info) {
    const count = attacker.volatileStatus?.stockpileCount ?? 0;
    if (count >= 3) return { message: 'But it failed!' };
    if (attacker.volatileStatus) attacker.volatileStatus.stockpileCount = count + 1;
    const defMsg = attacker.applyStageChange(STATS.DEFENSE, 1);
    const spdMsg = attacker.applyStageChange(STATS.SPECIAL_DEFENSE, 1);
    const newCount = count + 1;
    const parts = [`${attacker.getName()} stocked up! (${newCount})`, defMsg?.message, spdMsg?.message].filter(Boolean);
    return { message: parts.join(' ') };
  };
}

/**
 * Swallow — heals 25/50/100% max HP based on stockpile count (1/2/3).
 * Resets stockpile count to 0 and reverses the Defense/Special Defense boosts.
 * Fails if stockpile count is 0.
 * @return {function}
 */
export function swallow() {
  return function onEffect(attacker, _defender, _info) {
    const count = attacker.volatileStatus?.stockpileCount ?? 0;
    if (count === 0) return { message: 'But it failed!' };
    const FRACTIONS = [0, 0.25, 0.5, 1.0];
    const healAmount = Math.max(1, Math.floor(attacker.maxHp * FRACTIONS[count]));
    attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + healAmount);
    const defMsg = attacker.applyStageChange(STATS.DEFENSE, -count);
    const spdMsg = attacker.applyStageChange(STATS.SPECIAL_DEFENSE, -count);
    if (attacker.volatileStatus) attacker.volatileStatus.stockpileCount = 0;
    const parts = [`${attacker.getName()} swallowed its stockpile!`, defMsg?.message, spdMsg?.message].filter(Boolean);
    return { message: parts.join(' ') };
  };
}

/**
 * Spit Up secondary effect — reverses the Defense/Special Defense boosts from Stockpile.
 * Reads info.stockpileConsumed (set by the spitUp() onAttack override).
 * @return {function}
 */
export function spitUpEffect() {
  return function onEffect(attacker, _defender, info) {
    if (!info.stockpileConsumed) return null;
    const count = info.stockpileConsumed;
    const defMsg = attacker.applyStageChange(STATS.DEFENSE, -count);
    const spdMsg = attacker.applyStageChange(STATS.SPECIAL_DEFENSE, -count);
    const parts = [defMsg?.message, spdMsg?.message].filter(Boolean);
    return parts.length > 0 ? { message: parts.join(' ') } : null;
  };
}

/**
 * Ingrain — roots the user in the ground; heals 1/16 max HP per turn via EOT handler.
 * Fails if the user is already ingrained.
 * The EOT healing is applied by applyEndOfTurnStatus when volatileStatus.ingrained is true.
 * @return {function}
 */
export function ingrain() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.volatileStatus?.ingrained) {
      return { message: 'But it failed!' };
    }
    if (attacker.volatileStatus) attacker.volatileStatus.ingrained = true;
    return { message: `${attacker.getName()} planted its roots!` };
  };
}

/**
 * Memento — the user faints; the target's Attack and Special Attack each drop by 2 stages.
 * @return {function}
 */
export function memento() {
  return function onEffect(attacker, defender, _info) {
    attacker.takeDamage(attacker.currentHp);
    const msg1 = defender.applyStageChange(STATS.ATTACK, -2);
    const msg2 = defender.applyStageChange(STATS.SPECIAL_ATTACK, -2);
    const parts = [`${attacker.getName()} fainted!`, msg1?.message, msg2?.message].filter(Boolean);
    return { message: parts.join(' ') };
  };
}

/**
 * Secondary confuse — fires at a given % chance on a damaging hit.
 * Used by Dynamic Punch (100%).
 * @param {number} chance - percentage (0–100)
 * @return {function}
 */
export function secondaryConfuse(chance) {
  const confuseEffect = confuse();
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= chance) return null;
    return confuseEffect(attacker, defender, info);
  };
}

/**
 * Confuse with boost — applies a stat stage change AND confuses the defender.
 * Used by Swagger (+2 Atk foe) and Flatter (+1 SpAtk foe).
 * @param {Array<{target: 'self'|'foe', stat: string, delta: number}>} changes
 * @return {function}
 */
export function confuseWithBoost(changes) {
  const boost = stageChange(changes);
  const confuseEffect = confuse();
  return function onEffect(attacker, defender, info) {
    const boostResult   = boost(attacker, defender, info);
    const confuseResult = confuseEffect(attacker, defender, info);
    const messages = [boostResult?.message, confuseResult?.message].filter(Boolean);
    return messages.length > 0 ? { message: messages.join(' ') } : null;
  };
}

/**
 * Raises all of the attacker's stats by +1 at a given % chance.
 * Used by Ancient Power, Silver Wind, and Ominous Wind.
 *
 * @param {number} chance - percentage (0–100)
 * @return {function}
 */
export function omniBoost(chance) {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (Math.random() * 100 >= chance) return null;
    const boostStats = [STATS.ATTACK, STATS.DEFENSE, STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED];
    const messages = [];
    for (const stat of boostStats) {
      if (typeof attacker.applyStageChange !== 'function') break;
      const result = attacker.applyStageChange(stat, +1);
      if (result?.message) messages.push(result.message);
    }
    return messages.length > 0 ? { message: messages.join(' ') } : null;
  };
}

// Shorthand helpers.
const self = stat => delta => ({ target: 'self', stat, delta });
const foe  = stat => delta => ({ target: 'foe',  stat, delta });

const S = STATS;   // Attack / Defense / Sp.Atk / Sp.Def / Speed

/**
 * Haze — resets all stat stages to 0 for both Pokémon.
 * @return {function}
 */
export function haze() {
  return function onEffect(attacker, defender, _info) {
    const STAGE_STATS = [
      STATS.ATTACK, STATS.DEFENSE, STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED,
    ];
    const EXTRA = ['ACCURACY', 'EVASION'];
    const allStats = [...STAGE_STATS, ...EXTRA];
    for (const mon of [attacker, defender]) {
      for (const stat of allStats) {
        const current = mon.stages?.[stat] ?? 0;
        if (current !== 0 && typeof mon.applyStageChange === 'function') {
          mon.applyStageChange(stat, -current);
        }
      }
    }
    return { message: 'All stat changes were eliminated!' };
  };
}

/**
 * Psych Up — copies the defender's stat stages to the attacker.
 * @return {function}
 */
export function psychUp() {
  return function onEffect(attacker, defender, _info) {
    const STAGE_STATS = [
      STATS.ATTACK, STATS.DEFENSE, STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED,
    ];
    const EXTRA = ['ACCURACY', 'EVASION'];
    const allStats = [...STAGE_STATS, ...EXTRA];
    for (const stat of allStats) {
      const targetStage  = defender.stages?.[stat] ?? 0;
      const currentStage = attacker.stages?.[stat] ?? 0;
      const delta = targetStage - currentStage;
      if (delta !== 0 && typeof attacker.applyStageChange === 'function') {
        attacker.applyStageChange(stat, delta);
      }
    }
    return { message: `${attacker.getName()} psyched itself up!` };
  };
}

/**
 * Conversion — changes the user's type to match the type of its first move.
 * @return {function}
 */
export function conversion() {
  return function onEffect(attacker, _defender, _info) {
    const firstMove = attacker.moves?.[0];
    if (!firstMove?.type) return { message: 'But it failed!' };
    if (!attacker.types) attacker.types = [];
    attacker.types[0] = firstMove.type;
    if (attacker.types.length > 1) attacker.types.length = 1;
    return { message: `${attacker.getName()} transformed its type!` };
  };
}

/**
 * Nightmare — sleeping defender loses 1/4 max HP per turn via EOT.
 * Fails if the defender is not asleep or already has nightmare.
 * @return {function}
 */
export function nightmare_effect() {
  return function onEffect(_attacker, defender, _info) {
    if ((defender.status?.[STATUS.SLEEP] ?? 0) === 0) {
      return { message: 'But it failed!' };
    }
    if (defender.volatileStatus?.nightmare) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.nightmare = true;
    return { message: `${defender.getName()} began having a nightmare!` };
  };
}

/**
 * Curse — for non-Ghost types: -1 Speed, +1 Atk, +1 Def on self.
 * For Ghost types: pays 50% HP to curse the target.
 * @return {function}
 */
export function curseEffect() {
  return function onEffect(attacker, defender, _info) {
    const isGhost = (attacker.types ?? []).includes('GHOST') || (attacker.types ?? []).includes('Ghost');
    if (isGhost) {
      const cost = Math.max(1, Math.floor(attacker.maxHp / 2));
      attacker.takeDamage(cost);
      if (!defender.volatileStatus) defender.volatileStatus = {};
      defender.volatileStatus.cursed = true;
      return { message: `${attacker.getName()} cut its own HP and laid a curse on ${defender.getName()}!` };
    } else {
      const speedMsg = attacker.applyStageChange?.(STATS.SPEED, -1);
      const atkMsg   = attacker.applyStageChange?.(STATS.ATTACK, +1);
      const defMsg   = attacker.applyStageChange?.(STATS.DEFENSE, +1);
      const parts = [speedMsg?.message, atkMsg?.message, defMsg?.message].filter(Boolean);
      return parts.length > 0 ? { message: parts.join(' ') } : { message: `${attacker.getName()} grew sluggish!` };
    }
  };
}

/**
 * Focus Energy — raises the user's critical-hit rate.
 * Fails if the user already has Focus Energy active.
 * @return {function}
 */
export function focusEnergy() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.volatileStatus?.focusEnergy) {
      return { message: 'But it failed!' };
    }
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.focusEnergy = true;
    return { message: `${attacker.getName()} is getting pumped!` };
  };
}

/**
 * Perish Song — both Pokémon faint after 3 turns unless they switch out.
 * Fails if both already have perish song active.
 * @return {function}
 */
export function perishSong() {
  return function onEffect(attacker, defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    if (!defender.volatileStatus) defender.volatileStatus = {};
    if (attacker.volatileStatus.perishSongCount > 0 && defender.volatileStatus.perishSongCount > 0) {
      return { message: 'But it failed!' };
    }
    if (!attacker.volatileStatus.perishSongCount) attacker.volatileStatus.perishSongCount = 4;
    if (!defender.volatileStatus.perishSongCount) defender.volatileStatus.perishSongCount = 4;
    return { message: 'Both Pokémon heard the perish song and will faint in 3 turns!' };
  };
}

/**
 * Spite — reduces the last PP used by the defender's last move by 4.
 * @return {function}
 */
export function spiteEffect() {
  return function onEffect(_attacker, defender, _info) {
    const last = defender.lastUsedMove;
    if (!last) return { message: 'But it failed!' };
    if ((last.pp?.current ?? 0) === 0) return { message: 'But it failed!' };
    const reduction = Math.min(4, last.pp.current);
    last.pp.current -= reduction;
    return { message: `${defender.getName()}'s ${last.name} was reduced by ${reduction} PP!` };
  };
}

/**
 * Taunt — prevents the defender from using status moves for 3 turns.
 * @return {function}
 */
export function taunt() {
  return function onEffect(_attacker, defender, _info) {
    if ((defender.volatileStatus?.taunted ?? 0) > 0) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.taunted = 3;
    return { message: `${defender.getName()} fell for the taunt!` };
  };
}

/**
 * Torment — prevents the defender from using the same move twice in a row.
 * @return {function}
 */
export function torment() {
  return function onEffect(_attacker, defender, _info) {
    if (defender.volatileStatus?.tormented) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.tormented = true;
    return { message: `${defender.getName()} was subjected to torment!` };
  };
}

/**
 * Identified — Foresight / Odor Sleuth.
 * Makes the defender lose Ghost-type immunity to Normal and Fighting.
 * @return {function}
 */
export function identified() {
  return function onEffect(_attacker, defender, _info) {
    if (defender.volatileStatus?.identified) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.identified = true;
    return { message: `${defender.getName()} was identified!` };
  };
}

/**
 * Lock-On / Mind Reader — next attack by the user will always hit.
 * @return {function}
 */
export function lockOn() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.lockedOn = true;
    return { message: `${attacker.getName()} took aim!` };
  };
}

/**
 * Charge — raises the user's Sp. Def by 1 and doubles the power of the next Electric move.
 * @return {function}
 */
export function chargeEffect() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.charged = true;
    const spdefMsg = attacker.applyStageChange?.(STATS.SPECIAL_DEFENSE, +1);
    const parts = [`${attacker.getName()} began charging power!`, spdefMsg?.message].filter(Boolean);
    return { message: parts.join(' ') };
  };
}

/**
 * Rapid Spin — clears the user's trapping bind if the move deals damage.
 * @return {function}
 */
export function rapidSpin() {
  return function onEffect(attacker, _defender, info) {
    if (info.damage === 0) return null;
    let freed = false;
    if (attacker.volatileStatus?.trapped) {
      attacker.volatileStatus.trapped = null;
      freed = true;
    }
    const message = freed ? `${attacker.getName()} spun free!` : null;
    return { rapidSpinClear: true, ...(message ? { message } : {}) };
  };
}

/**
 * Trap (No Escape) — prevents the defender from switching out.
 * Used by Block, Spider Web, Mean Look. No turn limit or HP damage.
 * @param {string} moveName - Display name for messages
 * @return {function}
 */
export function trapNoEscape(moveName) {
  return function onEffect(attacker, defender, _info) {
    if (defender.volatileStatus?.trapped) {
      return { message: 'But it failed!' };
    }
    if (!defender.volatileStatus) defender.volatileStatus = {};
    defender.volatileStatus.trapped = {
      sourceName: moveName,
      turnsLeft: 9999,
      noDamage: true,
    };
    return { message: `${defender.getName()} can't escape!` };
  };
}

/**
 * Mist — signals ApplyActions to set mist protection on the attacker's side.
 * @return {function}
 */
export function mist() {
  return function onEffect(_attacker, _defender, _info) {
    return { setMist: true };
  };
}

/**
 * Safeguard — signals ApplyActions to set safeguard on the attacker's side.
 * @return {function}
 */
export function safeguard() {
  return function onEffect(_attacker, _defender, _info) {
    return { setSafeguard: true };
  };
}

/**
 * Snatch — sets a flag so the next beneficial status move aimed at the user is stolen.
 * @return {function}
 */
export function snatch_effect() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.snatching = true;
    return { message: `${attacker.getName()} is waiting for a target!` };
  };
}

/**
 * Smelling Salts secondary effect — cures the target's paralysis after dealing damage.
 * Only fires if curedParalysis is set by the smellingSalts() override.
 * @return {function}
 */
export function smellingSaltsEffect() {
  return function onEffect(attacker, defender, info) {
    if (info.damage === 0) return null;
    if (!info.curedParalysis) return null;
    defender.status[STATUS.PARALYZE] = 0;
    return { message: `${defender.getName()} was cured of paralysis!` };
  };
}

/**
 * Force Switch (Roar / Whirlwind) — signals ApplyActions to force the target to switch to
 * a random non-fainted party member, resetting its stat stages and volatile status.
 * @return {function}
 */
export function forceSwitchEffect() {
  return function onEffect(_attacker, _defender, _info) {
    return { forceSwitch: true };
  };
}

/**
 * Mimic — copies the target's last-used move into the user's Mimic slot for the rest of the
 * battle (5 PP). Fails if the target has not yet used a move.
 * `this` is the Mimic Move instance (used to locate the slot in the user's moveset).
 * @return {function}
 */
export function mimicEffect() {
  return function onEffect(attacker, defender, _info) {
    const lastMove = defender.lastUsedMove;
    if (!lastMove) return { message: 'But it failed!' };
    const moves = (typeof attacker.getMoves === 'function') ? attacker.getMoves() : attacker.moves;
    if (!moves) return { message: 'But it failed!' };
    const idx = moves.indexOf(this); // locate THIS (Mimic) in the moveset
    if (idx === -1) return { message: 'But it failed!' };
    moves[idx] = { ...lastMove, pp: { max: 5, current: 5 } };
    return { message: `${attacker.getName()} learned ${lastMove.name}!` };
  };
}

/**
 * Sketch — permanently replaces the Sketch slot with the target's last-used move (full PP).
 * Unlike Mimic, the copied PP equals the move's own max.
 * @return {function}
 */
export function sketchEffect() {
  return function onEffect(attacker, defender, _info) {
    const lastMove = defender.lastUsedMove;
    if (!lastMove) return { message: 'But it failed!' };
    const moves = (typeof attacker.getMoves === 'function') ? attacker.getMoves() : attacker.moves;
    if (!moves) return { message: 'But it failed!' };
    const idx = moves.indexOf(this);
    if (idx === -1) return { message: 'But it failed!' };
    const maxPP = lastMove.pp?.max ?? 10;
    moves[idx] = { ...lastMove, pp: { max: maxPP, current: maxPP } };
    return { message: `${attacker.getName()} sketched ${lastMove.name}!` };
  };
}

/**
 * Uproar — like Rampage, but no confusion at the end. Also wakes all sleepers at EOT.
 * Returns `{ startUproar: N }` on first hit; ApplyActions locks the user in for N more turns.
 * @return {function}
 */
export function uproarEffect() {
  return function onEffect(attacker, _defender, info) {
    if (info.damage === 0) return null;
    if (attacker.volatileStatus?.uproaring) return null;
    const turnsLeft = Math.floor(Math.random() * 2) + 1;
    return { startUproar: turnsLeft };
  };
}

/**
 * Bide — user spends 1 wait turn absorbing damage, then releases 2× accumulated damage.
 * Sets volatileStatus.biding on the first use; ApplyActions handles continuation and release.
 * @return {function}
 */
export function bideSetup() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    if (attacker.volatileStatus.biding) return { message: 'But it failed!' };
    attacker.volatileStatus.biding = { damageAccumulated: 0, turnsLeft: 1 };
    return { message: `${attacker.getName()} is storing energy!` };
  };
}

/**
 * Transform — copies the target's types, moves (5 PP each), stat stages, and combat stats.
 * The user's HP and HP-derived stats are preserved.
 * @return {function}
 */
export function transformEffect() {
  return function onEffect(attacker, defender, _info) {
    // Copy types
    attacker.types = [...(defender.types ?? [])];
    // Copy moves with 5 PP each
    const defMoves = (typeof defender.getMoves === 'function' ? defender.getMoves() : defender.moves) ?? [];
    attacker.moves = defMoves.map(m => ({ ...m, pp: { max: 5, current: 5 } }));
    // Copy stat stages
    if (defender.stages && attacker.stages) {
      Object.assign(attacker.stages, defender.stages);
    }
    // Copy combat stats, preserving the user's HP
    if (defender.stats && attacker.stats) {
      for (const [key, val] of Object.entries(defender.stats)) {
        if (key !== STATS.HP) attacker.stats[key] = val;
      }
    }
    // Update base stats so subsequent stage changes use the correct baseline
    if (attacker._baseStats && defender._baseStats) {
      attacker._baseStats = { ...defender._baseStats };
    }
    return { message: `${attacker.getName()} transformed into ${defender.getName()}!` };
  };
}

/**
 * Future Sight message — shown when the move is used; the actual damage is handled by
 * the `futureAttackSetup` onAttack override which stores pending damage on fieldState.
 * @return {function}
 */
/**
 * Conversion 2 — user changes type to one that resists the last attack type that hit it.
 * Fails if the user took no damage this turn or no resisting type exists.
 * Returns a signal `{ conversion2: lastType }` for ApplyActions to resolve
 * (type chart lookup requires generation context not available here).
 * @return {function}
 */
export function conversion2Effect() {
  return function onEffect(attacker, _defender, _info) {
    const lastType = attacker._lastReceivedDamage?.type;
    if (!lastType) return { message: 'But it failed!' };
    return { conversion2: lastType };
  };
}

/**
 * Skill Swap — swaps the user's ability with the target's ability.
 * Signals { skillSwap: true }; the actual swap is handled in ApplyActions.
 * @return {function}
 */
export function skillSwapEffect() {
  return function onEffect(attacker, defender, _info) {
    if (!attacker.ability?.name || !defender.ability?.name) return { message: 'But it failed!' };
    return { skillSwap: true };
  };
}

/**
 * Role Play — the user copies the target's ability.
 * Signals { rolePlay: true }; the actual copy is handled in ApplyActions.
 * @return {function}
 */
export function rolePlayEffect() {
  return function onEffect(attacker, defender, _info) {
    if (!defender.ability?.name) return { message: 'But it failed!' };
    if (defender.ability.name.toLowerCase() === 'wonder guard') return { message: 'But it failed!' };
    return { rolePlay: true };
  };
}

export function futureSightMessage() {
  return function onEffect(attacker, _defender, _info) {
    return { message: `${attacker.getName()} foresaw an attack!` };
  };
}

/**
 * Doom Desire message — analogous to futureSightMessage for the Jirachi move.
 * @return {function}
 */
export function doomDesireMessage() {
  return function onEffect(attacker, _defender, _info) {
    return { message: `${attacker.getName()} wished for a doom-filled future!` };
  };
}

/**
 * Protect / Detect — blocks all damage and effects targeted at the user for one turn.
 * Consecutive uses have a decreasing chance of success (⅓ per prior consecutive use).
 * Sets volatileStatus.protected; the incoming-attack block is in ApplyActions pre-attack.
 * @return {function}
 */
export function protectEffect() {
  return function onEffect(attacker, _defender, _info) {
    const count = attacker.volatileStatus?.protectCount ?? 0;
    if (count > 0) {
      const chance = 1 / Math.pow(3, count);
      if (Math.random() >= chance) return { message: 'But it failed!' };
    }
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.protected = true;
    attacker.volatileStatus.protectCount = count + 1;
    return {}; // Suppress the generic "no effect" message; the block shows on the opponent's turn.
  };
}

/**
 * Endure — user survives any hit this turn with exactly 1 HP.
 * Shares the consecutive-use counter with Protect/Detect.
 * The 1-HP survival intercept is in Pokemon.attack/attackLocked/attackMultiHit.
 * @return {function}
 */
export function endureEffect() {
  return function onEffect(attacker, _defender, _info) {
    const count = attacker.volatileStatus?.protectCount ?? 0;
    if (count > 0) {
      const chance = 1 / Math.pow(3, count);
      if (Math.random() >= chance) return { message: 'But it failed!' };
    }
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.enduring = true;
    attacker.volatileStatus.protectCount = count + 1;
    return { message: `${attacker.getName()} braced itself!` };
  };
}

/**
 * Teleport — fails in trainer battles; used only to escape wild battles.
 * In the absence of a wild-battle flag, always fails.
 * @return {function}
 */
export function teleportFail() {
  return function onEffect(_attacker, _defender, _info) {
    return { message: 'But it failed!' };
  };
}

/**
 * Rampage — locks the user into this move for 2–3 turns, then confuses them.
 * The first turn sets the rampage. The engine (ApplyActions) forces continuation
 * and applies confusion when the lock expires.
 * @return {function}
 */
export function rampage() {
  return function onEffect(attacker, _defender, info) {
    if (info.damage === 0) return null;
    if (attacker.volatileStatus?.rampaging) return null;
    const turnsLeft = Math.floor(Math.random() * 2) + 1; // 1–2 more turns after this one
    return { startRampage: turnsLeft };
  };
}

/**
 * Substitute — pays 25 % of max HP to create a proxy that absorbs incoming damage.
 * Fails if already has a substitute, or HP is too low.
 * The substitute intercept is handled in BattlePokemon.attack/attackLocked/attackMultiHit.
 * @return {function}
 */
export function substitute() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.volatileStatus?.substitute) return { message: 'But it failed!' };
    const cost = Math.floor(attacker.maxHp / 4);
    if (attacker.currentHp <= cost) return { message: 'But it failed!' };
    attacker.takeDamage(cost);
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.substitute = { hp: cost };
    return { message: `${attacker.getName()} made a substitute!` };
  };
}

/**
 * Destiny Bond — if the user is KO'd by the opponent's next attack, the opponent
 * also faints. Checked in ApplyActions after the attack resolves.
 * @return {function}
 */
export function destinyBond() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.destinyBond = true;
    return { message: `${attacker.getName()} is trying to take its foe down with it!` };
  };
}

/**
 * Imprison — seals any moves that both Pokémon share, preventing the opponent from
 * using them. Fails if already imprisoning. Checked in ApplyActions pre-attack.
 * @return {function}
 */
export function imprison() {
  return function onEffect(attacker, _defender, _info) {
    if (attacker.volatileStatus?.imprisoning) return { message: 'But it failed!' };
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.imprisoning = true;
    return { message: `${attacker.getName()} sealed the opponent's moves!` };
  };
}

/**
 * Grudge — if the user is KO'd by the opponent's next attack, that move's PP is
 * reduced to 0. Checked in ApplyActions after the attack resolves.
 * @return {function}
 */
export function grudge() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.volatileStatus) attacker.volatileStatus = {};
    attacker.volatileStatus.grudge = true;
    return { message: `${attacker.getName()} placed a grudge on the foe!` };
  };
}

export function theftEffect() {
  return function onEffect(attacker, defender, info) {
    if ((info.damage ?? 0) <= 0) return null;
    if (attacker.heldItem) return null;
    if (!defender.heldItem) return null;
    const stolen = defender.heldItem;
    defender.heldItem = null;
    attacker.heldItem = stolen;
    return { message: `${attacker.getName()} stole ${defender.getName()}'s ${stolen.name}!` };
  };
}

export function knockOffEffect() {
  return function onEffect(attacker, defender, info) {
    if ((info.damage ?? 0) <= 0) return null;
    if (!defender.heldItem) return null;
    const itemName = defender.heldItem.name;
    defender.heldItem = null;
    return { message: `${attacker.getName()} knocked off ${defender.getName()}'s ${itemName}!` };
  };
}

export function recycleEffect() {
  return function onEffect(attacker, _defender, _info) {
    if (!attacker.consumedItem) return { message: 'But it failed!' };
    attacker.heldItem = attacker.consumedItem;
    attacker.consumedItem = null;
    return { message: `${attacker.getName()} recycled its ${attacker.heldItem.name}!` };
  };
}

export function trickEffect() {
  return function onEffect(attacker, defender, _info) {
    if (!attacker.heldItem && !defender.heldItem) return { message: 'But it failed!' };
    const temp = attacker.heldItem;
    attacker.heldItem = defender.heldItem;
    defender.heldItem = temp;
    return { message: `${attacker.getName()} swapped items with ${defender.getName()}!` };
  };
}

// ─── Registry ─────────────────────────────────────────────────────────────────

/**
 * Maps lowercase move name → onEffect(attacker, defender, info) function.
 *
 * onEffect is called after the move's damage is applied. It should:
 *   - Modify pokemon state directly (e.g. defender.status, defender.modifiers)
 *   - Return { message: string } on success, or null if the effect did not apply.
 *
 * @type {Object.<string, function>}
 */
export const MOVE_EFFECTS = {
  // ── Weather ────────────────────────────────────────────────────────────────
  'rain dance':    setWeather('rain'),
  'sunny day':     setWeather('sun'),
  'sandstorm':     setWeather('sandstorm'),
  'hail':          setWeather('hail'),

  // ── Trapping moves ─────────────────────────────────────────────────────────
  'wrap':          trap(),
  'bind':          trap(),
  'fire spin':     trap(),
  'clamp':         trap(),
  'whirlpool':     trap(),
  'sand tomb':     trap(),
  'magma storm':   trap(),

  // ── Field-side screens ─────────────────────────────────────────────────────
  'light screen':  lightScreen(),
  'reflect':       reflect(),

  // ── Entry hazards ──────────────────────────────────────────────────────────
  'spikes':        spikes(),
  'toxic spikes':  toxicSpikes(),
  'stealth rock':  stealthRock(),

  // ── Healing ────────────────────────────────────────────────────────────────
  'recover':       healHp(0.5),
  'soft-boiled':   healHp(0.5),
  'milk drink':    healHp(0.5),
  'slack off':     healHp(0.5),
  'morning sun':   weatherHeal(),
  'synthesis':     weatherHeal(),
  'moonlight':     weatherHeal(),
  'refresh':       refresh(),
  'aromatherapy':  aromatherapy(),
  'heal bell':     aromatherapy(),
  'ingrain':       ingrain(),

  // ── Stockpile cycle ───────────────────────────────────────────────────────
  'stockpile':     stockpile(),
  'swallow':       swallow(),

  // ── Self-KO ─────────────────────────────────────────────────────────────────
  'self-destruct': selfDestruct(),
  'explosion':     selfDestruct(),
  'memento':       memento(),

  // ── Self-targeting / delayed effects ─────────────────────────────────────────
  'rest':          rest(),
  'wish':          wish(),
  'magic coat':    magicCoat(),

  // ── Volatile status moves ──────────────────────────────────────────────────── (continued)
  'yawn':          yawn(),
  'attract':       attract(),

  // ── Volatile status moves ───────────────────────────────────────────────────
  'encore':        encore(),
  'leech seed':    leechSeed(),
  'baton pass':    batonPass(),
  'disable':       disable(),

  // ── Status moves (primary effects) ─────────────────────────────────────────
  'thunder wave':  primaryStatus(STATUS.PARALYZE),
  'stun spore':    primaryStatus(STATUS.PARALYZE),
  'glare':         primaryStatus(STATUS.PARALYZE),
  'toxic':         primaryStatus(STATUS.TOXIC),
  'will-o-wisp':   primaryStatus(STATUS.BURN),
  'poison powder': primaryStatus(STATUS.POISON),
  'poison gas':    primaryStatus(STATUS.POISON),
  'sleep powder':  primaryStatus(STATUS.SLEEP),
  'hypnosis':      primaryStatus(STATUS.SLEEP),
  'sing':          primaryStatus(STATUS.SLEEP),
  'lovely kiss':   primaryStatus(STATUS.SLEEP),
  'spore':         primaryStatus(STATUS.SLEEP),
  'grass whistle': primaryStatus(STATUS.SLEEP),

  // ── Fire — 10% burn ────────────────────────────────────────────────────────
  'ember':         secondaryStatus(STATUS.BURN, 10),
  'flamethrower':  secondaryStatus(STATUS.BURN, 10),
  'fire blast':    secondaryStatus(STATUS.BURN, 10),
  'fire punch':    secondaryStatus(STATUS.BURN, 10),
  'flame wheel':   secondaryStatus(STATUS.BURN, 10),
  'heat wave':     secondaryStatus(STATUS.BURN, 10),
  'blaze kick':    secondaryStatus(STATUS.BURN, 10),
  'sacred fire':   secondaryStatus(STATUS.BURN, 50),

  // ── Electric — paralysis ───────────────────────────────────────────────────
  'thunderbolt':   secondaryStatus(STATUS.PARALYZE, 10),
  'thunder':       secondaryStatus(STATUS.PARALYZE, 30),
  'thunder punch': secondaryStatus(STATUS.PARALYZE, 10),
  'spark':         secondaryStatus(STATUS.PARALYZE, 30),
  'lick':          secondaryStatus(STATUS.PARALYZE, 30),
  'body slam':     secondaryStatus(STATUS.PARALYZE, 30),
  'tri attack':    triAttack(),

  // ── Ice — 10% freeze ───────────────────────────────────────────────────────
  'ice beam':      secondaryStatus(STATUS.FROZEN, 10),
  'blizzard':      secondaryStatus(STATUS.FROZEN, 10),
  'ice punch':     secondaryStatus(STATUS.FROZEN, 10),
  'powder snow':   secondaryStatus(STATUS.FROZEN, 10),

  // ── Poison ─────────────────────────────────────────────────────────────────
  'twineedle':     secondaryStatus(STATUS.POISON, 20),
  'poison sting':  secondaryStatus(STATUS.POISON, 30),
  'sludge':        secondaryStatus(STATUS.POISON, 30),
  'sludge bomb':   secondaryStatus(STATUS.POISON, 30),
  'smog':          secondaryStatus(STATUS.POISON, 40),

  // ── Flinch ─────────────────────────────────────────────────────────────────
  'bite':         flinch(30),
  'headbutt':     flinch(30),
  'rock slide':   flinch(30),
  'stomp':        flinch(30),
  'rolling kick': flinch(30),
  'snore':        flinch(30),
  'astonish':     flinch(30),
  'needle arm':   flinch(30),
  'sky attack':   flinch(30),
  'waterfall':    flinch(20),
  'twister':      flinch(20),
  'extrasensory': flinch(10),
  'hyper fang':   flinch(10),
  'bone club':    flinch(10),
  'fake out':     flinch(100),

  // ── Gen 1 — secondary paralysis ───────────────────────────────────────────
  'dragon breath': secondaryStatus(STATUS.PARALYZE, 30),
  'zap cannon':    secondaryStatus(STATUS.PARALYZE, 100),

  // ── Gen 1 — Speed drops (foe) ─────────────────────────────────────────────
  'bubble':        secondaryStageChange(10,  [foe(S.SPEED)(-1)]),
  'bubblebeam':    secondaryStageChange(10,  [foe(S.SPEED)(-1)]),
  'constrict':     secondaryStageChange(10,  [foe(S.SPEED)(-1)]),
  'icy wind':      secondaryStageChange(100, [foe(S.SPEED)(-1)]),
  'mud shot':      secondaryStageChange(100, [foe(S.SPEED)(-1)]),

  // ── Gen 1 — Attack drops (foe) ────────────────────────────────────────────
  'aurora beam':   secondaryStageChange(10, [foe(S.ATTACK)(-1)]),

  // ── Gen 1 — Accuracy drops (foe) ─────────────────────────────────────────
  'mud slap':      secondaryStageChange(100, [{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),
  'octazooka':     secondaryStageChange(50,  [{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),

  // ── Gen 1 — Special Defense drops (foe) ──────────────────────────────────
  'acid':          secondaryStageChange(10, [foe(S.SPECIAL_DEFENSE)(-1)]),
  'psychic':       secondaryStageChange(10, [foe(S.SPECIAL_DEFENSE)(-1)]),
  'shadow ball':   secondaryStageChange(20, [foe(S.SPECIAL_DEFENSE)(-1)]),

  // ── Gen 2 — Defense drops (foe) ───────────────────────────────────────────
  'crunch':        secondaryStageChange(20, [foe(S.DEFENSE)(-1)]),
  'iron tail':     secondaryStageChange(30, [foe(S.DEFENSE)(-1)]),
  'rock smash':    secondaryStageChange(50, [foe(S.DEFENSE)(-1)]),
  'crush claw':    secondaryStageChange(50, [foe(S.DEFENSE)(-1)]),
  'luster purge':  secondaryStageChange(50, [foe(S.SPECIAL_DEFENSE)(-1)]),
  'mist ball':     secondaryStageChange(50, [foe(S.SPECIAL_ATTACK)(-1)]),

  // ── Gen 2 — Attack/Defense boosts (self) ──────────────────────────────────
  'metal claw':    secondaryStageChange(10, [self(S.ATTACK)(+1)]),
  'steel wing':    secondaryStageChange(10, [self(S.DEFENSE)(+1)]),
  'charge beam':   secondaryStageChange(70, [self(S.SPECIAL_ATTACK)(+1)]),

  // ── Gen 2 — All-stat boost (Ancient Power / Silver Wind / Ominous Wind) ───
  'ancient power': omniBoost(10),
  'silver wind':   omniBoost(10),
  'ominous wind':  omniBoost(10),

  // ── Recoil ─────────────────────────────────────────────────────────────────
  'double-edge':   recoil(1 / 3),
  'take down':     recoil(1 / 4),
  'submission':    recoil(1 / 4),
  'volt tackle':   recoil(1 / 3),
  'brave bird':    recoil(1 / 3),

  // ── Drain ──────────────────────────────────────────────────────────────────
  'absorb':        drain(0.5),
  'mega drain':    drain(0.5),
  'giga drain':    drain(0.5),
  'leech life':    drain(0.5),
  'drain punch':   drain(0.5),
  'dream eater':   drain(0.5),

  // ── Attack boosts (self) ───────────────────────────────────────────────────
  'swords dance':   stageChange([self(S.ATTACK)(+2)]),
  'meditate':       stageChange([self(S.ATTACK)(+1)]),
  'sharpen':        stageChange([self(S.ATTACK)(+1)]),
  'belly drum':     stageChange([self(S.ATTACK)(+12)]), // sets to +6; applyStageChange clamps

  // ── Defense boosts (self) ──────────────────────────────────────────────────
  'harden':         stageChange([self(S.DEFENSE)(+1)]),
  'withdraw':       stageChange([self(S.DEFENSE)(+1)]),
  'defense curl':   stageChange([self(S.DEFENSE)(+1)]),
  'barrier':        stageChange([self(S.DEFENSE)(+2)]),
  'iron defense':   stageChange([self(S.DEFENSE)(+2)]),

  // ── Special boosts (self) ──────────────────────────────────────────────────
  'growth':         stageChange([self(S.SPECIAL_ATTACK)(+1)]),
  'amnesia':        stageChange([self(S.SPECIAL_DEFENSE)(+2)]),
  'calm mind':      stageChange([self(S.SPECIAL_ATTACK)(+1), self(S.SPECIAL_DEFENSE)(+1)]),
  'cosmic power':   stageChange([self(S.DEFENSE)(+1), self(S.SPECIAL_DEFENSE)(+1)]),

  // ── Speed boosts (self) ────────────────────────────────────────────────────
  'agility':        stageChange([self(S.SPEED)(+2)]),

  // ── Multi-stat boosts (self) ───────────────────────────────────────────────
  'bulk up':        stageChange([self(S.ATTACK)(+1), self(S.DEFENSE)(+1)]),
  'dragon dance':   stageChange([self(S.ATTACK)(+1), self(S.SPEED)(+1)]),

  // ── Evasion boosts (self) ─────────────────────────────────────────────────
  'double team':    stageChange([{ target: 'self', stat: 'EVASION', delta: +1 }]),
  'minimize':       stageChange([{ target: 'self', stat: 'EVASION', delta: +2 }]),

  // ── Attack drops (foe, ×2) ────────────────────────────────────────────────
  'charm':          stageChange([foe(S.ATTACK)(-2)]),
  'feather dance':  stageChange([foe(S.ATTACK)(-2)]),

  // ── Attack + Defense drops (foe) ──────────────────────────────────────────
  'tickle':         stageChange([foe(S.ATTACK)(-1), foe(S.DEFENSE)(-1)]),

  // ── Speed drops (foe, ×2) ─────────────────────────────────────────────────
  'cotton spore':   stageChange([foe(S.SPEED)(-2)]),

  // ── Attack drops (foe) ────────────────────────────────────────────────────
  'growl':          stageChange([foe(S.ATTACK)(-1)]),

  // ── Defense drops (foe) ───────────────────────────────────────────────────
  'tail whip':      stageChange([foe(S.DEFENSE)(-1)]),
  'leer':           stageChange([foe(S.DEFENSE)(-1)]),
  'screech':        stageChange([foe(S.DEFENSE)(-2)]),

  // ── Special drops (foe) ───────────────────────────────────────────────────
  'fake tears':     stageChange([foe(S.SPECIAL_DEFENSE)(-2)]),
  'metal sound':    stageChange([foe(S.SPECIAL_DEFENSE)(-2)]),

  // ── Speed drops (foe) ─────────────────────────────────────────────────────
  'string shot':    stageChange([foe(S.SPEED)(-1)]),
  'scary face':     stageChange([foe(S.SPEED)(-2)]),

  // ── Accuracy drops (foe) ──────────────────────────────────────────────────
  'sand attack':    stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),
  'smokescreen':    stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),
  'flash':          stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),
  'kinesis':        stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]),

  // ── Confusion ─────────────────────────────────────────────────────────────
  'confuse ray':    confuse(),
  'supersonic':     confuse(),
  'teeter dance':   confuse(),
  'dynamic punch':  secondaryConfuse(100),
  'swagger':        confuseWithBoost([foe(S.ATTACK)(+2)]),
  'flatter':        confuseWithBoost([foe(S.SPECIAL_ATTACK)(+1)]),

  // ── Mixed / other ─────────────────────────────────────────────────────────
  'sweet scent':    stageChange([{ target: 'foe', stat: 'EVASION', delta: -1 }]),

  // ── Stat reset / copy ─────────────────────────────────────────────────────
  'haze':           haze(),
  'psych up':       psychUp(),

  // ── Type change ───────────────────────────────────────────────────────────
  'conversion':     conversion(),

  // ── Volatile status — nightmare, curse, focus energy, perish song ─────────
  'nightmare':      nightmare_effect(),
  'curse':          curseEffect(),
  'focus energy':   focusEnergy(),
  'perish song':    perishSong(),

  // ── PP / move interference ────────────────────────────────────────────────
  'spite':          spiteEffect(),

  // ── Taunt / Torment ───────────────────────────────────────────────────────
  'taunt':          taunt(),
  'torment':        torment(),

  // ── Identification ────────────────────────────────────────────────────────
  'foresight':      identified(),
  'odor sleuth':    identified(),

  // ── Lock-On / Mind Reader ─────────────────────────────────────────────────
  'mind reader':    lockOn(),
  'lock-on':        lockOn(),

  // ── Charge ────────────────────────────────────────────────────────────────
  'charge':         chargeEffect(),

  // ── Rapid Spin ────────────────────────────────────────────────────────────
  'rapid spin':     rapidSpin(),

  // ── No-escape traps ───────────────────────────────────────────────────────
  'block':          trapNoEscape('Block'),
  'spider web':     trapNoEscape('Spider Web'),
  'mean look':      trapNoEscape('Mean Look'),

  // ── Field protection ──────────────────────────────────────────────────────
  'mist':           mist(),
  'safeguard':      safeguard(),

  // ── Snatch ────────────────────────────────────────────────────────────────
  'snatch':         snatch_effect(),

  // ── Smelling Salts secondary ──────────────────────────────────────────────
  'smelling salts': smellingSaltsEffect(),

  // ── Protect / Detect ──────────────────────────────────────────────────────
  'protect':       protectEffect(),
  'detect':        protectEffect(),

  // ── Endure ────────────────────────────────────────────────────────────────
  'endure':        endureEffect(),

  // ── Teleport ──────────────────────────────────────────────────────────────
  'teleport':      teleportFail(),

  // ── Rampage moves ─────────────────────────────────────────────────────────
  'petal dance':   rampage(),
  'outrage':       rampage(),
  'thrash':        rampage(),

  // ── Substitute ────────────────────────────────────────────────────────────
  'substitute':    substitute(),

  // ── Destiny Bond ──────────────────────────────────────────────────────────
  'destiny bond':  destinyBond(),

  // ── Imprison ──────────────────────────────────────────────────────────────
  'imprison':      imprison(),

  // ── Grudge ────────────────────────────────────────────────────────────────
  'grudge':        grudge(),

  // ── Force switch ──────────────────────────────────────────────────────────
  'roar':          forceSwitchEffect(),
  'whirlwind':     forceSwitchEffect(),

  // ── Mimic ─────────────────────────────────────────────────────────────────
  'mimic':         mimicEffect(),

  // ── Sketch ────────────────────────────────────────────────────────────────
  'sketch':        sketchEffect(),

  // ── Uproar ────────────────────────────────────────────────────────────────
  'uproar':        uproarEffect(),

  // ── Bide ──────────────────────────────────────────────────────────────────
  'bide':          bideSetup(),

  // ── Transform ─────────────────────────────────────────────────────────────
  'transform':     transformEffect(),

  // ── Future Sight / Doom Desire ────────────────────────────────────────────
  'future sight':  futureSightMessage(),
  'doom desire':   doomDesireMessage(),

  // ── Conversion 2 ─────────────────────────────────────────────────────────
  'conversion 2':  conversion2Effect(),

  // ── Skill Swap / Role Play ────────────────────────────────────────────────
  'skill swap':    skillSwapEffect(),
  'role play':     rolePlayEffect(),

  // ── Item manipulation ─────────────────────────────────────────────────────
  'thief':         theftEffect(),
  'covet':         theftEffect(),
  'knock off':     knockOffEffect(),
  'recycle':       recycleEffect(),
  'trick':         trickEffect(),
  'switcheroo':    trickEffect(),
};
