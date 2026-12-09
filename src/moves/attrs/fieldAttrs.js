import MoveAttr from './MoveAttr.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { feature } from '../../mechanics/features.js';

const otherSide = side => (side === 'player' ? 'enemy' : 'player');

/** Spikes layer cap by generation (Gen 2: one layer, Gen 3+: three). */
/** Spikes layers: 3 with the useModernSpikes battle feature (Gen 3+), else 1. */
export const maxSpikesLayers = generation => (feature(generation, 'useModernSpikes') ? 3 : 1);

/**
 * Starts a side condition (pokeemerald Cmd_setreflect / setlightscreen / setmist / setsafeguard,
 * Cmd_trysetspikes). Screens, Mist and Safeguard go on the user's side for 5 turns; Spikes go on
 * the foe's side and stack up to the generation's layer cap. Fails when already up (or at the cap).
 */
export class SideConditionAttr extends MoveAttr {
  static key = 'SideConditionAttr';

  /**
   * @param {string} condition - SIDE_CONDITION key
   * @param {{turns?: number, foeSide?: boolean}} [opts]
   */
  constructor(condition, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.condition = condition;
    this.turns = opts.turns ?? 5;
    this.foeSide = opts.foeSide ?? false;
  }

  apply(p) {
    const { ctx, user } = p;
    const side = this.foeSide ? otherSide(user.side) : user.side;
    if (this.condition === SIDE_CONDITION.SPIKES) {
      return ctx.addSideCondition(side, this.condition, { layers: 1, maxLayers: maxSpikesLayers(ctx.rules ?? ctx.generation) }, { source: user });
    }
    return ctx.addSideCondition(side, this.condition, { turns: this.turns }, { source: user });
  }
}
