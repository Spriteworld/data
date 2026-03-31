import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class BellyDrum extends Move {
  constructor() {
    super({
      id: 187,
      name: 'belly drum',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'Maximizes the user\'s Attack but cuts its HP by half.',
    });
    this.onEffect = function onEffect(attacker, _defender, _info) {
      if (attacker.currentHp <= Math.floor(attacker.maxHp / 2)) {
        return { message: 'But it failed!' };
      }
      attacker.currentHp -= Math.floor(attacker.maxHp / 2);
      attacker.applyStageChange(STATS.ATTACK, 12);
      return { message: `${attacker.getName()} cut its own HP and maximized its Attack!` };
    };
  }
}
