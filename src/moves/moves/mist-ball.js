import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MistBall extends Move {
  constructor() {
    super({
      id: 296,
      name: 'mist ball',
      type: PSYCHIC,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Attacks with a mistlike burst of energy. May lower the foe\'s Sp. Atk.',
    });
    this.onEffect = secondaryStageChange(50, [{ target: 'foe', stat: STATS.SPECIAL_ATTACK, delta: -1 }]);
  }
}
