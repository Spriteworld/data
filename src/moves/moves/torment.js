import Move from '../Move.js';
import { torment } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Torment extends Move {
  constructor() {
    super({
      id: 259,
      name: 'torment',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Harasses the foe so it can\'t use the same move twice in a row.',
    });
    this.onEffect = torment();
  }
}
