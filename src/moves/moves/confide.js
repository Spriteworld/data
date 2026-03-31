import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Confide extends Move {
  constructor() {
    super({
      id: 590,
      name: 'confide',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful spiky shield. Damages attackers.',
    });
  }
}
