import AbAttr from '../AbAttr.js';
import { abilityIs } from '../../mechanics/util.js';
import { VOLATILE } from '../../volatile.js';
import { isRainy, isSunny, weatherFor, weatherIs } from '../../weather.js';
import { statusKind, PROBLEM_NAME } from './immunityAttrs.js';

// ─── End of turn (pokeemerald ABILITYEFFECT_ENDTURN) ────────────────────────
// Runs per battler after Ingrain and before the held-item step, only while the holder has HP.

/**
 * Rain Dish: in rain (with the weather in effect), heals maxHP/16 (min 1) when below full HP.
 * "X's RAIN DISH restored its HP a little!"
 */
export class RainDishAbAttr extends AbAttr {
  static key = 'RainDishAbAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    const { holder, ctx } = p;
    return !holder.fainted && isRainy(weatherFor(ctx.weather, holder.holdEffect)) && holder.hp < holder.maxHp;
  }

  apply(p) {
    const { ctx, holder } = p;
    ctx.message('restoredHpALittle', { pokemon: holder, ability: p.ability.id });
    ctx.heal(holder, Math.max(1, Math.floor(holder.maxHp / 16)), { cause: 'ability', silent: true });
    return true;
  }
}

/**
 * Shed Skin: a 1-in-3 chance (label `shedSkin`; 30% from Gen 5) to cure any status, ending Nightmare too.
 * "X's SHED SKIN cured its poison problem!"
 */
export class ShedSkinAbAttr extends AbAttr {
  static key = 'ShedSkinAbAttr';
  static defaultTrigger = 'endTurn';

  /** @param {{percent?: number}} [opts] - `percent` (Gen 5: 30) replaces the 1-in-3 roll with a d100 */
  constructor(opts = {}) {
    super(opts);
    this.percent = opts.percent ?? null;
  }

  canApply(p) {
    if (p.holder.fainted || !p.holder.status) return false;
    return this.percent ? p.ctx.rng.int(100, 'shedSkin') < this.percent : p.ctx.rng.int(3, 'shedSkin') === 0;
  }

  apply(p) {
    const { ctx, holder } = p;
    const kind = statusKind(holder.status);
    ctx.cureStatus(holder, { silent: true });
    ctx.removeTag(holder, VOLATILE.NIGHTMARE, { silent: true });
    ctx.message('abilityCuredProblem', { pokemon: holder, ability: p.ability.id, status: PROBLEM_NAME[kind] ?? '' });
    return true;
  }
}

/**
 * Speed Boost: Speed +1 at the end of every turn except one the holder switched in during
 * (`holder.isFirstTurn`; pokeemerald `isFirstTurn != 2`; leads and end-of-turn replacements
 * boost on their first end of turn). "X's SPEED BOOST raised its SPEED!"
 */
export class SpeedBoostAbAttr extends AbAttr {
  static key = 'SpeedBoostAbAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    const { holder } = p;
    return !holder.fainted && !holder.isFirstTurn && (holder.stages?.speed ?? 0) < 6;
  }

  apply(p) {
    const { ctx, holder } = p;
    ctx.changeStatStages(holder, { speed: 1 }, { source: holder, silent: true, byAbility: true });
    ctx.message('speedBoostRaised', { pokemon: holder, ability: p.ability.id });
    return true;
  }
}

/**
 * Truant. The holder keeps a VOLATILE.TRUANT flag (`{ loafing }`, set with `updateTag`, no events):
 * - `switchIn`: a holder sent out mid-battle starts with `loafing: true`, which the end of the
 *   turn flips, so it acts on its next turn (pokeemerald switchineffects truantCounter = 1; a
 *   replacement sent out after the end of turn therefore loafs first). Battle-start leads
 *   (`p.battleStart`) start at `false`.
 * - `endTurn`: flips the flag (silent, no popup).
 * - `beforeMove` (pokeemerald CANCELLER_TRUANT, after sleep / freeze, before recharge): while
 *   loafing, the move fails: "X is loafing around!" (`p.blocked`).
 * Focus Punch's setup and Pursuit's switch hit also skip a loafing battler (engine).
 */
export class TruantAbAttr extends AbAttr {
  static key = 'TruantAbAttr';
  static defaultTrigger = ['switchIn', 'endTurn', 'beforeMove'];
  static showAbility = false;

  canApply(p) {
    if (p.hook === 'beforeMove') return !!p.holder.getTag(VOLATILE.TRUANT)?.loafing;
    return !p.holder.fainted;
  }

  apply(p) {
    const { ctx, holder } = p;
    if (p.hook === 'switchIn') {
      ctx.updateTag(holder, VOLATILE.TRUANT, { loafing: !p.battleStart });
      return true;
    }
    if (p.hook === 'endTurn') {
      ctx.updateTag(holder, VOLATILE.TRUANT, { loafing: !holder.getTag(VOLATILE.TRUANT)?.loafing });
      return true;
    }
    ctx.message('loafingAround', { pokemon: holder });
    p.blocked = true;
    return true;
  }
}

/** Whether a battler with Truant is loafing this turn (for Focus Punch / Pursuit). */
export function isLoafing(view) {
  return abilityIs(view, 'TRUANT') && !!view.getTag?.(VOLATILE.TRUANT)?.loafing;
}

// ─── Move flow ──────────────────────────────────────────────────────────────

/**
 * Damp: Self-Destruct / Explosion fail while any battler on the field (the user too) has Damp,
 * after the attack string and PP use (pokeemerald Cmd_tryexplosion):
 * "X's DAMP prevents Y from using EXPLOSION!" Hook `preExplode` runs on every battler.
 */
export class DampAbAttr extends AbAttr {
  static key = 'DampAbAttr';
  static defaultTrigger = 'preExplode';

  apply(p) {
    p.ctx.message('preventsUsage', { pokemon: p.holder, ability: p.ability.id, target: p.user, move: p.move.id });
    p.blocked = true;
    return true;
  }
}

/** Natural Cure: switching out silently cures the status (pokeemerald Cmd_switchoutabilities). */
export class NaturalCureAbAttr extends AbAttr {
  static key = 'NaturalCureAbAttr';
  static defaultTrigger = 'switchOut';
  static showAbility = false;

  canApply(p) {
    return !!p.holder.status;
  }

  apply(p) {
    p.ctx.cureStatus(p.holder, { silent: true });
    return true;
  }
}

// ─── Gen 4 / Gen 5 end of turn ──────────────────────────────────────────────

/**
 * HP from the weather each end of turn: `fraction` of max HP (min 1), healed when positive (below
 * full HP only), lost when negative. Ice Body (hail +1/16), Dry Skin (rain +1/8, sun −1/8), Solar
 * Power (sun −1/8). "X's ABILITY restored its HP a little!" / "X was hurt by its ABILITY!".
 */
export class WeatherHpAbAttr extends AbAttr {
  static key = 'WeatherHpAbAttr';
  static defaultTrigger = 'endTurn';

  /**
   * @param {string} weather - WEATHER key
   * @param {number} fraction - e.g. 1/16 or -1/8
   */
  constructor(weather, fraction, opts = {}) {
    super(opts);
    this.weather = weather;
    this.fraction = fraction;
  }

  canApply(p) {
    const { holder, ctx } = p;
    if (holder.fainted || !weatherIs(weatherFor(ctx.weather, holder.holdEffect), this.weather)) return false;
    return this.fraction < 0 || holder.hp < holder.maxHp;
  }

  apply(p) {
    const { ctx, holder } = p;
    const n = Math.max(1, Math.floor(holder.maxHp * Math.abs(this.fraction)));
    if (this.fraction > 0) {
      ctx.message('restoredHpALittle', { pokemon: holder, ability: p.ability.id });
      ctx.heal(holder, n, { cause: 'ability', silent: true });
    } else {
      ctx.message('hurtByOwnAbility', { pokemon: holder, ability: p.ability.id });
      ctx.damage(holder, n, { cause: 'ability', source: holder, silent: true });
    }
    return true;
  }
}

/** Hydration (Gen 4): cures any status at the end of a turn in rain. */
export class HydrationAbAttr extends AbAttr {
  static key = 'HydrationAbAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    return !p.holder.fainted && !!p.holder.status && isRainy(weatherFor(p.ctx.weather, p.holder.holdEffect));
  }

  apply(p) {
    const { ctx, holder } = p;
    const kind = statusKind(holder.status);
    ctx.cureStatus(holder, { silent: true });
    ctx.removeTag(holder, VOLATILE.NIGHTMARE, { silent: true });
    ctx.message('abilityCuredProblem', { pokemon: holder, ability: p.ability.id, status: PROBLEM_NAME[kind] ?? '' });
    return true;
  }
}

/** Bad Dreams (Gen 4): each sleeping foe loses maxHP/8 (min 1) at the end of the turn: "X is tormented!". */
export class BadDreamsAbAttr extends AbAttr {
  static key = 'BadDreamsAbAttr';
  static defaultTrigger = 'endTurn';

  foes(p) {
    return p.ctx.opponents(p.holder).filter(f => !f.fainted && statusKind(f.status) === 'SLEEP');
  }

  canApply(p) {
    return !p.holder.fainted && this.foes(p).length > 0;
  }

  apply(p) {
    const { ctx, holder } = p;
    for (const foe of this.foes(p)) {
      ctx.message('tormented', { pokemon: foe });
      ctx.damage(foe, Math.max(1, Math.floor(foe.maxHp / 8)), { cause: 'ability', source: holder, silent: true });
    }
    return true;
  }
}

/** Whether a held item id is a Berry. */
export const isBerry = item => /(^|_)BERRY$/.test(String(item ?? '').toUpperCase().replace(/[\s-]+/g, '_'));

/**
 * Harvest (Gen 5): an item-less holder whose last used-up item was a Berry gets it back at the end of
 * the turn, half the time (label `harvest`), always in sun: "X harvested one ITEM!".
 */
export class HarvestAbAttr extends AbAttr {
  static key = 'HarvestAbAttr';
  static defaultTrigger = 'endTurn';

  canApply(p) {
    const { holder, ctx } = p;
    if (holder.fainted || holder.item || !isBerry(holder.usedItem)) return false;
    return isSunny(ctx.weather) || ctx.rng.int(2, 'harvest') === 0;
  }

  apply(p) {
    const { ctx, holder } = p;
    const item = holder.usedItem;
    ctx.setItem(holder, item, { recycled: true });
    ctx.message('harvestedItem', { pokemon: holder, item });
    return true;
  }
}

/** Healer (Gen 5): each ally with a status is cured 3 in 10 at the end of the turn (label `healer`). */
export class HealerAbAttr extends AbAttr {
  static key = 'HealerAbAttr';
  static defaultTrigger = 'endTurn';
  static showAbility = false;

  canApply(p) {
    return !p.holder.fainted && p.ctx.allies(p.holder).some(a => !a.fainted && a.status);
  }

  apply(p) {
    const { ctx, holder } = p;
    let any = false;
    for (const ally of ctx.allies(holder).filter(a => !a.fainted && a.status)) {
      if (ctx.rng.int(10, 'healer') >= 3) continue;
      const kind = statusKind(ally.status);
      ctx.showAbility?.(holder, p.ability.id);
      ctx.cureStatus(ally, { silent: true });
      ctx.message('healerCured', { pokemon: holder, ability: p.ability.id, target: ally, status: PROBLEM_NAME[kind] ?? '' });
      any = true;
    }
    return any;
  }
}

/** Regenerator (Gen 5): switching out silently restores maxHP/3. */
export class RegeneratorAbAttr extends AbAttr {
  static key = 'RegeneratorAbAttr';
  static defaultTrigger = 'switchOut';
  static showAbility = false;

  canApply(p) {
    return !p.holder.fainted && p.holder.hp < p.holder.maxHp;
  }

  apply(p) {
    p.ctx.heal(p.holder, Math.floor(p.holder.maxHp / 3), { cause: 'ability', silent: true });
    return true;
  }
}
