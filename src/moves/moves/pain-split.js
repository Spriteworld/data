import Move from '../Move.js';
import { painSplit } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PainSplit extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 220,
      name: 'pain split',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 2,
      description: 'Averages the user\'s and the foe\'s HP, then splits the total equally.',
    });
    this.onAttack = painSplit();
    this.onEffect = function onEffect(attacker, defender) {
      return { message: `${attacker.getName()} and ${defender.getName()} shared their pain!` };
    };
  }
}
