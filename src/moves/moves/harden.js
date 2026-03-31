import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Harden extends Move {
  constructor() {
    super({
      id: 106,
      name: 'harden',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Tenses the body\'s muscles to raise the user\'s Defense stat.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 1 }]);
  }
}
