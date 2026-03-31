import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class StuffCheeks extends Move {
  constructor() {
    super({
      id: 747,
      name: 'stuff cheeks',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful snap trap. Traps the foe.',
    });
  }
}
