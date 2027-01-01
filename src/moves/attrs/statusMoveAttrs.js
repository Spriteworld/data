import MoveAttr from './MoveAttr.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { GENDERS } from '../../genders.js';
import { genNumber, normalizeKey } from '../../mechanics/util.js';
import { feature } from '../../mechanics/features.js';
import { getTypeEffectiveness } from '../../mechanics/typeMultipliers.js';
import { getMoveDef } from '../moveDefs.js';
import { terrainKey } from './powerAttrs.js';

/** Types a Pokémon can be in Gen 1–3 (Conversion / Conversion 2 pick from these). */
const BATTLE_TYPES = [
  'NORMAL', 'FIGHTING', 'FLYING', 'POISON', 'GROUND', 'ROCK', 'BUG', 'GHOST', 'STEEL',
  'FIRE', 'WATER', 'GRASS', 'ELECTRIC', 'PSYCHIC', 'ICE', 'DRAGON', 'DARK',
];
/** The types of the `typeChart` battle feature: 'gen1' has no Steel / Dark, 'modern' adds FAIRY at the end. */
const typesOfGen = generation => {
  const chart = feature(generation, 'typeChart');
  const types = BATTLE_TYPES.filter(t => (chart !== 'gen1' || (t !== 'STEEL' && t !== 'DARK')));
  return chart === 'modern' ? [...types, 'FAIRY'] : types;
};
const hasType = (mon, type) => mon.types.some(t => normalizeKey(t) === type);

/** Every active battler (user first, then allies, then foes). */
const everyone = p => [p.user, ...p.ctx.allies(p.user), ...p.ctx.opponents(p.user)].filter(b => !b.fainted);

// ─── HP trades ──────────────────────────────────────────────────────────────

/** Belly Drum: lose half max HP and max out Attack; fails at half HP or less or at +6. */
export class BellyDrumAttr extends MoveAttr {
  static key = 'BellyDrumAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  canApply(p) {
    const u = p.user;
    return u.hp > Math.floor(u.maxHp / 2) && (u.stages.attack ?? 0) < 6;
  }

  apply(p) {
    const { ctx, user } = p;
    ctx.damage(user, Math.floor(user.maxHp / 2), { cause: 'bellyDrum' });
    ctx.setStatStages(user, { attack: 6 });
    ctx.message('bellyDrum', { pokemon: user });
    return true;
  }
}

/** Pain Split: both battlers' HP become their average (rounded down). */
export class PainSplitAttr extends MoveAttr {
  static key = 'PainSplitAttr';

  canApply(p) { return !!p.target && !p.target.fainted && !p.target.hasTag(VOLATILE.SUBSTITUTE); }

  apply(p) {
    const { ctx, user, target } = p;
    const avg = Math.floor((user.hp + target.hp) / 2);
    for (const mon of [user, target]) {
      if (mon.hp > avg) ctx.damage(mon, mon.hp - avg, { cause: 'painSplit' });
      else if (mon.hp < avg) ctx.heal(mon, avg - mon.hp, { cause: 'painSplit', silent: true });
    }
    ctx.message('painSplit');
    return true;
  }
}

/**
 * Memento: the user faints and the target's Attack and Sp. Atk fall by 2.
 * Fails (and the user survives) when both stats are already at −6.
 */
export class MementoAttr extends MoveAttr {
  static key = 'MementoAttr';

  canApply(p) {
    const s = p.target?.stages ?? {};
    return !!p.target && !((s.attack ?? 0) <= -6 && (s.spAttack ?? 0) <= -6);
  }

  apply(p) {
    const { ctx, user, target } = p;
    ctx.damage(user, user.hp, { cause: 'memento' });
    // pokeemerald BattleScript_EffectMementoPrintNoEffect: a Substitute takes the stat drops.
    if (target.hasTag(VOLATILE.SUBSTITUTE)) ctx.message('butNoEffect');
    else ctx.changeStatStages(target, { attack: -2, spAttack: -2 }, { source: user });
    return true;
  }
}

/**
 * Substitute: the user pays a quarter of its max HP (at least 1) for a decoy with that much HP.
 * Fails when the user already has one, or has that much HP or less (pokeemerald
 * Cmd_setsubstitute). Making one frees the user from Wrap and friends.
 * Gen 1 (pokered SubstituteEffect_): the cost is maxHP / 4 with no minimum, and it only fails
 * when the user has less HP than that, so at exactly a quarter the user is left on 0 HP and
 * faints.
 */
export class SubstituteAttr extends MoveAttr {
  static key = 'SubstituteAttr';

  constructor(opts = {}) { super({ selfTarget: true, trigger: ['accuracy', 'hit'], ...opts }); }

  /** HP a Substitute costs and holds. */
  static cost(maxHp, generation = 3) {
    const quarter = Math.floor(maxHp / 4);
    return genNumber(generation) === 1 ? quarter : Math.max(1, quarter);
  }

  apply(p) {
    const { ctx, user } = p;
    const gen1 = genNumber(ctx.generation) === 1;
    const cost = SubstituteAttr.cost(user.maxHp, ctx.generation);
    if (p.trigger === 'accuracy') {
      if (user.hasTag(VOLATILE.SUBSTITUTE)) Object.assign(p, { fail: true, failMessage: 'hasSubstitute' });
      else if (gen1 ? user.hp < cost : user.hp <= cost) Object.assign(p, { fail: true, failMessage: 'tooWeakForSubstitute' });
      return !!p.fail;
    }
    ctx.damage(user, cost, { cause: 'substitute' });
    ctx.removeTag(user, VOLATILE.BOUND, { silent: true });
    ctx.addTag(user, VOLATILE.SUBSTITUTE, { hp: cost }, { source: user, silent: true });
    ctx.message('madeSubstitute', { pokemon: user });
    return true;
  }
}

/**
 * Curse. Ghost user: loses half its max HP and curses the target (1/4 max HP per turn).
 * Anyone else: Speed −1, Attack +1, Defense +1 (fails when Attack and Defense are both at +6).
 */
export class CurseAttr extends MoveAttr {
  static key = 'CurseAttr';

  /** The foe a Ghost-type Curse hits (the move targets the user). */
  curseTarget(p) {
    if (p.target && p.target !== p.user) return p.target;
    return p.ctx.opponents(p.user)[0] ?? null;
  }

  apply(p) {
    const { ctx, user } = p;
    if (hasType(user, 'GHOST')) {
      const foe = this.curseTarget(p);
      if (!foe || foe.hasTag(VOLATILE.CURSED) || foe.hasTag(VOLATILE.SUBSTITUTE)) return false;
      ctx.damage(user, Math.max(1, Math.floor(user.maxHp / 2)), { cause: 'curse', cost: true });
      ctx.addTag(foe, VOLATILE.CURSED, {}, { source: user, silent: true });
      ctx.message('laidCurse', { pokemon: user, target: foe });
      return true;
    }
    if ((user.stages.attack ?? 0) >= 6 && (user.stages.defense ?? 0) >= 6) return false;
    ctx.changeStatStages(user, { speed: -1, attack: 1, defense: 1 }, { source: user, self: true });
    return true;
  }
}

// ─── Status cures ───────────────────────────────────────────────────────────

/** Heal Bell / Aromatherapy: cures every party member on the user's side. */
export class HealBellAttr extends MoveAttr {
  static key = 'HealBellAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  apply(p) {
    p.ctx.message([312, 740].includes(p.move.id) ? 'aromatherapy' : 'healBell');
    p.ctx.cureTeam(p.user.side, { source: p.user });
    return true;
  }
}

const REFRESHABLE = new Set([STATUS.POISON, STATUS.TOXIC, STATUS.BURN, STATUS.PARALYZE]);

/** Refresh: cures the user's poison, burn or paralysis. */
export class RefreshAttr extends MoveAttr {
  static key = 'RefreshAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  canApply(p) { return REFRESHABLE.has(p.user.status); }

  apply(p) {
    p.ctx.cureStatus(p.user, { silent: true });
    p.ctx.message('statusReturnedToNormal', { pokemon: p.user });
    return true;
  }
}

// ─── Stat copies ────────────────────────────────────────────────────────────

/** Psych Up: copies the target's stat stages. */
export class PsychUpAttr extends MoveAttr {
  static key = 'PsychUpAttr';

  apply(p) {
    const { ctx, user, target } = p;
    ctx.setStatStages(user, { ...target.stages });
    ctx.message('copiedStats', { pokemon: user, target });
    return true;
  }
}

// ─── Stockpile ──────────────────────────────────────────────────────────────

/**
 * Empty the stockpile (Spit Up, Swallow). Gen 4+: Defense and Sp. Def go back down by what
 * Stockpile raised them.
 */
export function emptyStockpile(ctx, user) {
  const { defense = 0, spDefense = 0 } = user.getTag(VOLATILE.STOCKPILE) ?? {};
  ctx.removeTag(user, VOLATILE.STOCKPILE, { silent: true });
  const drops = { ...(defense ? { defense: -defense } : {}), ...(spDefense ? { spDefense: -spDefense } : {}) };
  if (defense || spDefense) ctx.changeStatStages(user, drops, { source: user, self: true });
  ctx.message('stockpileWoreOff', { pokemon: user });
}

/**
 * Stockpile: up to three charges (tag STOCKPILE `{count}`). Gen 4+ also raises Defense and
 * Sp. Def each time; the tag's `defense` / `spDefense` count the stages it really gave.
 */
export class StockpileAttr extends MoveAttr {
  static key = 'StockpileAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  apply(p) {
    const { ctx, user } = p;
    const before = user.getTag(VOLATILE.STOCKPILE);
    const count = before?.count ?? 0;
    if (count >= 3) {
      ctx.message('cantStockpile', { pokemon: user });
      return true;
    }
    if (count === 0) ctx.addTag(user, VOLATILE.STOCKPILE, { count: 1 }, { silent: true });
    else ctx.updateTag(user, VOLATILE.STOCKPILE, { ...before, count: count + 1 });
    ctx.message('stockpiled', { pokemon: user, count: count + 1 });
    if (genNumber(ctx.generation) >= 4) {
      const rose = ctx.changeStatStages(user, { defense: 1, spDefense: 1 }, { source: user, self: true });
      ctx.updateTag(user, VOLATILE.STOCKPILE, {
        count: count + 1,
        defense: (before?.defense ?? 0) + (rose.defense ?? 0),
        spDefense: (before?.spDefense ?? 0) + (rose.spDefense ?? 0),
      });
    }
    return true;
  }
}

/** Swallow: heals 1/4, 1/2 or all max HP for 1, 2 or 3 charges, then empties the stockpile. */
export class SwallowAttr extends MoveAttr {
  static key = 'SwallowAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  canApply(p) { return (p.user.getTag(VOLATILE.STOCKPILE)?.count ?? 0) > 0; }

  apply(p) {
    const { ctx, user } = p;
    const count = user.getTag(VOLATILE.STOCKPILE).count;
    emptyStockpile(ctx, user);
    if (user.hp >= user.maxHp) {
      ctx.message('hpFull', { pokemon: user });
      return true;
    }
    ctx.heal(user, Math.max(1, Math.floor(user.maxHp / 2 ** (3 - count))), { cause: 'move', source: user });
    return true;
  }
}

// ─── Volatile tags with conditions ──────────────────────────────────────────

/**
 * Yawn: the target becomes drowsy and falls asleep at the end of the next turn
 * (tag DROWSY `{turns: 2}`). Fails if it already has a status or is drowsy.
 */
export class YawnAttr extends MoveAttr {
  static key = 'YawnAttr';

  canApply(p) { return !!p.target && !p.target.status && !p.target.hasTag(VOLATILE.YAWN); }

  apply(p) {
    return p.ctx.addTag(p.target, VOLATILE.YAWN, { turns: 2 }, { source: p.user, announceFailure: true });
  }
}

/** Nightmare: a sleeping target loses 1/4 max HP each turn while it stays asleep. */
export class NightmareAttr extends MoveAttr {
  static key = 'NightmareAttr';

  canApply(p) { return !!p.target && p.target.status === STATUS.SLEEP && !p.target.hasTag(VOLATILE.NIGHTMARE); }

  apply(p) {
    return p.ctx.addTag(p.target, VOLATILE.NIGHTMARE, {}, { source: p.user });
  }
}

/**
 * Attract: infatuates a target of the opposite gender (both must have a gender).
 * Tag INFATUATED `{sourceIndex}`; ends when the source leaves the field.
 */
export class AttractAttr extends MoveAttr {
  static key = 'AttractAttr';

  canApply(p) {
    const a = p.user.gender;
    const b = p.target?.gender;
    if (!b || p.target.hasTag(VOLATILE.INFATUATED)) return false;
    if (a === GENDERS.GENDERLESS || b === GENDERS.GENDERLESS || !a) return false;
    return a !== b;
  }

  apply(p) {
    return p.ctx.addTag(p.target, VOLATILE.INFATUATED, { sourceIndex: p.user.index }, { source: p.user });
  }
}

/** Perish Song: every battler on the field without a count gets one (3); fails if none did. */
export class PerishSongAttr extends MoveAttr {
  static key = 'PerishSongAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  apply(p) {
    const { ctx } = p;
    let any = false;
    for (const mon of everyone(p)) {
      if (mon.hasTag(VOLATILE.PERISH_SONG)) continue;
      any = ctx.addTag(mon, VOLATILE.PERISH_SONG, { count: 3 }, { source: p.user, silent: true }) || any;
    }
    if (any) ctx.message('perishSong');
    return any;
  }
}

/**
 * Lock-On / Mind Reader: the user's next move against the target can't miss
 * (tag LOCK_ON `{targetIndex, turns: 2}` on the user, counted down at the end of each turn).
 */
export class LockOnAttr extends MoveAttr {
  static key = 'LockOnAttr';

  apply(p) {
    const { ctx, user, target } = p;
    ctx.removeTag(user, VOLATILE.LOCK_ON, { silent: true });
    ctx.addTag(user, VOLATILE.LOCK_ON, { targetIndex: target.index, turns: 2 }, { silent: true });
    ctx.message('tookAim', { pokemon: user, target });
    return true;
  }
}

/** Foresight / Odor Sleuth: identifies the target (evasion ignored; Ghost hit by Normal and Fighting). */
export class ForesightAttr extends MoveAttr {
  static key = 'ForesightAttr';

  apply(p) {
    const { ctx, user, target } = p;
    if (!target.hasTag(VOLATILE.FORESIGHT)) ctx.addTag(target, VOLATILE.FORESIGHT, {}, { source: user, silent: true });
    ctx.message('identified', { pokemon: user, target });
    return true;
  }
}

/**
 * A self tag that is set again even when present, with a message: Destiny Bond, Charge.
 * `turns` adds a countdown the engine runs at the end of turn.
 */
export class RefreshTagAttr extends MoveAttr {
  static key = 'RefreshTagAttr';

  /** @param {string} tag @param {string} messageKey @param {{turns?: number}} [opts] */
  constructor(tag, messageKey, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.tag = tag;
    this.messageKey = messageKey;
    this.turns = opts.turns ?? null;
  }

  apply(p) {
    const { ctx, user } = p;
    ctx.removeTag(user, this.tag, { silent: true });
    ctx.addTag(user, this.tag, this.turns ? { turns: this.turns } : {}, { silent: true });
    ctx.message(this.messageKey, { pokemon: user });
    return true;
  }
}

/**
 * Helping Hand: the ally's move this turn does ×1.5 damage.
 * Gen 3 (pokeemerald Cmd_trysethelpinghand): the move targets the user and the attr picks the
 * partner itself; it fails with no partner, or when the user or partner is already being helped.
 * It does not check whether the partner has moved. Later gens also fail once the ally has moved.
 */
export class HelpingHandAttr extends MoveAttr {
  static key = 'HelpingHandAttr';

  /** @returns {import('../../mechanics/context.js').BattlerView|null} */
  partner({ ctx, user, target }) {
    if (target && target !== user) return target;
    return ctx.allies(user)[0] ?? null;
  }

  canApply(p) {
    const partner = this.partner(p);
    if (!partner || p.user.hasTag(VOLATILE.HELPING_HAND) || partner.hasTag(VOLATILE.HELPING_HAND)) return false;
    return genNumber(p.ctx.generation) <= 3 || !partner.actedThisTurn;
  }

  apply(p) {
    return p.ctx.addTag(this.partner(p), VOLATILE.HELPING_HAND, { sourceIndex: p.user.index }, { source: p.user });
  }
}

// ─── Types ──────────────────────────────────────────────────────────────────

/** pokeemerald sTerrainToType (Camouflage). */
const CAMOUFLAGE_TYPE = {
  GRASS: 'GRASS', LONG_GRASS: 'GRASS', SAND: 'GROUND', UNDERWATER: 'WATER', WATER: 'WATER',
  POND: 'WATER', MOUNTAIN: 'ROCK', CAVE: 'ROCK', BUILDING: 'NORMAL', PLAIN: 'NORMAL',
};

/** Camouflage: the user becomes the terrain's type (Normal indoors); fails if it already has it. */
export class CamouflageAttr extends MoveAttr {
  static key = 'CamouflageAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  apply(p) {
    const type = CAMOUFLAGE_TYPE[terrainKey(p.ctx.terrain)];
    if (hasType(p.user, type)) return false;
    return p.ctx.setTypes(p.user, [type]) !== false;
  }
}

/**
 * Conversion.
 * - Gen 1: the user takes the target's types.
 * - Gen 2+: the user becomes the type of a random move it knows that isn't one of its types
 *   (Curse excluded; label `conversion`). Fails when there is none.
 */
export class ConversionAttr extends MoveAttr {
  static key = 'ConversionAttr';

  apply(p) {
    const { ctx, user, target } = p;
    const gen = genNumber(ctx.generation);
    if (gen === 1) return ctx.setTypes(user, [...target.types]) !== false;
    const options = [...new Set(user.moveIds
      .filter(id => id !== 174)
      .map(id => normalizeKey(getMoveDef(id, ctx.rules ?? gen)?.type ?? ''))
      .filter(t => t && t !== 'MYSTERY' && t !== '???' && !hasType(user, t)))];
    // Terastallized: its types can't change (it fails before the roll).
    if (options.length === 0 || user.teraType) return false;
    return ctx.setTypes(user, [options.length === 1 ? options[0] : options[ctx.rng.int(options.length, 'conversion')]]) !== false;
  }
}

/**
 * Conversion 2: the user becomes a random type that resists (or is immune to) the type of the
 * last move that hit it (`user.lastHitMoveType`; label `conversion2`). Fails without one.
 */
export class Conversion2Attr extends MoveAttr {
  static key = 'Conversion2Attr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  apply(p) {
    const { ctx, user } = p;
    const gen = genNumber(ctx.generation);
    const hitType = user.lastHitMoveType ? normalizeKey(user.lastHitMoveType) : null;
    if (!hitType || hitType === 'MYSTERY') return false;
    const rules = ctx.rules ?? gen;
    const options = typesOfGen(rules).filter(t => !hasType(user, t) && getTypeEffectiveness(hitType, [t], rules) < 1);
    if (options.length === 0 || user.teraType) return false;
    return ctx.setTypes(user, [options[ctx.rng.int(options.length, 'conversion2')]]) !== false;
  }
}
