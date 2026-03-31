import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SweetKiss extends Move {
  constructor({ type = FAIRY } = {}) {
    super({
      id: 186,
      name: 'sweet kiss',
      type: type,
      category: STATUS,
      accuracy: 75,
      pp: 10,
      gen: 2,
      description: 'Kisses the foe with an innocent expression that confuses it.',
    });
  }
}
