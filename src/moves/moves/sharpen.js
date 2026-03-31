import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Sharpen extends Move {
  constructor() {
    super({
      id: 159,
      name: 'sharpen',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Contracts the body to sharpen edges and raise the user\'s Attack.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.ATTACK, delta: 1 }]);
  }
}
