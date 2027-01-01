import AbAttr from '../AbAttr.js';
import { VOLATILE } from '../../volatile.js';
import { isSunny, weatherFor } from '../../weather.js';
import { getMoveDef } from '../../moves/moveDefs.js';
import { getTypeEffectiveness } from '../../mechanics/typeMultipliers.js';
import { feature } from '../../mechanics/features.js';
import { normalizeKey, isExplosionEffect } from '../../mechanics/util.js';

// ─── Switch-in announcements and reveals (Gen 4 / Gen 5) ────────────────────

const live = list => list.filter(b => !b.fainted);
const rulesOf = ctx => ctx.rules ?? ctx.generation;

/**
 * An ability that only announces itself on switch-in: Mold Breaker ("X breaks the mold!"),
 * Pressure from Gen 4 ("X is exerting its Pressure!"), Turboblaze, Teravolt, Unnerve.
 */
export class AnnounceAbAttr extends AbAttr {
  static key = 'AnnounceAbAttr';
  static defaultTrigger = 'switchIn';

  /** @param {string} message - template key */
  constructor(message, opts = {}) {
    super(opts);
    this.message = message;
  }

  canApply(p) {
    return !p.holder.fainted;
  }

  apply(p) {
    p.ctx.message(this.message, { pokemon: p.holder, ability: p.ability.id });
    return true;
  }
}

/**
 * Anticipation (Gen 4): "X shuddered!" on switch-in when a foe knows a move that is super effective
 * on the holder (by its listed type), a one-hit KO move, or (Gen 4) Self-Destruct / Explosion.
 */
export class AnticipationAbAttr extends AbAttr {
  static key = 'AnticipationAbAttr';
  static defaultTrigger = 'switchIn';

  canApply(p) {
    const { ctx, holder } = p;
    if (holder.fainted) return false;
    const gen = rulesOf(ctx);
    const explosionCounts = feature(gen, 'abilityGen') <= 4;
    return live(ctx.opponents(holder)).some(foe => (foe.moveIds ?? []).some(id => {
      const m = getMoveDef(id, gen);
      if (!m) return false;
      if (normalizeKey(m.effect) === 'OHKO') return true;
      if (explosionCounts && isExplosionEffect(m.effect)) return true;
      return m.category !== 'STATUS' && getTypeEffectiveness(m.type, holder.types, gen) > 1;
    }));
  }

  apply(p) {
    p.ctx.message('shuddered', { pokemon: p.holder });
    return true;
  }
}

/** Counter (68), Mirror Coat (243), Metal Burst (368): Forewarn reads them as 120 power. */
const COUNTER_MOVES = new Set([68, 243, 368]);

/** Forewarn's power for a move: OHKO 150, Counter / Mirror Coat / Metal Burst 120, other variable power 80. */
export function forewarnPower(move) {
  const effect = normalizeKey(move.effect);
  if (effect === 'OHKO') return 150;
  if (COUNTER_MOVES.has(move.id) || ['COUNTER', 'MIRROR_COAT', 'METAL_BURST'].includes(effect)) return 120;
  if (move.power === 1 || (move.power == null && move.category !== 'STATUS')) return 80;
  return move.power ?? 0;
}

/**
 * Forewarn (Gen 4): on switch-in, reveals the foes' strongest move (forewarnPower; ties picked at
 * random, label `forewarn`): "It was alerted to {foe}'s {move}!".
 */
export class ForewarnAbAttr extends AbAttr {
  static key = 'ForewarnAbAttr';
  static defaultTrigger = 'switchIn';

  candidates(p) {
    const gen = rulesOf(p.ctx);
    const all = live(p.ctx.opponents(p.holder)).flatMap(foe => (foe.moveIds ?? []).filter(Boolean).map(id => {
      const m = getMoveDef(id, gen);
      return { foe, id, power: m ? forewarnPower(m) : 0 };
    }));
    const best = Math.max(0, ...all.map(c => c.power));
    return all.filter(c => c.power === best);
  }

  canApply(p) {
    return !p.holder.fainted && this.candidates(p).length > 0;
  }

  apply(p) {
    const list = this.candidates(p);
    const pick = list.length > 1 ? list[p.ctx.rng.int(list.length, 'forewarn')] : list[0];
    p.ctx.message('forewarnAlerted', { pokemon: p.holder, target: pick.foe, move: pick.id });
    return true;
  }
}

/**
 * Frisk (Gen 4): on switch-in, reveals the held item of one foe that has one (picked at random with
 * two, label `frisk`): "X frisked Y and found its ITEM!".
 */
export class FriskAbAttr extends AbAttr {
  static key = 'FriskAbAttr';
  static defaultTrigger = 'switchIn';

  canApply(p) {
    return !p.holder.fainted && live(p.ctx.opponents(p.holder)).some(f => f.item);
  }

  apply(p) {
    const list = live(p.ctx.opponents(p.holder)).filter(f => f.item);
    const foe = list.length > 1 ? list[p.ctx.rng.int(list.length, 'frisk')] : list[0];
    p.ctx.message('friskedItem', { pokemon: p.holder, target: foe, item: foe.item });
    return true;
  }
}

// ─── Transform / disguise ───────────────────────────────────────────────────

/**
 * Imposter (Gen 5): on switch-in the holder transforms into the foe facing it (same slot, else the
 * first foe), as Transform does (each move 5 PP). Not into a foe behind a Substitute, one that is
 * already transformed, or one under an Illusion.
 */
export class ImposterAbAttr extends AbAttr {
  static key = 'ImposterAbAttr';
  static defaultTrigger = 'switchIn';

  target(p) {
    const foes = live(p.ctx.opponents(p.holder));
    return foes.find(f => f.slot === p.holder.slot) ?? foes[0] ?? null;
  }

  canApply(p) {
    const t = this.target(p);
    return !p.holder.fainted && !p.holder.hasTag(VOLATILE.TRANSFORMED) && !!t
      && !t.hasTag(VOLATILE.SUBSTITUTE) && !t.hasTag(VOLATILE.TRANSFORMED) && !t.hasTag(VOLATILE.ILLUSION);
  }

  apply(p) {
    const { ctx, holder } = p;
    const t = this.target(p);
    const species = t.species;
    ctx.transform(holder, t, { moves: t.moveIds.filter(Boolean).map(id => ({ id, pp: 5 })) });
    ctx.message('transformedInto', { pokemon: holder, species: String(species).toUpperCase() });
    return true;
  }
}

/**
 * Illusion (Gen 5): on switch-in the holder takes the name and look of the last party member able to
 * battle (not itself): VOLATILE.ILLUSION `{ species, name }`, read by the engine's battler name
 * (the scene still shows the holder's own sprite). A damaging hit that reaches it (not a Substitute) breaks it: "X's illusion wore off!".
 */
export class IllusionAbAttr extends AbAttr {
  static key = 'IllusionAbAttr';
  static defaultTrigger = ['switchIn', 'afterHit'];
  static showAbility = false;

  disguise(p) {
    const party = p.ctx.partyMembers?.(p.holder) ?? [];
    return [...party].reverse().find(m => m !== p.holder && m.index !== p.holder.index && !m.fainted && m.hp > 0) ?? null;
  }

  canApply(p) {
    if (p.hook === 'afterHit') return p.holder.hasTag(VOLATILE.ILLUSION) && p.damage > 0 && !p.behindSubstitute;
    return !p.holder.fainted && !!this.disguise(p);
  }

  apply(p) {
    const { ctx, holder } = p;
    if (p.hook === 'switchIn') {
      const m = this.disguise(p);
      ctx.updateTag(holder, VOLATILE.ILLUSION, { species: m.species, name: m.name ?? m.species });
      return true;
    }
    ctx.updateTag(holder, VOLATILE.ILLUSION, null);
    ctx.showAbility?.(holder, p.ability.id);
    ctx.message('illusionWoreOff', { pokemon: holder });
    return true;
  }
}

// ─── Forms ──────────────────────────────────────────────────────────────────

/**
 * Flower Gift (Gen 4): Cherrim takes its Sunshine form in sun and its Overcast form otherwise
 * (`formCheck`, like Forecast). The ×1.5 Attack / Sp. Def for it and its allies is in the damage
 * formula (mechanics/abilityDamage.js).
 */
export class FlowerGiftAbAttr extends AbAttr {
  static key = 'FlowerGiftAbAttr';
  static defaultTrigger = 'formCheck';
  static showAbility = false;

  want(p) {
    return isSunny(weatherFor(p.ctx.weather, p.holder?.holdEffect)) ? 'SUNSHINE' : null;
  }

  canApply(p) {
    const { holder } = p;
    return !holder.fainted && String(holder.species).toUpperCase() === 'CHERRIM' && (holder.form ?? null) !== this.want(p);
  }

  apply(p) {
    p.ctx.changeForm?.(p.holder, this.want(p));
    p.ctx.message('castformTransformed', { pokemon: p.holder });
    return true;
  }
}

/**
 * Zen Mode (Gen 5): at the end of a turn Darmanitan at half HP or less takes its Zen form (Fire /
 * Psychic); above half it goes back to Standard (Fire). Types change; the form's stats are the
 * engine's business (it keeps the base stats).
 */
export class ZenModeAbAttr extends AbAttr {
  static key = 'ZenModeAbAttr';
  static defaultTrigger = 'endTurn';
  static showAbility = false;

  zen(p) {
    return p.holder.hp * 2 <= p.holder.maxHp;
  }

  canApply(p) {
    const { holder } = p;
    if (holder.fainted || String(holder.species).toUpperCase() !== 'DARMANITAN') return false;
    return this.zen(p) !== (holder.form === 'ZEN');
  }

  apply(p) {
    const { ctx, holder } = p;
    const zen = this.zen(p);
    ctx.showAbility?.(holder, p.ability.id);
    ctx.changeForm?.(holder, zen ? 'ZEN' : null);
    ctx.setTypes(holder, zen ? ['FIRE', 'PSYCHIC'] : ['FIRE'], { silent: true });
    ctx.message(zen ? 'zenModeOn' : 'zenModeOff', { pokemon: holder, ability: p.ability.id });
    return true;
  }
}

// ─── Slow Start ─────────────────────────────────────────────────────────────

/**
 * Slow Start (Gen 4): for five turns from its switch-in the holder's Attack and Speed are halved (the
 * damage and turn-order formulas read `slowStart`). VOLATILE.SLOW_START `{ turns }` counts down at
 * each end of turn: "X can't get it going!" on switch-in, "X finally got its act together!" when it
 * runs out.
 */
export class SlowStartAbAttr extends AbAttr {
  static key = 'SlowStartAbAttr';
  static defaultTrigger = ['switchIn', 'endTurn'];

  canApply(p) {
    if (p.holder.fainted) return false;
    return p.hook === 'switchIn' || p.holder.hasTag(VOLATILE.SLOW_START);
  }

  apply(p) {
    const { ctx, holder } = p;
    if (p.hook === 'switchIn') {
      ctx.updateTag(holder, VOLATILE.SLOW_START, { turns: 5 });
      ctx.message('cantGetGoing', { pokemon: holder });
      return true;
    }
    const turns = (holder.getTag(VOLATILE.SLOW_START)?.turns ?? 1) - 1;
    ctx.updateTag(holder, VOLATILE.SLOW_START, turns > 0 ? { turns } : null);
    if (turns > 0) return false;
    ctx.message('gotItsActTogether', { pokemon: holder });
    return true;
  }
}

// ─── Telepathy ──────────────────────────────────────────────────────────────

/**
 * Telepathy (Gen 5): an ally's damaging move aimed at the holder fails for it (`moveBlock`):
 * "X avoids attacks by its ally Pokémon!".
 */
export class TelepathyAbAttr extends AbAttr {
  static key = 'TelepathyAbAttr';
  static defaultTrigger = 'moveBlock';

  canApply(p) {
    return p.user !== p.holder && p.user.side === p.holder.side && (p.move.power ?? 0) > 0;
  }

  apply(p) {
    p.ctx.message('avoidsAllyAttacks', { pokemon: p.holder, ability: p.ability.id });
    p.blocked = true;
    return true;
  }
}
