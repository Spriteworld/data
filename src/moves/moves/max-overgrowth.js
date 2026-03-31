import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';

export default class MaxOvergrowth extends Move {
  constructor() {
    super({
      id: 773,
      name: 'max overgrowth',
      type: GRASS,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful terrain pulse. Type and power change with terrain.',
    });
  }
}
