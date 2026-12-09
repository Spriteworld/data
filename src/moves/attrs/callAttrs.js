import MoveAttr from './MoveAttr.js';
import { STATUS } from '../../status.js';
import { genNumber } from '../../mechanics/util.js';
import { terrainKey } from './powerAttrs.js';
// moveDefs imports this file (through effectAttrs); getMoveDef is only called at apply time.
import { getMoveDef } from '../moveDefs.js';

// ─── Moves that use another move ────────────────────────────────────────────
// Metronome, Mirror Move, Sleep Talk, Assist and Nature Power run on the `call` trigger, before
// the charge turn and targeting. The attr picks a move and sets `p.callMove` (a move id), or sets
// `p.fail` (+ `p.failMessage`). The engine then shows "X used <move>!" and runs the called move
// as the user, with a fresh target and no extra PP; the called move is not what Mirror Move,
// Encore or Disable see (pokeemerald keeps gChosenMove = the calling move).

/** Move ids used below. */
const ID = {
  MIMIC: 102, METRONOME: 118, MIRROR_MOVE: 119, COUNTER: 68, STRUGGLE: 165, SKETCH: 166, THIEF: 168,
  PROTECT: 182, DESTINY_BOND: 194, DETECT: 197, ENDURE: 203, SLEEP_TALK: 214, MIRROR_COAT: 243,
  UPROAR: 253, FOCUS_PUNCH: 264, FOLLOW_ME: 266, HELPING_HAND: 270, TRICK: 271, ASSIST: 274,
  SNATCH: 289, COVET: 343,
  STUN_SPORE: 78, RAZOR_LEAF: 75, EARTHQUAKE: 89, HYDRO_PUMP: 56, SURF: 57, BUBBLE_BEAM: 61,
  ROCK_SLIDE: 157, SHADOW_BALL: 247, SWIFT: 129,
};

/** The last move id Metronome can pick, by generation (Gen 4+ not ported yet: Gen 3 list). */
const LAST_MOVE = { 1: 164, 2: 251, 3: 354 };

/**
 * Moves Metronome and Assist never pick (pokeemerald sMovesForbiddenToCopy, pokecrystal
 * MetronomeExcepts, pokered MetronomePickMove).
 */
const FORBIDDEN_TO_CALL = {
  1: new Set([ID.METRONOME, ID.STRUGGLE]),
  2: new Set([
    ID.METRONOME, ID.STRUGGLE, ID.SKETCH, ID.MIMIC, ID.COUNTER, ID.MIRROR_COAT, ID.PROTECT, ID.DETECT,
    ID.ENDURE, ID.DESTINY_BOND, ID.SLEEP_TALK, ID.THIEF,
  ]),
  3: new Set([
    ID.METRONOME, ID.STRUGGLE, ID.SKETCH, ID.MIMIC, ID.COUNTER, ID.MIRROR_COAT, ID.PROTECT, ID.DETECT,
    ID.ENDURE, ID.DESTINY_BOND, ID.SLEEP_TALK, ID.THIEF, ID.FOLLOW_ME, ID.SNATCH, ID.HELPING_HAND,
    ID.COVET, ID.TRICK, ID.FOCUS_PUNCH,
  ]),
};

/** pokeemerald IsInvalidForSleepTalkOrAssist. */
const CALLERS = new Set([ID.SLEEP_TALK, ID.ASSIST, ID.MIRROR_MOVE, ID.METRONOME]);

/** Two-turn effects Sleep Talk skips (pokeemerald IsTwoTurnsMove, pokecrystal .check_two_turn_move). */
const TWO_TURN_EFFECTS = new Set(['SKULL_BASH', 'RAZOR_WIND', 'SKY_ATTACK', 'SOLAR_BEAM', 'SEMI_INVULNERABLE', 'BIDE']);

/** Nature Power's move by battle terrain (pokeemerald sNaturePowerMoves). */
export const NATURE_POWER_MOVES = {
  GRASS: ID.STUN_SPORE, LONG_GRASS: ID.RAZOR_LEAF, SAND: ID.EARTHQUAKE, UNDERWATER: ID.HYDRO_PUMP,
  WATER: ID.SURF, POND: ID.BUBBLE_BEAM, MOUNTAIN: ID.ROCK_SLIDE, CAVE: ID.SHADOW_BALL,
  BUILDING: ID.SWIFT, PLAIN: ID.SWIFT,
};

const gen3 = gen => Math.min(genNumber(gen), 3);

/** Base for the calling moves: `call` trigger, acts for the user. */
class CallMoveAttr extends MoveAttr {
  static defaultTrigger = 'call';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  /** Pick one of `ids` with the rng (label `label`), or fail. */
  pick(p, ids, label, failMessage = 'butItFailed') {
    if (ids.length === 0) {
      p.fail = true;
      p.failMessage = failMessage;
      return false;
    }
    p.callMove = ids.length === 1 ? ids[0] : ids[p.ctx.rng.int(ids.length, label)];
    return true;
  }
}

/**
 * The moves Metronome can pick for `user` (pokeemerald Cmd_metronome; Gen 2 also skips moves
 * the user knows). Exported so tests can force a pick by index (rng label `metronome`).
 */
export function metronomeMoves(generation, user = null) {
  const gen = gen3(generation);
  const forbidden = FORBIDDEN_TO_CALL[gen];
  const known = gen === 2 && user ? new Set(user.moveIds) : new Set();
  const ids = [];
  for (let id = 1; id <= LAST_MOVE[gen]; id++) if (!forbidden.has(id) && !known.has(id)) ids.push(id);
  return ids;
}

/** Metronome: a random move. */
export class MetronomeAttr extends CallMoveAttr {
  static key = 'MetronomeAttr';

  apply(p) { return this.pick(p, metronomeMoves(p.ctx.generation, p.user), 'metronome'); }
}

/**
 * Mirror Move.
 * - Gen 3 (pokeemerald Cmd_trymirrormove): the last move that affected the user
 *   (`lastTakenMoveId`, moves with the MIRROR_MOVE flag); the target is picked again.
 * - Gen 1/2: the foe's last used move. Gen 1 fails on Mirror Move; Gen 2 fails when the user
 *   knows the move (pokecrystal BattleCommand_MirrorMove).
 * Fails with "The MIRROR MOVE failed!".
 */
export class MirrorMoveAttr extends CallMoveAttr {
  static key = 'MirrorMoveAttr';

  apply(p) {
    const { ctx, user } = p;
    const gen = gen3(ctx.generation);
    let id = null;
    if (gen === 3) {
      id = user.lastTakenMoveId ?? null;
    } else {
      id = ctx.opponents(user)[0]?.lastMoveId ?? null;
      if (gen === 1 && id === ID.MIRROR_MOVE) id = null;
      if (gen === 2 && id !== null && user.moveIds.includes(id)) id = null;
    }
    return this.pick(p, id ? [id] : [], 'mirrorMove', 'mirrorMoveFailed');
  }
}

/**
 * Sleep Talk: a random one of the user's other moves, while asleep (pokeemerald
 * Cmd_trychoosesleeptalkmove, pokecrystal BattleCommand_SleepTalk).
 * - Gen 3 skips the calling moves, Focus Punch, Uproar, two-turn moves and moves it can't
 *   select (Disable, Taunt, Torment, Imprison), but not moves with no PP.
 * - Gen 2 skips Sleep Talk, the disabled move and two-turn moves.
 */
export class SleepTalkAttr extends CallMoveAttr {
  static key = 'SleepTalkAttr';

  apply(p) {
    const { ctx, user } = p;
    if (user.status !== STATUS.SLEEP) return this.pick(p, [], 'sleepTalk');
    const gen = gen3(ctx.generation);
    const ids = user.moveSlots.flatMap((slot, i) => {
      const def = getMoveDef(slot.id, ctx.rules ?? ctx.generation);
      if (TWO_TURN_EFFECTS.has(def.effect)) return [];
      if (gen === 2) {
        if (slot.id === ID.SLEEP_TALK || ctx.moveRestriction(user, i) === 'disabled') return [];
      } else {
        if (CALLERS.has(slot.id) || slot.id === ID.FOCUS_PUNCH || slot.id === ID.UPROAR) return [];
        const why = ctx.moveRestriction(user, i);
        if (why && why !== 'pp') return [];
      }
      return [slot.id];
    });
    return this.pick(p, ids, 'sleepTalk');
  }
}

/** Assist: a random move of the user's other party members (pokeemerald Cmd_assistattackselect). */
export class AssistAttr extends CallMoveAttr {
  static key = 'AssistAttr';

  apply(p) {
    const forbidden = FORBIDDEN_TO_CALL[3];
    const ids = p.ctx.partyMoveIds(p.user).filter(id => id && !CALLERS.has(id) && !forbidden.has(id));
    return this.pick(p, ids, 'assist');
  }
}

/** Nature Power: a move by battle terrain, "NATURE POWER turned into X!" (pokeemerald Cmd_callenvironmentattack). */
export class NaturePowerAttr extends CallMoveAttr {
  static key = 'NaturePowerAttr';

  apply(p) {
    p.callMove = NATURE_POWER_MOVES[terrainKey(p.ctx.terrain)];
    p.ctx.message('naturePowerTurnedInto', { move: p.callMove });
    return true;
  }
}
