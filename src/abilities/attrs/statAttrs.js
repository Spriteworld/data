import AbAttr from '../AbAttr.js';

// ─── Abilities that change stat stages (Gen 4 / Gen 5) ──────────────────────
// Stage changes go through `ctx.changeStatStages` with `byAbility`, silently, followed by the
// ability's own text. Simple / Contrary scale the change inside the ctx (mechanics/abilityDamage.js
// abilityStatDelta), so the attrs here ask for the nominal amount.

/** Stages Moody can pick (accuracy and evasion included in Gen 5). */
export const MOODY_STATS = ['attack', 'defense', 'spAttack', 'spDefense', 'speed', 'accuracy', 'evasion'];

/** Raise or lower the holder's stages and print "X's ABILITY raised its STAT!" per stat that moved. */
function boost(p, changes) {
  const { ctx, holder } = p;
  const applied = ctx.changeStatStages(holder, changes, { source: holder, self: true, silent: true, byAbility: true });
  let any = false;
  for (const [stat, n] of Object.entries(applied)) {
    if (!n) continue;
    any = true;
    ctx.message(n > 0 ? 'abilityRaisedStat' : 'abilityLoweredStat', { pokemon: holder, ability: p.ability.id, stat });
  }
  return any;
}

/** Whether a stage can still move that way (Simple / Contrary aside). */
const canMove = (view, stat, delta) => (delta > 0 ? (view.stages?.[stat] ?? 0) < 6 : (view.stages?.[stat] ?? 0) > -6);

/** The afterHit conditions every "when hit" ability shares: another battler's move hurt the holder. */
function hurtBy(p) {
  return p.user !== p.holder && p.damage > 0 && !p.behindSubstitute;
}

/** Whether the move that hit was physical (the engine passes `physical`; the Gen 4+ split otherwise). */
const physicalHit = p => p.physical ?? p.move.category === 'PHYSICAL';

// ─── Switch-in ──────────────────────────────────────────────────────────────

/**
 * Download (Gen 4): on switch-in, compare the foes' summed Defense with their summed Sp. Def (stat
 * values with stages): Attack +1 when Defense is lower, otherwise Sp. Atk +1. No foe: nothing.
 */
export class DownloadAbAttr extends AbAttr {
  static key = 'DownloadAbAttr';
  static defaultTrigger = 'switchIn';
  static showAbility = false;

  canApply(p) {
    return !p.holder.fainted && p.ctx.opponents(p.holder).some(f => !f.fainted);
  }

  apply(p) {
    const foes = p.ctx.opponents(p.holder).filter(f => !f.fainted);
    const sum = stat => foes.reduce((n, f) => n + (f.stats?.[stat] ?? 0), 0);
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return boost(p, sum('defense') < sum('spDefense') ? { attack: 1 } : { spAttack: 1 });
  }
}

// ─── When hit ───────────────────────────────────────────────────────────────

/**
 * A stat change when a move of one of `types` (or of a category) hurts the holder: Justified (Dark:
 * Attack +1), Rattled (Bug / Ghost / Dark: Speed +1), Weak Armor (physical: Defense −1, Speed +1).
 * Gen 5. A hit into a Substitute doesn't count.
 */
export class HitStatAbAttr extends AbAttr {
  static key = 'HitStatAbAttr';
  static defaultTrigger = 'afterHit';
  static showAbility = false;

  /**
   * @param {Object.<string, number>} changes - stage changes
   * @param {{types?: string[], physical?: boolean}} when
   * @param {object} [opts] - AbAttr opts
   */
  constructor(changes, when, opts = {}) {
    super(opts);
    this.changes = changes;
    this.types = when.types ? new Set(when.types) : null;
    this.physical = !!when.physical;
  }

  canApply(p) {
    if (!hurtBy(p) || p.holder.fainted) return false;
    if (this.types && !this.types.has(p.moveType ?? p.move.type)) return false;
    if (this.physical && !physicalHit(p)) return false;
    return Object.entries(this.changes).some(([stat, n]) => canMove(p.holder, stat, n));
  }

  apply(p) {
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return boost(p, this.changes);
  }
}

/**
 * Anger Point (Gen 4): a critical hit that hurts the holder (not its Substitute) maxes its Attack:
 * "X's ANGER POINT maxed its ATTACK!". The engine passes `crit` with afterHit.
 */
export class AngerPointAbAttr extends AbAttr {
  static key = 'AngerPointAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    return hurtBy(p) && !!p.crit && !p.holder.fainted && (p.holder.stages?.attack ?? 0) < 6;
  }

  apply(p) {
    const { ctx, holder } = p;
    ctx.setStatStages(holder, { ...holder.stages, attack: 6 });
    ctx.message('maxedAttack', { pokemon: holder, ability: p.ability.id });
    return true;
  }
}

/**
 * Steadfast (Gen 4): Speed +1 whenever the holder flinches (`afterFlinch`, run by the engine when the
 * flinch stops its move).
 */
export class SteadfastAbAttr extends AbAttr {
  static key = 'SteadfastAbAttr';
  static defaultTrigger = 'afterFlinch';
  static showAbility = false;

  canApply(p) {
    return !p.holder.fainted && canMove(p.holder, 'speed', 1);
  }

  apply(p) {
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return boost(p, { speed: 1 });
  }
}

/**
 * Defiant (Gen 5): Attack +2 after another battler lowers any of the holder's stats (`afterStatDrop`,
 * once per call of changeStatStages that dropped something). Not after its own moves.
 */
export class DefiantAbAttr extends AbAttr {
  static key = 'DefiantAbAttr';
  static defaultTrigger = 'afterStatDrop';
  static showAbility = false;

  /** @param {Object.<string, number>} [changes] */
  constructor(changes = { attack: 2 }, opts = {}) {
    super(opts);
    this.changes = changes;
  }

  canApply(p) {
    return !!p.source && p.source !== p.holder && !p.holder.fainted
      && Object.entries(this.changes).some(([stat, n]) => canMove(p.holder, stat, n));
  }

  apply(p) {
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return boost(p, this.changes);
  }
}

// ─── When attacking ─────────────────────────────────────────────────────────

/**
 * Moxie (Gen 5): Attack +1 when the holder's move knocks out a target (`afterAttack` with
 * `p.target.fainted`).
 */
export class MoxieAbAttr extends AbAttr {
  static key = 'MoxieAbAttr';
  static defaultTrigger = 'afterAttack';
  static showAbility = false;

  canApply(p) {
    return !!p.target && p.target !== p.holder && p.target.fainted && !p.holder.fainted && canMove(p.holder, 'attack', 1);
  }

  apply(p) {
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return boost(p, { attack: 1 });
  }
}

// ─── End of turn ────────────────────────────────────────────────────────────

/**
 * Moody (Gen 5): at the end of each turn one stat that can rise goes up two stages and a different one
 * that can fall goes down one (labels `moodyUp`, `moodyDown`). Accuracy and evasion are included.
 */
export class MoodyAbAttr extends AbAttr {
  static key = 'MoodyAbAttr';
  static defaultTrigger = 'endTurn';
  static showAbility = false;

  canApply(p) {
    return !p.holder.fainted;
  }

  apply(p) {
    const { ctx, holder } = p;
    const up = MOODY_STATS.filter(s => canMove(holder, s, 1));
    const raise = up.length ? up[ctx.rng.int(up.length, 'moodyUp')] : null;
    const down = MOODY_STATS.filter(s => s !== raise && canMove(holder, s, -1));
    const lower = down.length ? down[ctx.rng.int(down.length, 'moodyDown')] : null;
    if (!raise && !lower) return false;
    ctx.showAbility?.(holder, p.ability.id);
    const changes = {};
    if (raise) changes[raise] = 2;
    if (lower) changes[lower] = -1;
    return boost(p, changes);
  }
}
