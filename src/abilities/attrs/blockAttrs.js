import AbAttr from '../AbAttr.js';
import { VOLATILE } from '../../volatile.js';
import { MOVE_FLAG, hasFlag } from '../../moves/flags.js';
import { hasStatus } from '../../mechanics/util.js';

// ─── moveBlock: before Magic Coat and Protect ───────────────────────────────

/**
 * Soundproof (pokeemerald ABILITYEFFECT_MOVES_BLOCK in Cmd_attackcanceler): a SOUND-flagged move
 * aimed at the holder fails after PP is spent ("X's SOUNDPROOF blocks Y!"). Perish Song and Heal
 * Bell aren't in the sound table; their own attrs check Soundproof per battler.
 */
export class SoundBlockAbAttr extends AbAttr {
  static key = 'SoundBlockAbAttr';
  static defaultTrigger = 'moveBlock';

  canApply(p) {
    return p.user !== p.holder && hasFlag(p.move, MOVE_FLAG.SOUND);
  }

  apply(p) {
    p.ctx.message('soundproofBlocks', { pokemon: p.holder, ability: p.ability.id, move: p.move.id });
    p.blocked = true;
    return true;
  }
}

// ─── absorb: after the hit roll and Protect, before damage ──────────────────

/**
 * Volt Absorb / Water Absorb / Dry Skin (pokeemerald ABILITYEFFECT_ABSORBING): a damaging move of
 * `type` aimed at the holder is absorbed (status moves too with `statusMoves`). Heals maxHP/4 (min 1) — "X restored HP using its ABILITY!" —
 * or at full HP "X's ABILITY made MOVE useless!".
 */
export class TypeAbsorbHealAbAttr extends AbAttr {
  static key = 'TypeAbsorbHealAbAttr';
  static defaultTrigger = 'absorb';

  /**
   * @param {string} type - TYPES key
   * @param {{statusMoves?: boolean}} [opts] - `statusMoves`: status moves of the type are absorbed too
   *   (Volt Absorb from Gen 4: Thunder Wave; Water Absorb / Dry Skin from Gen 5: Soak)
   */
  constructor(type, opts = {}) {
    super(opts);
    this.type = type;
    this.statusMoves = !!opts.statusMoves;
  }

  canApply(p) {
    return p.user !== p.holder && (p.moveType ?? p.move.type) === this.type && (this.statusMoves || (p.move.power ?? 0) > 0);
  }

  apply(p) {
    const { ctx, holder } = p;
    if (holder.hp >= holder.maxHp) {
      ctx.message('madeMoveUseless', { pokemon: holder, ability: p.ability.id, move: p.move.id });
    } else {
      ctx.heal(holder, Math.max(1, Math.floor(holder.maxHp / 4)), { silent: true, source: holder });
      ctx.message('restoredHpUsingAbility', { pokemon: holder, ability: p.ability.id });
    }
    p.blocked = true;
    return true;
  }
}

/**
 * Lightning Rod (Gen 5+) and later abilities like it: a move of `type` aimed at the holder, status
 * moves too, is absorbed and raises `stat` one stage — "X's ABILITY raised its STAT!" — or at +6
 * "X's ABILITY made MOVE ineffective!". Lightning Rod's is `{ since: 5 }` (AbAttr `since`, read
 * against the `abilityGen` battle feature): before Gen 5 Lightning Rod only redirects.
 */
export class TypeAbsorbStatAbAttr extends AbAttr {
  static key = 'TypeAbsorbStatAbAttr';
  static defaultTrigger = 'absorb';

  /**
   * @param {string} type - TYPES key
   * @param {string} stat - stage key ('spAttack')
   * @param {object} [opts] - AbAttr opts (`since`, `until`, …)
   */
  constructor(type, stat, opts = {}) {
    super(opts);
    this.type = type;
    this.stat = stat;
  }

  canApply(p) {
    return p.user !== p.holder && (p.moveType ?? p.move.type) === this.type;
  }

  apply(p) {
    const { ctx, holder } = p;
    if ((holder.stages?.[this.stat] ?? 0) >= 6) {
      ctx.message('madeMoveIneffective', { pokemon: holder, ability: p.ability.id, move: p.move.id });
    } else {
      ctx.changeStatStages(holder, { [this.stat]: 1 }, { source: holder, silent: true, byAbility: true });
      ctx.message('abilityRaisedStat', { pokemon: holder, ability: p.ability.id, stat: this.stat });
    }
    p.blocked = true;
    return true;
  }
}

/**
 * Flash Fire (pokeemerald ABILITYEFFECT_ABSORBING): any Fire move aimed at a holder that isn't
 * frozen (Gen 3–4; any holder from Gen 5, `whileFrozen`) is absorbed (status moves too: Will-O-Wisp). The first time it sets VOLATILE.FLASH_FIRE
 * (×1.5 Fire damage; the formula reads `attacker.flashFire`) — "X's FLASH FIRE raised its FIRE
 * power!" — afterwards "X's FLASH FIRE made MOVE ineffective!". The flag clears on switch-out and
 * isn't Baton Passed.
 */
export class FlashFireAbAttr extends AbAttr {
  static key = 'FlashFireAbAttr';
  static defaultTrigger = 'absorb';

  /** @param {{whileFrozen?: boolean}} [opts] - `whileFrozen`: works on a frozen holder (Gen 5+) */
  constructor(opts = {}) {
    super(opts);
    this.whileFrozen = !!opts.whileFrozen;
  }

  canApply(p) {
    return p.user !== p.holder && (p.moveType ?? p.move.type) === 'FIRE' && (this.whileFrozen || !hasStatus(p.holder.status, 'FREEZE'));
  }

  apply(p) {
    const { ctx, holder } = p;
    if (holder.hasTag(VOLATILE.FLASH_FIRE)) {
      ctx.message('madeMoveIneffective', { pokemon: holder, ability: p.ability.id, move: p.move.id });
    } else {
      ctx.addTag(holder, VOLATILE.FLASH_FIRE, {}, { silent: true });
      ctx.message('flashFireRaised', { pokemon: holder, ability: p.ability.id });
    }
    p.blocked = true;
    return true;
  }
}
