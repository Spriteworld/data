import AbAttr from '../AbAttr.js';
import { VOLATILE } from '../../volatile.js';
import { hasStatus } from '../../mechanics/util.js';
import { weatherFor, weatherIs } from '../../weather.js';

/** The status kind a STATUS value belongs to ('TOXIC' counts as poison). */
export function statusKind(status) {
  for (const kind of ['TOXIC', 'POISON', 'BURN', 'PARALYZE', 'SLEEP', 'FREEZE']) {
    if (hasStatus(status, kind)) return kind === 'TOXIC' ? 'POISON' : kind;
  }
  return null;
}

/** pokeemerald gStatusConditionString_* names for "cured its X problem!". */
export const PROBLEM_NAME = { POISON: 'poison', BURN: 'burn', PARALYZE: 'paralysis', SLEEP: 'sleep', FREEZE: 'ice' };
const TAG_PROBLEM_NAME = { [VOLATILE.CONFUSED]: 'confusion', [VOLATILE.INFATUATED]: 'love' };

/** Show the popup and print `key` with the holder's ability. */
function announce(p, key, extra = {}) {
  p.ctx.showAbility?.(p.holder, p.ability.id);
  p.ctx.message(key, { pokemon: p.holder, ability: p.ability.id, ...extra });
}

/**
 * The text when an ability stops a status that an ability caused (Static on a Limber attacker,
 * Synchronize on an Immunity holder): "{holder}'s {ABIL} prevents {source}'s {ABIL} from
 * working!" (pokeemerald B_MSG_ABILITY_PREVENTS_ABILITY_STATUS).
 */
function announceBlocked(p, key) {
  if (p.byAbility) announce(p, 'abilityPreventsAbility', { target: p.source, otherAbility: p.sourceAbility });
  else if (key) announce(p, key);
}

// ─── Non-volatile status ────────────────────────────────────────────────────

/**
 * Immunity / Limber / Water Veil / Insomnia / Vital Spirit / Magma Armor.
 * - `preStatus`: blocks the statuses in `kinds`. Text only when the effect was primary or certain
 *   (`p.announce`): `message` ("prevents poisoning!"), or the ability-vs-ability text; sleep and
 *   freeze are always silent (pokeemerald SetMoveEffect).
 * - `cureCheck` (pokeemerald ABILITYEFFECT_IMMUNITY, after every move and switch-in): a holder
 *   that has one of the statuses anyway (it got the ability by Trace / Skill Swap) is cured —
 *   "X's ABILITY cured its poison problem!". Sleep also ends Nightmare.
 */
export class StatusImmunityAbAttr extends AbAttr {
  static key = 'StatusImmunityAbAttr';
  static defaultTrigger = ['preStatus', 'cureCheck'];
  static showAbility = false;

  /**
   * @param {string[]} kinds - 'POISON' | 'BURN' | 'PARALYZE' | 'SLEEP' | 'FREEZE'
   * @param {string|null} [message] - Template for a primary / certain status, null = silent
   */
  constructor(kinds, message = null, opts = {}) {
    super(opts);
    this.kinds = new Set(kinds);
    this.message = message;
  }

  canApply(p) {
    const kind = statusKind(p.hook === 'cureCheck' ? p.holder.status : p.status);
    return !!kind && this.kinds.has(kind) && !(p.hook === 'cureCheck' && p.holder.fainted);
  }

  apply(p) {
    if (p.hook === 'cureCheck') {
      const kind = statusKind(p.holder.status);
      p.ctx.cureStatus(p.holder, { silent: true });
      if (kind === 'SLEEP') p.ctx.removeTag(p.holder, VOLATILE.NIGHTMARE, { silent: true });
      announce(p, 'abilityCuredProblem', { status: PROBLEM_NAME[kind] });
      return true;
    }
    if (p.announce && this.message) announceBlocked(p, this.message);
    return true;
  }
}

// ─── Volatile tags ──────────────────────────────────────────────────────────

/**
 * Own Tempo (confusion) / Oblivious (infatuation) / Inner Focus (flinch).
 * - `preTag`: blocks the tag. Text only when the effect was primary or certain (Fake Out's flinch);
 *   a secondary confusion is stopped silently.
 * - `cureCheck`: removes the tag if the holder has it anyway (not flinch).
 */
export class TagImmunityAbAttr extends AbAttr {
  static key = 'TagImmunityAbAttr';
  static defaultTrigger = ['preTag', 'cureCheck'];
  static showAbility = false;

  /**
   * @param {string} tag - VOLATILE key
   * @param {string|null} [message]
   */
  constructor(tag, message = null, opts = {}) {
    super(opts);
    this.tag = tag;
    this.message = message;
  }

  canApply(p) {
    if (p.hook === 'cureCheck') return !!TAG_PROBLEM_NAME[this.tag] && !p.holder.fainted && p.holder.hasTag(this.tag);
    return p.tag === this.tag;
  }

  apply(p) {
    if (p.hook === 'cureCheck') {
      p.ctx.removeTag(p.holder, this.tag, { silent: true });
      announce(p, 'abilityCuredProblem', { status: TAG_PROBLEM_NAME[this.tag] });
      return true;
    }
    if (p.announce && this.message) announceBlocked(p, this.message);
    return true;
  }
}

// ─── Primary status moves (checked by the move flow, before accuracy) ───────

/**
 * An ability that makes a status move fail at a fixed point of its battle script, before the
 * accuracy roll (pokeemerald `jumpifability BS_TARGET …` in the move's script). `blocks` maps a
 * move effect to `{ stage, message }`; the engine runs the `statusMoveBlock` hook with `p.stage`:
 * - 'beforeSubstitute': right after PP is spent (Thunder Wave / Limber, Toxic / Immunity, Confuse
 *   Ray / Own Tempo, Teeter Dance / Own Tempo per target, Yawn / Insomnia)
 * - 'afterSubstitute': after the Substitute and "already has it" checks (Will-O-Wisp / Water Veil,
 *   sleep moves / Insomnia: "stayed awake using its ABILITY!")
 * - 'afterStatRaise': Swagger / Flatter, after the stat change, before Safeguard
 * - 'afterAccuracy': Attract / Oblivious
 */
export class StatusMoveBlockAbAttr extends AbAttr {
  static key = 'StatusMoveBlockAbAttr';
  static defaultTrigger = 'statusMoveBlock';

  /** @param {Object.<string, {stage:string, message:string}>} blocks - move effect → block */
  constructor(blocks, opts = {}) {
    super(opts);
    this.blocks = blocks;
  }

  canApply(p) {
    return p.user !== p.holder && this.blocks[p.move.effect]?.stage === p.stage;
  }

  apply(p) {
    p.ctx.message(this.blocks[p.move.effect].message, { pokemon: p.holder, ability: p.ability.id, move: p.move.id });
    p.blocked = true;
    return true;
  }
}

// ─── Stat drops ─────────────────────────────────────────────────────────────

/**
 * Clear Body / White Smoke (every stat), Hyper Cutter (Attack), Keen Eye (accuracy): a drop caused
 * by another battler that isn't certain (pokeemerald ChangeStatBuffs; Mist is checked first and
 * Curse is exempt). A primary drop prints "X's CLEAR BODY prevents stat loss!" once per move
 * (`p.messageShown`) or "X's HYPER CUTTER prevents ATTACK loss!"; a secondary drop is silent.
 * Intimidate checks INTIMIDATE_BLOCKERS itself.
 */
export class StatDropImmunityAbAttr extends AbAttr {
  static key = 'StatDropImmunityAbAttr';
  static defaultTrigger = 'preStatDrop';
  static showAbility = false;

  /** @param {string[]|null} stats - null = every stat */
  constructor(stats = null, opts = {}) {
    super(opts);
    this.stats = stats && new Set(stats);
  }

  canApply(p) {
    return !p.certain && (!this.stats || this.stats.has(p.stat));
  }

  apply(p) {
    if (p.secondary || p.messageShown) return true;
    p.messageShown = true;
    if (this.stats) announce(p, 'preventsStatLoss', { stat: p.stat });
    else announce(p, 'preventsAllStatLoss');
    return true;
  }
}

// ─── Shield Dust ────────────────────────────────────────────────────────────

/**
 * Shield Dust: silently blocks a damaging move's secondary effects on the holder — status,
 * confusion, flinch (pokeemerald SetMoveEffect effects 1–9) and stat drops (ChangeStatBuffs with
 * no fail pointer). Not primary effects and not effects an ability caused.
 */
export class ShieldDustAbAttr extends AbAttr {
  static key = 'ShieldDustAbAttr';
  static defaultTrigger = ['preStatus', 'preTag', 'preStatDrop'];
  static showAbility = false;

  canApply(p) {
    return !!p.secondary && !p.byAbility && p.source !== p.holder;
  }

  apply() {
    return true;
  }
}

// ─── Synchronize ────────────────────────────────────────────────────────────

/** Statuses Synchronize passes on (pokeemerald sets HITMARKER_SYNCHRONISE_EFFECT for these). */
const SYNC_KINDS = new Set(['POISON', 'BURN', 'PARALYZE']);

/**
 * Synchronize (pokeemerald ABILITYEFFECT_SYNCHRONIZE / ATK_SYNCHRONIZE, at move end): when another
 * battler poisons, burns or paralyzes the holder, it gets the same status (Toxic becomes regular
 * poison) as a primary, ability-caused effect: "X's SYNCHRONIZE paralyzed Y!". The engine runs
 * `afterStatus` for the target before the contact abilities and for the attacker after them.
 */
export class SynchronizeAbAttr extends AbAttr {
  static key = 'SynchronizeAbAttr';
  static defaultTrigger = 'afterStatus';
  static showAbility = false;

  canApply(p) {
    const kind = statusKind(p.status);
    return !!p.source && p.source !== p.holder && !p.source.fainted && SYNC_KINDS.has(kind);
  }

  /** @param {{passesToxic?: boolean}} [opts] - `passesToxic`: Toxic stays Toxic (Gen 5+) */
  constructor(opts = {}) {
    super(opts);
    this.passesToxic = !!opts.passesToxic;
  }

  apply(p) {
    const kind = statusKind(p.status);
    const toxic = this.passesToxic && hasStatus(p.status, 'TOXIC');
    p.ctx.showAbility?.(p.holder, p.ability.id);
    return p.ctx.trySetStatus(p.source, kind === 'POISON' && !toxic ? 'POISONED' : p.status, {
      source: p.holder, byAbility: true, sourceAbility: p.ability.id, certain: true,
    });
  }
}

// ─── Weather-dependent (Gen 4 / Gen 5) ──────────────────────────────────────

/**
 * Leaf Guard (Gen 4): in sun the holder can't be given a status (`preStatus`); a primary status move
 * prints "It doesn't affect X…". It doesn't cure a status the holder already has.
 */
export class WeatherStatusImmunityAbAttr extends AbAttr {
  static key = 'WeatherStatusImmunityAbAttr';
  static defaultTrigger = 'preStatus';
  static showAbility = false;

  /** @param {string} weather - WEATHER key */
  constructor(weather, opts = {}) {
    super(opts);
    this.weather = weather;
  }

  canApply(p) {
    return weatherIs(weatherFor(p.ctx.weather, p.holder?.holdEffect), this.weather) && !!statusKind(p.status);
  }

  apply(p) {
    if (p.announce && !p.byAbility) {
      p.ctx.showAbility?.(p.holder, p.ability.id);
      p.ctx.message('doesntAffect', { target: p.holder });
    } else if (p.byAbility) {
      announceBlocked(p, null);
    }
    return true;
  }
}

/**
 * Marker: the holder takes no end-of-turn damage from the listed weathers (null = any): Sand Veil
 * (sandstorm, Gen 4+), Sand Rush / Sand Force (sandstorm), Ice Body / Snow Cloak (hail), Overcoat
 * and Magic Guard (both). The engine's weather step asks `abilityBlocks(ability, { weatherDamage })`.
 */
export class WeatherDamageImmunityAbAttr extends AbAttr {
  static key = 'WeatherDamageImmunityAbAttr';
  static showAbility = false;

  /** @param {string[]|null} weathers */
  constructor(weathers = null, opts = {}) {
    super(opts);
    this.weathers = weathers && new Set(weathers);
  }

  blocks(weather) {
    return !this.weathers || [...this.weathers].some(w => weatherIs(weather, w));
  }
}
