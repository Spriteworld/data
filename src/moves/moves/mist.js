import Move from '../Move.js';
import { mist } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Mist extends Move {
  constructor() {
    super({
      id: 54,
      name: 'mist',
      type: ICE,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Creates a veil of mist that prevents stat reductions for 5 turns.',
    });
    this.onEffect = mist();
  }
}
