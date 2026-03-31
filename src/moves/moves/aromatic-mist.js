import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AromaticMist extends Move {
  constructor() {
    super({
      id: 597,
      name: 'aromatic mist',
      type: FAIRY,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful happy hour.',
    });
  }
}
