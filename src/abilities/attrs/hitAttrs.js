import AbAttr from '../AbAttr.js';
import { VOLATILE } from '../../volatile.js';
import { STATUS } from '../../status.js';
import { MOVE_FLAG, hasFlag } from '../../moves/flags.js';
import { abilityIs, normalizeKey } from '../../mechanics/util.js';
import { isUntakeableItem } from '../../moves/attrs/itemMoveAttrs.js';
import { fieldHasAbility } from '../applyAbAttrs.js';

// ─── Abilities that act on the attacker or the target of a hit (Gen 4 / Gen 5) ─
// `afterHit` runs on the target after each hit (holder = target, `p.user` = attacker), at move end like
// the Gen 3 contact abilities. `afterAttack` runs on the attacker after each hit it lands (holder =
// attacker, `p.target`).

/** Move id of Struggle. */
const STRUGGLE = 165;

/** A contact hit that hurt the holder (not its Substitute), from another battler. */
function contactHurt(p) {
  return p.user !== p.holder && p.damage > 0 && !p.behindSubstitute && hasFlag(p.move, MOVE_FLAG.CONTACT);
}

/** The holder's own hit that reached the target (not a Substitute), as afterAttack sees it. */
function landed(p) {
  return !!p.target && p.target !== p.holder && p.damage > 0 && !p.behindSubstitute && !p.target.fainted;
}

// ─── afterHit ───────────────────────────────────────────────────────────────

/**
 * Aftermath (Gen 4): when a contact move knocks the holder out, the attacker loses maxHP/4 (min 1):
 * "{holder}'s AFTERMATH hurt {attacker}!". Nothing happens while any battler on the field has Damp.
 */
export class AftermathAbAttr extends AbAttr {
  static key = 'AftermathAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    return contactHurt(p) && p.holder.fainted && !p.user.fainted && !fieldHasAbility(p.ctx, p.user, 'DAMP');
  }

  apply(p) {
    const { ctx, holder, user } = p;
    ctx.damage(user, Math.max(1, Math.floor(user.maxHp / 4)), { cause: 'ability', source: holder, silent: true });
    ctx.message('roughSkinHurt', { pokemon: holder, ability: p.ability.id, target: user });
    return true;
  }
}

/**
 * Cursed Body (Gen 5): 3 in 10 (label `cursedBody`) to disable the move that hurt the holder for 4
 * turns, unless the attacker already has a disabled move or used Struggle. Works when the hit knocked
 * the holder out; not through a Substitute.
 */
export class CursedBodyAbAttr extends AbAttr {
  static key = 'CursedBodyAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    const { user, move } = p;
    return p.user !== p.holder && p.damage > 0 && !p.behindSubstitute && !user.fainted && move.id !== STRUGGLE
      && !user.hasTag(VOLATILE.DISABLED) && user.moveIds?.includes(move.id)
      && p.ctx.rng.int(10, 'cursedBody') < 3;
  }

  apply(p) {
    const { ctx, holder, user, move } = p;
    if (!ctx.addTag(user, VOLATILE.DISABLED, { moveId: move.id, turns: 4 }, { silent: true, byAbility: true })) return false;
    ctx.message('cursedBodyDisabled', { pokemon: holder, ability: p.ability.id, target: user, move: move.id });
    return true;
  }
}

/** Abilities Mummy can't overwrite. */
const MUMMY_PROOF = new Set(['MUMMY', 'MULTITYPE']);

/**
 * Mummy (Gen 5): a contact move that hurts the holder (even knocking it out) turns the attacker's
 * ability into Mummy until it leaves the field: "{attacker}'s Ability became MUMMY!".
 */
export class MummyAbAttr extends AbAttr {
  static key = 'MummyAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    return contactHurt(p) && !p.user.fainted && !MUMMY_PROOF.has(normalizeKey(p.user.ability));
  }

  apply(p) {
    const { ctx, user } = p;
    ctx.setAbility(user, p.ability.id, { silent: true });
    ctx.message('abilityBecame', { pokemon: user, ability: p.ability.id });
    return true;
  }
}

/**
 * Pickpocket (Gen 5): an item-less holder still on the field steals the held item of an attacker
 * whose contact move hurt it (not mail, not from a Sticky Hold attacker): "X stole Y's ITEM!". The
 * player's Pokémon keeps a stolen item; a foe's theft lasts until the battle ends.
 */
export class PickpocketAbAttr extends AbAttr {
  static key = 'PickpocketAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    const { holder, user } = p;
    return contactHurt(p) && !holder.fainted && !holder.item && !!user.item && !user.knockedOff
      && !isUntakeableItem(user.item) && !abilityIs(user, 'STICKY_HOLD');
  }

  apply(p) {
    const { ctx, holder, user } = p;
    const item = user.item;
    const permanent = holder.side === 'player';
    ctx.setItem(user, null, { permanent });
    ctx.setItem(holder, item, { permanent });
    ctx.message('stoleItem', { pokemon: holder, target: user, item });
    return true;
  }
}

// ─── afterAttack ────────────────────────────────────────────────────────────

/**
 * Poison Touch (Gen 5): the holder's contact moves poison the target 3 in 10 (label `contactAbility`),
 * as an ability-caused secondary status (Shield Dust doesn't stop it, an immunity does silently).
 */
export class PoisonTouchAbAttr extends AbAttr {
  static key = 'PoisonTouchAbAttr';
  static defaultTrigger = 'afterAttack';
  static showAbility = false;

  canApply(p) {
    return landed(p) && hasFlag(p.move, MOVE_FLAG.CONTACT) && !p.target.status && p.ctx.rng.int(10, 'contactAbility') < 3;
  }

  apply(p) {
    return p.ctx.trySetStatus(p.target, STATUS.POISON, {
      source: p.holder, byAbility: true, sourceAbility: p.ability.id, fromSecondary: true, showAbility: true,
    });
  }
}

/** Move effects that already flinch (Stench adds nothing to them). */
const FLINCH_EFFECTS = /FLINCH|FAKE_OUT|TWISTER|STOMP|SNORE/;

/**
 * Stench (Gen 5): the holder's damaging moves without a flinch chance of their own make the target
 * flinch 1 in 10 (label `stench`), like King's Rock (the two don't stack). A secondary effect.
 */
export class FlinchOnAttackAbAttr extends AbAttr {
  static key = 'FlinchOnAttackAbAttr';
  static defaultTrigger = 'afterAttack';
  static showAbility = false;

  canApply(p) {
    return landed(p) && (p.move.power ?? 0) > 0 && !FLINCH_EFFECTS.test(String(p.move.effect ?? ''))
      && p.ctx.rng.int(10, 'stench') === 0;
  }

  apply(p) {
    return p.ctx.addTag(p.target, VOLATILE.FLINCHED, {}, { source: p.holder, fromSecondary: true, silent: true });
  }
}
