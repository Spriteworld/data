import HeldItemAttr from '../HeldItemAttr.js';
import { VOLATILE } from '../../../volatile.js';
import { genNumber } from '../../../mechanics/util.js';
import { rollConfusionTurns } from '../../../mechanics/status.js';
import { labelled } from '../../../moves/attrs/util.js';
import { kingsRockAffects } from '../kingsRock.js';

// ─── Items that act around moves and switches ───────────────────────────────

const gen = p => genNumber(p.ctx.generation);
const STRUGGLE_ID = 165;

/** Gen 3 rolls percent (Random() % 100 < param); Gen 2 rolls a byte (BattleRandom < param). */
const roll = (p, label) => p.ctx.rng.int(gen(p) === 2 ? 256 : 100, label) < p.item.param;

/**
 * King's Rock (FLINCH): after the holder's damaging move, the target may flinch.
 * - Gen 3 (pokeemerald MOVE_END ITEMEFFECT_KINGSROCK_SHELLBELL): KINGS_ROCK-flagged moves,
 *   Random()%100 < 10, once per move (after the last hit), not through a Substitute.
 * - Gen 2 (BattleCommand_KingsRock): moves whose effect script runs `kingsrock`, 30/256.
 * The target must have taken damage and still be standing. Label `kingsRock`.
 */
export class KingsRockFlinchHeldAttr extends HeldItemAttr {
  static key = 'KingsRockFlinchHeldAttr';
  static defaultTrigger = 'afterDamage';

  canApply(p) {
    const { holder, target, move } = p;
    return !!target && target !== holder && !target.fainted && p.damage > 0 && !p.behindSubstitute
      && !!move && kingsRockAffects(move, p.ctx.generation) && roll(p, 'kingsRock');
  }

  apply(p) {
    p.ctx.addTag(p.target, VOLATILE.FLINCHED, {}, { source: p.holder, silent: true });
    return true;
  }
}

/**
 * Shell Bell (SHELL_BELL): after the holder's move damages another battler, heal damage/param
 * (8; min 1) unless at full HP. "X's SHELL BELL restored its HP a little!"
 */
export class ShellBellHeldAttr extends HeldItemAttr {
  static key = 'ShellBellHeldAttr';
  static defaultTrigger = 'afterDamage';

  canApply(p) {
    const { holder, target } = p;
    return !!target && target !== holder && p.damage > 0 && holder.hp < holder.maxHp;
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.message('itemRestoredHpALittle', { pokemon: holder, item: item.id });
    ctx.heal(holder, Math.max(1, Math.floor(p.damage / item.param)), { cause: 'item', silent: true });
    return true;
  }
}

/**
 * Focus Band (FOCUS_BAND): a hit that would knock the holder out may leave it at 1 HP. Rolled
 * only for a lethal hit: Gen 3 Random()%100 < 10, Gen 2 BattleRandom < 30 (label `focusBand`).
 * The engine keeps 1 HP and prints `p.hungOn` where it prints Endure.
 * Gen 3 "X hung on using its FOCUS BAND!"; Gen 2 "X hung on with FOCUS BAND!"
 */
export class FocusBandHeldAttr extends HeldItemAttr {
  static key = 'FocusBandHeldAttr';
  static defaultTrigger = 'preventFaint';

  canApply(p) {
    return p.damage >= p.holder.hp && roll(p, 'focusBand');
  }

  apply(p) {
    p.hungOn = { key: gen(p) === 2 ? 'hungOnWith' : 'hungOnUsing', params: { pokemon: p.holder, item: p.item.id } };
    return true;
  }
}

/**
 * Choice Band (CHOICE_BAND): the first move the holder uses (its chosen move; not Struggle)
 * locks it into that move while it holds the band (VOLATILE.CHOICE_LOCKED `{moveId}`; the
 * engine's move restriction checks it). The ×1.5 Attack is in the damage formula.
 */
export class ChoiceLockHeldAttr extends HeldItemAttr {
  static key = 'ChoiceLockHeldAttr';
  static defaultTrigger = 'afterMove';

  canApply(p) {
    return !!p.move && p.move.id !== STRUGGLE_ID && !p.holder.hasTag(VOLATILE.CHOICE_LOCKED);
  }

  apply(p) {
    p.ctx.addTag(p.holder, VOLATILE.CHOICE_LOCKED, { moveId: p.move.id }, { silent: true });
    return true;
  }
}

/** Amulet Coin (DOUBLE_PRIZE): a player Pokémon holding it on the field doubles the prize money. */
export class DoublePrizeHeldAttr extends HeldItemAttr {
  static key = 'DoublePrizeHeldAttr';
  static defaultTrigger = 'switchIn';

  canApply(p) {
    return p.holder.side === 'player';
  }

  apply(p) {
    p.ctx.doublePrize();
    return true;
  }
}

/**
 * Gen 2 Berserk Gene: when the holder comes in it is used up, the holder's Attack rises
 * sharply and it becomes confused (pokecrystal HandleBerserkGene).
 * "X's BERSERK GENE activated!", then the stat message.
 */
export class BerserkGeneHeldAttr extends HeldItemAttr {
  static key = 'BerserkGeneHeldAttr';
  static defaultTrigger = 'switchIn';

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.message('itemActivated', { pokemon: holder, item: item.id });
    ctx.consumeItem(holder);
    ctx.changeStatStages(holder, { attack: 2 }, { source: holder, self: true });
    const turns = rollConfusionTurns(labelled(ctx.rng, 'confusionTurns'), ctx.generation);
    ctx.addTag(holder, VOLATILE.CONFUSED, { turns }, { source: holder, silent: true });
    return true;
  }
}
