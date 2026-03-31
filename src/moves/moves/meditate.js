import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Meditate extends Move {
  constructor() {
    super({
      id: 96,
      name: 'meditate',
      type: PSYCHIC,
      category: STATUS,
      pp: 40,
      gen: 1,
      description: 'Meditates in a focused way to raise the user\'s Attack.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.ATTACK, delta: 1 }]);
  }
}
