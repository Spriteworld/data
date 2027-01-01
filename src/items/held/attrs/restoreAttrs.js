import HeldItemAttr from '../HeldItemAttr.js';
import { restoredHp } from '../restoredHp.js';
import { VOLATILE } from '../../../volatile.js';
import { NATURES } from '../../../pokemon/natures/definitions.js';
import { STATS } from '../../../stats.js';
import { genNumber, abilityIs } from '../../../mechanics/util.js';
import { rollConfusionTurns } from '../../../mechanics/status.js';
import { labelled } from '../../../moves/attrs/util.js';

// ─── End-of-turn restore items ──────────────────────────────────────────────
// Gen 3: pokeemerald ItemBattleEffects(ITEMEFFECT_NORMAL) at ENDTURN_ITEMS1 (moveTurn FALSE).
// HP berries, pinch berries, Leftovers and Leppa need !moveTurn, so they act only at the end of
// the turn. Gen 2: pokecrystal HandleLeftovers / HandleMysteryberry / HandleHPHealingItem.

const gen = p => genNumber(p.ctx.generation);
const consume = p => p.ctx.consumeItem(p.holder);
const SKETCH_ID = 166;

/**
 * Oran / Sitrus Berry, Berry Juice, Gen 2 Berry / Gold Berry: heal `param` HP (Sitrus from Gen 4:
 * a quarter of max HP; capped at max HP) once HP is low.
 * - Gen 3: at hp <= maxHP/2. "X's ITEM restored health!"
 * - Gen 2: below half (hp*2 < maxHP). "X recovered using a ITEM!"
 */
export class RestoreHpHeldAttr extends HeldItemAttr {
  static key = 'RestoreHpHeldAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    const { holder } = p;
    if (p.moveTurn || holder.hp >= holder.maxHp) return false;
    return gen(p) === 2 ? holder.hp * 2 < holder.maxHp : holder.hp <= Math.floor(holder.maxHp / 2);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    if (gen(p) === 2) ctx.message('recoveredUsingItem', { pokemon: holder, item: item.id });
    else ctx.message('itemRestoredHealth', { pokemon: holder, item: item.id });
    ctx.heal(holder, restoredHp(item, holder.maxHp), { cause: 'item', silent: true });
    consume(p);
    return true;
  }
}

/**
 * Leftovers: maxHP/16 (min 1) when below max HP; never used up.
 * Gen 3 "X's LEFTOVERS restored its HP a little!"; Gen 2 "X recovered with LEFTOVERS."
 */
export class LeftoversHeldAttr extends HeldItemAttr {
  static key = 'LeftoversHeldAttr';
  static defaultTrigger = 'leftovers';

  canApply(p) {
    return !p.moveTurn && p.holder.hp < p.holder.maxHp;
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.message(gen(p) === 2 ? 'recoveredWithItem' : 'itemRestoredHpALittle', { pokemon: holder, item: item.id });
    ctx.heal(holder, Math.max(1, Math.floor(holder.maxHp / 16)), { cause: 'item', silent: true });
    return true;
  }
}

/**
 * Leppa Berry / Mysteryberry: the first move with 0 PP gets PP back.
 * - Gen 3: `param` (10), capped at max. "X's LEPPA BERRY restored MOVE's PP!"
 * - Gen 2: 5 (Sketch 1), capped at max. "X recovered PP using MYSTERYBERRY."
 */
export class RestorePpHeldAttr extends HeldItemAttr {
  static key = 'RestorePpHeldAttr';
  static defaultTrigger = 'ppRestore';

  canApply(p) {
    return !p.moveTurn && p.holder.moveSlots.some(s => s.id && s.pp === 0);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    const slot = holder.moveSlots.findIndex(s => s.id && s.pp === 0);
    const move = holder.moveSlots[slot];
    const amount = gen(p) === 2 && move.id === SKETCH_ID ? 1 : item.param;
    ctx.restorePp(holder, slot, Math.min(amount, move.maxPp));
    if (gen(p) === 2) ctx.message('recoveredPpUsing', { pokemon: holder, item: item.id });
    else ctx.message('itemRestoredPp', { pokemon: holder, item: item.id, move: move.id });
    consume(p);
    return true;
  }
}

// ─── Gen 3 pinch berries ────────────────────────────────────────────────────

/** Flavour → the stat a nature that dislikes it lowers (pokeemerald gPokeblockFlavorCompatibilityTable). */
const FLAVOR_STAT = {
  SPICY: STATS.ATTACK, DRY: STATS.SPECIAL_ATTACK, SWEET: STATS.SPEED, BITTER: STATS.SPECIAL_DEFENSE, SOUR: STATS.DEFENSE,
};

/** Whether a nature dislikes a flavour (it lowers that flavour's stat; neutral natures like all). */
export function dislikesFlavor(nature, flavor) {
  const n = NATURES[String(nature ?? '').toUpperCase()];
  return !!n && n.increase !== n.decrease && n.decrease === FLAVOR_STAT[flavor];
}

/**
 * Figy / Wiki / Mago / Aguav / Iapapa Berry (CONFUSE_<FLAVOR>): at hp <= maxHP/2, heal maxHP/param
 * (min 1); a holder whose nature dislikes the flavour is then confused (pokeemerald
 * BattleScript_BerryConfuseHealEnd2). "X's ITEM restored health!", "For X, ITEM was too spicy!"
 */
export class ConfuseBerryHeldAttr extends HeldItemAttr {
  static key = 'ConfuseBerryHeldAttr';
  static defaultTrigger = 'endTurn';

  /** @param {'SPICY'|'DRY'|'SWEET'|'BITTER'|'SOUR'} flavor */
  constructor(flavor, opts = {}) {
    super(opts);
    this.flavor = flavor;
  }

  canApply(p) {
    const { holder } = p;
    return !p.moveTurn && holder.hp < holder.maxHp && holder.hp <= Math.floor(holder.maxHp / 2);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.message('itemRestoredHealth', { pokemon: holder, item: item.id });
    ctx.heal(holder, Math.max(1, Math.floor(holder.maxHp / item.param)), { cause: 'item', silent: true });
    if (dislikesFlavor(holder.nature, this.flavor)) {
      ctx.message('itemTooFlavored', { pokemon: holder, item: item.id, flavor: this.flavor.toLowerCase() });
      const turns = rollConfusionTurns(labelled(ctx.rng, 'confusionTurns'), ctx.generation);
      ctx.addTag(holder, VOLATILE.CONFUSED, { turns }, { source: holder });
    }
    consume(p);
    return true;
  }
}

/** Stat keys for Starf Berry, in pokeemerald STAT_ATK.. order. */
const STARF_STATS = ['attack', 'defense', 'speed', 'spAttack', 'spDefense'];

/** Gluttony (Gen 4 ability): a quarter-HP pinch Berry is eaten at half HP. */
const pinchDivisor = p => (p.item.param === 4 && abilityIs(p.holder, 'GLUTTONY') ? 2 : p.item.param);
const pinch = p => !p.moveTurn && p.holder.hp <= Math.floor(p.holder.maxHp / pinchDivisor(p));

/**
 * Liechi / Ganlon / Salac / Petaya / Apicot Berry: at hp <= maxHP/param (4), +1 to the stat if
 * it can rise. "Using ITEM, the ATTACK of X rose!"
 */
export class StatUpBerryHeldAttr extends HeldItemAttr {
  static key = 'StatUpBerryHeldAttr';
  static defaultTrigger = 'endTurn';

  /** @param {string} stat - Stage key ('attack' …) */
  constructor(stat, opts = {}) {
    super(opts);
    this.stat = stat;
  }

  canApply(p) {
    return pinch(p) && (p.holder.stages?.[this.stat] ?? 0) < 6;
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.changeStatStages(holder, { [this.stat]: 1 }, { source: holder, self: true, silent: true });
    ctx.message('itemStatRose', { pokemon: holder, item: item.id, stat: this.stat });
    consume(p);
    return true;
  }
}

/** Lansat Berry (CRITICAL_UP): at hp <= maxHP/param, Focus Energy. "X used ITEM to get pumped!" */
export class FocusEnergyBerryHeldAttr extends HeldItemAttr {
  static key = 'FocusEnergyBerryHeldAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    return pinch(p) && !p.holder.hasTag(VOLATILE.FOCUS_ENERGY);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    ctx.addTag(holder, VOLATILE.FOCUS_ENERGY, {}, { source: holder, silent: true });
    ctx.message('itemGotPumped', { pokemon: holder, item: item.id });
    consume(p);
    return true;
  }
}

/**
 * Starf Berry (RANDOM_STAT_UP): at hp <= maxHP/param, +2 to a random stat (Attack … Sp. Def)
 * that can still rise (label `starfBerry`, rerolled until one can).
 * "Using STARF BERRY, the DEFENSE of X sharply rose!"
 */
export class RandomStatUpBerryHeldAttr extends HeldItemAttr {
  static key = 'RandomStatUpBerryHeldAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    return pinch(p) && STARF_STATS.some(s => (p.holder.stages?.[s] ?? 0) < 6);
  }

  apply(p) {
    const { ctx, holder, item } = p;
    let stat;
    do stat = STARF_STATS[ctx.rng.int(5, 'starfBerry')];
    while ((holder.stages?.[stat] ?? 0) >= 6);
    ctx.changeStatStages(holder, { [stat]: 2 }, { source: holder, self: true, silent: true });
    ctx.message('itemStatSharplyRose', { pokemon: holder, item: item.id, stat });
    consume(p);
    return true;
  }
}
