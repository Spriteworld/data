import MoveAttr from './MoveAttr.js';
import { STATUS } from '../../status.js';
import { genNumber, abilityIs } from '../../mechanics/util.js';

/**
 * Rest: the user falls asleep (replacing any status) and recovers all HP.
 * Sleep counter: 3 from Gen 2 (2 turns asleep), 2 in Gen 1. Fails at full HP and against
 * Insomnia / Vital Spirit.
 */
export default class RestAttr extends MoveAttr {
  static key = 'RestAttr';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    // pokeemerald BattleScript_EffectRest: jumpifcantmakeasleep comes before the full-HP check.
    if (ctx.uproar) {
      ctx.message('cantSleepUproar', { pokemon: user });
      return true;
    }
    if (user.hp >= user.maxHp) {
      ctx.message('hpFull', { pokemon: user });
      return true;
    }
    if (abilityIs(user, 'INSOMNIA') || abilityIs(user, 'VITAL_SPIRIT')) return false;
    const hadStatus = !!user.status;
    if (hadStatus) ctx.cureStatus(user, { silent: true });
    ctx.trySetStatus(user, STATUS.SLEEP, { turns: genNumber(ctx.generation) >= 2 ? 3 : 2, silent: true, ignoreImmunity: true });
    ctx.message(hadStatus ? 'restHealthy' : 'restSlept', { pokemon: user });
    ctx.heal(user, user.maxHp, { cause: 'move', silent: true });
    return true;
  }
}
