import HeldItemAttr from '../HeldItemAttr.js';
import { VOLATILE } from '../../../volatile.js';
import { genNumber } from '../../../mechanics/util.js';
import { statusKind, PROBLEM_NAME } from '../../../abilities/attrs/immunityAttrs.js';

// ─── Status-cure items ──────────────────────────────────────────────────────
// Gen 3: pokeemerald ItemBattleEffects ITEMEFFECT_NORMAL (both end-of-turn passes) and
// ITEMEFFECT_MOVE_END (after every move, every battler in battlerIndex order).
// Gen 2: pokecrystal UseHeldStatusHealingItem / UseConfusionHealingItem, called right after a
// status or confusion is set and from HandleHealingItems at the end of the turn. The engine runs
// `moveEnd` at the end of the move for both (see data/docs/BattleRules.md "Held items").

const gen = p => genNumber(p.ctx.generation);
const CURE_ALL_TRIGGERS = ['endTurn', 'moveEnd'];

/** Gen 3 text for a one-status cure item (pokeemerald gBerryEffectStringIds). */
const CURED_TEXT = {
  PARALYZE: 'itemCuredParalysis',
  POISON: 'itemCuredPoison',
  BURN: 'itemHealedBurn',
  FREEZE: 'itemDefrosted',
  SLEEP: 'itemWokeIt',
};

/** Clear the status; sleep ends Nightmare too (and poison the toxic counter, in ctx.cureStatus). */
function cure(p) {
  const { ctx, holder } = p;
  const kind = statusKind(holder.status);
  ctx.cureStatus(holder, { silent: true });
  if (kind === 'SLEEP') ctx.removeTag(holder, VOLATILE.NIGHTMARE, { silent: true });
  return kind;
}

/**
 * Cheri / Chesto / Pecha / Rawst / Aspear Berry and the Gen 2 PRZCureBerry … Burnt Berry: cure
 * one status. Gen 3 "X's CHERI BERRY cured paralysis!"; Gen 2 "X recovered using a PRZCUREBERRY!"
 */
export class CureStatusHeldAttr extends HeldItemAttr {
  static key = 'CureStatusHeldAttr';
  static defaultTrigger = CURE_ALL_TRIGGERS;

  /** @param {string} kind - statusKind() value: 'PARALYZE' | 'POISON' | 'BURN' | 'FREEZE' | 'SLEEP' */
  constructor(kind, opts = {}) {
    super(opts);
    this.kind = kind;
  }

  canApply(p) {
    return statusKind(p.holder.status) === this.kind;
  }

  apply(p) {
    const { ctx, holder, item } = p;
    cure(p);
    ctx.message(gen(p) === 2 ? 'recoveredUsingItem' : CURED_TEXT[this.kind], { pokemon: holder, item: item.id });
    ctx.consumeItem(holder);
    return true;
  }
}

/**
 * Persim Berry / Bitter Berry: snap out of confusion.
 * Gen 3 "X's PERSIM BERRY snapped it out of confusion!"; Gen 2 "A BITTER BERRY rid X of its confusion."
 */
export class CureConfusionHeldAttr extends HeldItemAttr {
  static key = 'CureConfusionHeldAttr';
  static defaultTrigger = CURE_ALL_TRIGGERS;

  canApply(p) {
    return p.holder.hasTag(VOLATILE.CONFUSED);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.removeTag(holder, VOLATILE.CONFUSED, { silent: true });
    ctx.message(gen(p) === 2 ? 'itemHealedConfusion' : 'itemSnappedOut', { pokemon: holder, item: item.id });
    ctx.consumeItem(holder);
    return true;
  }
}

/** Mental Herb (Gen 3 CURE_ATTRACT): ends infatuation. "X's MENTAL HERB cured its love problem!" */
export class CureAttractHeldAttr extends HeldItemAttr {
  static key = 'CureAttractHeldAttr';
  static defaultTrigger = CURE_ALL_TRIGGERS;

  canApply(p) {
    return p.holder.hasTag(VOLATILE.INFATUATED);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.removeTag(holder, VOLATILE.INFATUATED, { silent: true });
    ctx.message('itemCuredProblem', { pokemon: holder, item: item.id, status: 'love' });
    ctx.consumeItem(holder);
    return true;
  }
}

/**
 * Lum Berry / MiracleBerry (CURE_STATUS): cures any status and confusion.
 * - Gen 3: "X's LUM BERRY cured its poison problem!", or "… normalized its status!" when it
 *   cured two problems (a status and confusion). pokeemerald prints the problem from its
 *   untranslated Japanese strings; we use the English names.
 * - Gen 2: a status (and confusion with it): "X recovered using a MIRACLEBERRY!"; confusion
 *   alone: "A MIRACLEBERRY rid X of its confusion."
 */
export class CureAllHeldAttr extends HeldItemAttr {
  static key = 'CureAllHeldAttr';
  static defaultTrigger = CURE_ALL_TRIGGERS;

  canApply(p) {
    return !!p.holder.status || p.holder.hasTag(VOLATILE.CONFUSED);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    const hadStatus = !!holder.status;
    const confused = holder.hasTag(VOLATILE.CONFUSED);
    const kind = hadStatus ? cure(p) : null;
    if (confused) ctx.removeTag(holder, VOLATILE.CONFUSED, { silent: true });
    if (gen(p) === 2) {
      ctx.message(hadStatus ? 'recoveredUsingItem' : 'itemHealedConfusion', { pokemon: holder, item: item.id });
    } else if (hadStatus && confused) {
      ctx.message('itemNormalizedStatus', { pokemon: holder, item: item.id });
    } else {
      ctx.message('itemCuredProblem', { pokemon: holder, item: item.id, status: hadStatus ? PROBLEM_NAME[kind] ?? '' : 'confusion' });
    }
    ctx.consumeItem(holder);
    return true;
  }
}

/**
 * White Herb (RESTORE_STATS): lowered stats go back to 0, on switch-in, after moves and at the
 * end of the turn. "X's WHITE HERB restored its status!"
 */
export class RestoreStatsHeldAttr extends HeldItemAttr {
  static key = 'RestoreStatsHeldAttr';
  static defaultTrigger = ['endTurn', 'moveEnd', 'switchIn'];

  canApply(p) {
    return Object.values(p.holder.stages ?? {}).some(v => v < 0);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    const reset = {};
    for (const [stat, v] of Object.entries(holder.stages)) if (v < 0 && stat !== 'special') reset[stat] = 0;
    ctx.setStatStages(holder, reset);
    ctx.message('itemRestoredStatus', { pokemon: holder, item: item.id });
    ctx.consumeItem(holder);
    return true;
  }
}
