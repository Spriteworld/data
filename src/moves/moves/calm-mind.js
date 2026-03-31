import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CalmMind extends Move {
  constructor() {
    super({
      id: 347,
      name: 'calm mind',
      type: PSYCHIC,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Focuses the mind to simultaneously raise the user\'s Sp. Atk and Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.SPECIAL_ATTACK, delta: 1 }, { target: 'self', stat: STATS.SPECIAL_DEFENSE, delta: 1 }]);
  }
}
