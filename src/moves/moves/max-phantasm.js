import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';

export default class MaxPhantasm extends Move {
  constructor() {
    super({
      id: 762,
      name: 'max phantasm',
      type: GHOST,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful meteor assault. User must rest next turn.',
    });
  }
}
