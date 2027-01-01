import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { adjacentTo } from '../../battleEnums.js';
import { feature } from '../../mechanics/features.js';
import { genNumber, idiv, is, abilityIs } from '../../mechanics/util.js';
import { beatUpDamage } from '../../mechanics/beatUp.js';

// ─── Moves that switch or end the battle ────────────────────────────────────
// Roar / Whirlwind, Teleport, Baton Pass, Pursuit, Beat Up. They need the battle type and
// the party through the ctx port: `battleType`, `hasReplacement`, `forceSwitch`, `endBattle`,
// `batonPass`, `partyMembers`, `rollCrit`, `damageRoll` (see mechanics/context.js).

const ROAR_ID = 46;

/**
 * The level check of Roar / Whirlwind / Teleport (label `forceOut`).
 * - Gen 1/2 (pokered SwitchAndTeleportEffect, pokecrystal BattleCommand_ForceSwitch /
 *   Teleport): works when the user's level ≥ the target's; else a roll r in
 *   [0, userLv + targetLv] must be ≥ targetLv / 4.
 * - Gen 3 (pokeemerald TryDoForceSwitchOut): else r = Random() & 0xFF fails when
 *   (r × (userLv + targetLv) >> 8) + 1 ≤ targetLv / 4.
 * @returns {boolean}
 */
export function forceOutLevelCheck(ctx, userLevel, targetLevel, generation = 3) {
  if (userLevel >= targetLevel) return true;
  const quarter = idiv(targetLevel, 4);
  if (genNumber(generation) <= 2) return ctx.rng.int(userLevel + targetLevel + 1, 'forceOut') >= quarter;
  const r = ctx.rng.int(256, 'forceOut');
  return ((r * (userLevel + targetLevel)) >> 8) + 1 > quarter;
}

/**
 * What stops a Pokémon fleeing or switching out (pokeemerald IsRunningFromBattleImpossible, and the
 * B_ACTION_SWITCH check in HandleTurnActionSelectionState). Used for the player's run and switch
 * commands and Gen 3 Teleport.
 * - Running (Gen 3+): Smoke Ball (CAN_ALWAYS_RUN) and Run Away always get away, before anything else.
 *   Gen 1/2 have no such escape hatch (pokecrystal TryToRunAwayFromBattle checks Mean Look and Wrap first).
 * - A foe's Shadow Tag; a foe's Arena Trap unless the Pokémon is Flying or has Levitate; Magnet Pull
 *   on a Steel type (Gen 3: any other battler's, allies included, ABILITYEFFECT_CHECK_FIELD_EXCEPT_BATTLER;
 *   Gen 4+: a foe's). Gen 4+ Shadow Tag doesn't trap another Shadow Tag. These need abilities, so
 *   they only come up where the `abilities` feature is on, and not with `trapAndWonderGuard` off.
 * - Mean Look / Block, the binding moves and Ingrain: 'fail'.
 * @param {object} ctx - Reads `opponents`, `allies` (optional), `generation` and `rules` (optional: the battle features)
 * @param {import('../../mechanics/context.js').BattlerView} user
 * @param {{switching?:boolean}} [opts] - switching: no Smoke Ball / Run Away escape
 * @returns {null|'fail'|import('../../mechanics/context.js').BattlerView} null when it can go, the
 *   foe whose ability traps it, or 'fail'
 */
export function escapeBlocker(ctx, user, { switching = false } = {}) {
  const gen = genNumber(ctx.generation);
  if (!switching && gen >= 3
    && (is(user.holdEffect, 'CAN_ALWAYS_RUN') || is(user.holdEffect, 'SMOKE_BALL') || abilityIs(user, 'RUN_AWAY'))) return null;
  // Ghost types are never trapped from Gen 6.
  if (gen >= 6 && user.types.includes('GHOST') && !user.hasTag(VOLATILE.SKY_DROPPED)) return null;
  const byAbility = feature(ctx.rules ?? ctx.generation, 'trapAndWonderGuard') ? abilityTrapper(ctx, user, gen) : null;
  if (byAbility) return byAbility;
  if (user.hasTag(VOLATILE.TRAPPED) || user.hasTag(VOLATILE.BOUND) || user.hasTag(VOLATILE.INGRAIN)
    || user.hasTag(VOLATILE.NO_RETREAT) || user.hasTag(VOLATILE.OCTOLOCK) || user.hasTag(VOLATILE.SKY_DROPPED)
    || ctx.fieldCondition?.('FAIRY_LOCK')) return 'fail';
  return null;
}

/** The battler whose Shadow Tag, Arena Trap or Magnet Pull holds `user` (see escapeBlocker), or null. */
function abilityTrapper(ctx, user, gen) {
  const flies = user.types.includes('FLYING') || abilityIs(user, 'LEVITATE');
  const steel = user.types.includes('STEEL');
  // Triples: only adjacent trappers hold it (Showdown onFoeTrapPokemon checks isAdjacent).
  for (const foe of adjacentTo(ctx, user, ctx.opponents(user))) {
    if (abilityIs(foe, 'SHADOW_TAG') && !(gen >= 4 && abilityIs(user, 'SHADOW_TAG'))) return foe;
    if (abilityIs(foe, 'ARENA_TRAP') && !flies) return foe;
    if (abilityIs(foe, 'MAGNET_PULL') && steel) return foe;
  }
  if (gen === 3 && steel) {
    const ally = adjacentTo(ctx, user, ctx.allies?.(user) ?? []).find(a => abilityIs(a, 'MAGNET_PULL'));
    if (ally) return ally;
  }
  return null;
}

/**
 * Roar / Whirlwind.
 * - Gen 1 (pokered SwitchAndTeleportEffect; no accuracy check): wild battles end after the level
 *   check ("X ran away scared!" / "X was blown away!"; a failed check: "It didn't affect X!");
 *   in trainer battles "X is unaffected!".
 * - Gen 2 (BattleCommand_ForceSwitch): wild: level check, then the battle ends ("X fled in
 *   fear!" / "X was blown away!"). Trainer: fails unless the target has another Pokémon and the
 *   user moves last; a random one is dragged out ("X was dragged out!", then Spikes).
 * - Gen 3 (BattleScript_EffectRoar): Suction Cups and Ingrain stop it before accuracy; then the
 *   level check, in both battle types. Wild: the battle ends with no text. Trainer: needs
 *   another Pokémon; a random one is dragged out.
 * "Wild" means `ctx.canFlee` (default: battleType 'wild'): a boss battle can't be fled, so it takes the
 * trainer path. Goes through a Substitute.
 */
export class ForceSwitchAttr extends MoveAttr {
  static key = 'ForceSwitchAttr';
  static defaultTrigger = ['accuracy', 'hit'];

  get blockedBySubstitute() { return false; }

  apply(p) {
    return p.trigger === 'accuracy' ? this.anchored(p) : this.forceOut(p);
  }

  /** accuracy: Gen 1 never misses; Gen 3 Suction Cups / Ingrain hold the target in place. */
  anchored(p) {
    const { ctx, target } = p;
    const gen = genNumber(ctx.generation);
    if (gen === 1) p.accuracy = null;
    if (gen < 3) return true;
    if (abilityIs(target, 'SUCTION_CUPS')) {
      ctx.message('anchorsWithAbility', { target, ability: 'SUCTION_CUPS' });
    } else if (target.hasTag(VOLATILE.INGRAIN)) {
      ctx.message('anchoredItself', { pokemon: target });
    } else {
      return true;
    }
    p.fail = true;
    p.silentFail = true;
    return false;
  }

  forceOut(p) {
    const { ctx, user, target, move } = p;
    const gen = genNumber(ctx.generation);
    const roar = move.id === ROAR_ID;
    if (ctx.canFlee ?? ctx.battleType === 'wild') {
      if (!forceOutLevelCheck(ctx, user.level, target.level, gen)) {
        if (gen === 1) {
          ctx.message('didntAffect', { target });
          p.silentFail = true;
        }
        return false;
      }
      if (gen === 1) ctx.message(roar ? 'ranAwayScared' : 'blownAway', { target });
      else if (gen === 2) ctx.message(roar ? 'fledInFear' : 'blownAway', { target });
      ctx.endBattle(target);
      return true;
    }
    if (gen === 1) {
      ctx.message('isUnaffected', { target });
      p.silentFail = true;
      return false;
    }
    if (!ctx.hasReplacement(target)) return false;
    if (gen === 2 && !p.lastToMove) return false;
    if (gen >= 3 && !forceOutLevelCheck(ctx, user.level, target.level, gen)) return false;
    // The port prints "X was dragged out!" itself: it comes before Spikes.
    return !!ctx.forceSwitch(target);
  }
}

/**
 * Teleport: flee a wild battle; until Gen 8, "But it failed!" in trainer and boss battles (`ctx.canFlee`).
 * - Gen 1: the level check against the foe; "X ran from battle!".
 * - Gen 2 (BattleCommand_Teleport): fails if the user can't escape (Mean Look); the player's
 *   Pokémon needs the level check, a wild one always gets away; "X fled from battle!".
 * - Gen 3 (BattleScript_EffectTeleport): no level check; fails if trapped, bound or rooted;
 *   a foe's Shadow Tag / Arena Trap / Magnet Pull "made it ineffective"; Smoke Ball and Run
 *   Away always flee.
 * - Gen 8 on: the user switches out (`ctx.pivot`), held or not, and fails with no one to take its place; only a
 *   wild Pokémon still flees (pokeemerald-expansion CanTeleport, B_TELEPORT_BEHAVIOR).
 */
export class TeleportAttr extends MoveAttr {
  static key = 'TeleportAttr';
  static defaultTrigger = 'hit';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    const gen = genNumber(ctx.generation);
    const wild = ctx.canFlee ?? ctx.battleType === 'wild';
    if (gen >= 8 && (user.side === 'player' || !wild)) return ctx.pivot(user);
    if (!wild) return false;
    const foe = ctx.opponents(user)[0];
    if (gen === 2 && user.hasTag(VOLATILE.TRAPPED)) return false;
    if ((gen === 1 || (gen === 2 && user.side === 'player')) && foe
      && !forceOutLevelCheck(ctx, user.level, foe.level, gen)) return false;
    if (gen >= 3) {
      const blocker = escapeBlocker(ctx, user);
      if (blocker === 'fail') return false;
      if (blocker) {
        ctx.message('abilityMadeItIneffective', { pokemon: blocker, ability: blocker.ability });
        p.silentFail = true;
        return false;
      }
    }
    ctx.message(gen === 1 ? 'ranFromBattle' : 'fledFromBattle', { pokemon: user });
    ctx.endBattle(user);
    return true;
  }
}

/**
 * Baton Pass (Gen 2+): the user switches out and its replacement keeps its stat stages and
 * some volatiles (the engine's BatonPassPhase). Fails with no other Pokémon able to battle
 * (always for a wild Pokémon).
 */
export class BatonPassAttr extends MoveAttr {
  static key = 'BatonPassAttr';
  static defaultTrigger = 'hit';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    if (genNumber(ctx.generation) < 2 || !ctx.hasReplacement(user)) return false;
    ctx.batonPass(user);
    return true;
  }
}

/**
 * Pursuit: double damage against a target that is switching out. The engine runs the move
 * before the switch and sets `state.pursuitSwitch` (pokeemerald BattleScript_PursuitDmgOnSwitchOut
 * DMG_MULTIPLIER 2; pokecrystal BattleCommand_Pursuit doubles wCurDamage).
 */
export class PursuitAttr extends MoveAttr {
  static key = 'PursuitAttr';
  static defaultTrigger = 'power';

  apply(p) {
    if (!p.state?.pursuitSwitch) return false;
    p.dmgMultiplier = (p.dmgMultiplier ?? 1) * 2;
    return true;
  }
}

/**
 * Beat Up: one typeless strike per party member that can battle and has no status, in party
 * order, each "X's attack!" (no "Hit N times" text). Damage from `beatUpDamage`.
 * - Gen 3 (Cmd_trydobeatup): one accuracy check; fails with no such member.
 * - Gen 2 (pokecrystal BeatUp): accuracy for every strike, and a miss doesn't end the move;
 *   fails with no such member. A wild Pokémon strikes once with its own stats.
 */
export class BeatUpAttr extends MoveAttr {
  static key = 'BeatUpAttr';
  static defaultTrigger = ['accuracy', 'hits', 'damage'];

  apply(p) {
    if (p.trigger === 'accuracy') {
      if (genNumber(p.ctx.generation) === 2) p.deferAccuracy = true;
      return true;
    }
    return p.trigger === 'hits' ? this.members(p) : this.strike(p);
  }

  members(p) {
    const { ctx, user } = p;
    const gen = genNumber(ctx.generation);
    p.state ??= {};
    p.state.beatUpWild = gen === 2 && user.side === 'enemy' && ctx.battleType === 'wild';
    const list = p.state.beatUpWild ? [user] : ctx.partyMembers(user).filter(m => m.hp > 0 && !m.status);
    if (list.length === 0) {
      p.fail = true;
      return false;
    }
    p.state.beatUp = list;
    p.hitCount = list.length;
    p.noHitCountText = true;
    if (gen === 2) {
      p.accuracyEachHit = true;
      p.missContinues = true;
    }
    return true;
  }

  strike(p) {
    const { ctx, user, target, move } = p;
    const gen = genNumber(ctx.generation);
    const member = p.state.beatUp[p.hitIndex ?? 0];
    ctx.message('beatUpAttack', { pokemon: member });
    const crit = ctx.rollCrit(user, target, move);
    const wild = p.state.beatUpWild;
    p.fixedDamage = beatUpDamage({
      attack: wild ? user.stats.attack : member.baseStats.attack,
      defense: wild ? target.stats.defense : target.baseStats.defense,
      level: member.level,
      power: p.power ?? move.power,
      crit,
      helpingHand: user.hasTag(VOLATILE.HELPING_HAND),
      roll: gen <= 2 ? ctx.damageRoll() : undefined,
    }, gen);
    p.fixedCrit = crit;
    p.ignoreImmunity = true;
    return true;
  }
}
